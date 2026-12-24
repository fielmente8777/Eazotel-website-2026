import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const EAZOTEL_API_BASE_URL = "https://nexon.eazotel.com/eazotel";
export const DASHBOARD_URL = "https://dashboard.eazotel.com";
// Same web client as nexon and the dashboard: nexon only accepts tokens issued for it.
export const GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
  "579254279555-me5qc2denm58ttngj6qipo4rdqb18vrh.apps.googleusercontent.com";
const GOOGLE_AUTH_URL = "https://nexon.eazotel.com/user/googleauth";
// gian: subscription check and the property lookup.
// export const GIAN_API_URL = "http://localhost:8000/api/v1"; // local host url
export const GIAN_API_URL = "https://gian-1eve.onrender.com/api/v1";
export const SUBSCRIPTION_API_URL = `${GIAN_API_URL}/subscription/my`;
export const PROPERTY_LOOKUP_URL = `${GIAN_API_URL}/onboarding/lookup`;
/** gian-new, the newest backend (plans, business categories); set NEXT_PUBLIC_EAZOTEL_API_URL to change it. */
export const EAZOTEL_API_URL = (process.env.NEXT_PUBLIC_EAZOTEL_API_URL || "https://gn.eazotel.com").replace(/\/+$/, "");
export const BUSINESS_CATEGORIES_URL = `${EAZOTEL_API_URL}/api/v1/public/business-categories`;
export const MY_BUSINESS_CATEGORY_URL = `${EAZOTEL_API_URL}/api/v1/business-categories/mine`;
export const ACCOUNTS_URL = `${EAZOTEL_API_URL}/api/v1/accounts`;

// ---------- response / request types ----------

export interface CreateUserRequest {
  register: boolean;
  emailId: string;
  userName: string;
  accesskey: string;
}

export interface CreateUserResponse {
  Status: boolean;
  Token?: string;
  Message?: string;
}

export interface GoogleAuthResponse {
  status: boolean;
  message?: string;
  token?: string;
  // the account already finished onboarding
  onboarding?: boolean;
}

export interface GetUserResponse {
  Status: boolean;
  Data?: {
    websiteLink?: string;
    bookingEngineLink?: string;
  };
  Message?: string;
}

/** gian-new POST /api/v1/accounts: the profile, website, booking engine and free trial in one call. */
export interface CreateAccountRequest {
  token: string;
  hotelName: string;
  hotelEmail: string;
  hotelPhone: string;
  category: string;
  city: string;
  state: string;
  country: string;
  pinCode: string;
  /** the hotel's website from its Google listing: gian-new takes the logo from it */
  website?: string;
}

export interface CreateAccountResponse {
  ndid: string;
  hid: string;
  domain: string;
  links: { website: string | null; engine: string | null };
  /** false: the account was already set up (a retry); nothing new was made */
  created: boolean;
}

/** A kind of business the hotel can pick (gian-new business_categories). */
export interface BusinessCategoryOption {
  code: string;
  name: string;
}

/** { code } from the list, or { name } typed under "Other" (added to the list for everyone). */
export type BusinessCategoryChoice = { code: string } | { name: string };

export interface ChangeTemplateRequest {
  token: string;
  template: string;
}

export interface ReverseGeocodeResponse {
  locality?: string;
  city?: string;
  countryCode?: string;
  countryName?: string;
  principalSubdivision?: string;
  postcode?: string;
}

// One Google Maps listing from gian's /onboarding/lookup.
export interface PropertyMatch {
  placeId: string;
  title: string;
  fullAddress: string;
  type: string;
  rating: number | null;
  thumbnail: string;
  details: {
    hotelName: string;
    city: string;
    state: string;
    country: string;
    pinCode: string;
    hotelPhone: string;
    /** the website on the Google listing ("" when none) */
    hotelWebsite?: string;
    accommodationType: string;
  };
}

export const eazotelApi = createApi({
  reducerPath: "eazotelApi",
  baseQuery: fetchBaseQuery({
    baseUrl: EAZOTEL_API_BASE_URL,
    // fetchBaseQuery sets Content-Type: application/json for object bodies.
    prepareHeaders: (headers) => {
      headers.set("Accept", "application/json, text/plain, */*");
      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    // Handles both sign up (register: true) and sign in (register: false).
    // Note: the endpoint name "ceateuser" is spelled this way on the backend.
    createUser: builder.mutation<CreateUserResponse, CreateUserRequest>({
      query: ({ register, ...body }) => ({
        url: "/ceateuser",
        method: "POST",
        body: { register: String(register), ...body },
      }),
      invalidatesTags: ["User"],
    }),

    // Signs in with Google, creating the account if the email is new. Absolute URL.
    googleAuth: builder.mutation<GoogleAuthResponse, string>({
      query: (credential) => ({
        url: GOOGLE_AUTH_URL,
        method: "POST",
        headers: { Authorization: `Bearer ${credential}` },
        body: {},
      }),
      invalidatesTags: ["User"],
    }),

    getUser: builder.query<GetUserResponse, string>({
      query: (token) => `/getuser/${encodeURIComponent(token)}`,
      providesTags: ["User"],
    }),

    // Absolute URL: gian-new sets up the whole account (it replaced nexon
    // /createwebsite and gian /onboarding). Safe to call again after a failure:
    // it finishes the missing parts and never makes a second website or trial.
    createAccount: builder.mutation<CreateAccountResponse, CreateAccountRequest>({
      query: ({ token, ...body }) => ({
        url: ACCOUNTS_URL,
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: { ...body, pinCode: body.pinCode || undefined, website: body.website || undefined, currency: "INR" },
      }),
      transformResponse: (res: { data: CreateAccountResponse }) => res.data,
      invalidatesTags: ["User"],
    }),

    // Absolute URL — true when the account has a subscription, false on
    // gian's 404 ("Subscription not found for this user"). Other failures
    // stay errors so callers can tell "missing" from "couldn't check".
    hasSubscription: builder.query<boolean, string>({
      query: (token) => ({
        url: SUBSCRIPTION_API_URL,
        headers: { Authorization: `Bearer ${token}` },
      }),
      transformResponse: () => true,
    }),

    changeTemplate: builder.mutation<{ Status: boolean }, ChangeTemplateRequest>(
      {
        query: ({ token, template }) => ({
          url: "/changeTemplate",
          method: "POST",
          body: { Token: token, template },
        }),
      }
    ),

    // Absolute URL — finds the property on Google Maps by its name (q) or by
    // the website domain of a work email, to pre-fill the form.
    lookupProperty: builder.query<
      PropertyMatch[],
      { q: string } | { email: string }
    >({
      query: (params) => ({ url: PROPERTY_LOOKUP_URL, params }),
      transformResponse: (res: { result?: { matches?: PropertyMatch[] } }) =>
        res.result?.matches ?? [],
    }),

    // Absolute URL — the kinds of business to pick from (public, no sign-in).
    getBusinessCategories: builder.query<BusinessCategoryOption[], void>({
      query: () => ({ url: BUSINESS_CATEGORIES_URL }),
      transformResponse: (res: { data?: BusinessCategoryOption[] }) => res.data ?? [],
    }),

    // Absolute URL — saves the new account's business category on gian-new
    // (it accepts the nexon token). Needs the profile, so it runs after the website.
    setBusinessCategory: builder.mutation<unknown, { token: string; choice: BusinessCategoryChoice }>({
      query: ({ token, choice }) => ({
        url: MY_BUSINESS_CATEGORY_URL,
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: choice,
      }),
    }),

    // Absolute URL — fetchBaseQuery skips the baseUrl for absolute URLs.
    reverseGeocode: builder.query<
      ReverseGeocodeResponse,
      { latitude: number; longitude: number }
    >({
      query: ({ latitude, longitude }) => ({
        url: `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
      }),
    }),
  }),
});

export const {
  useCreateUserMutation,
  useGoogleAuthMutation,
  useGetUserQuery,
  useLazyGetUserQuery,
  useCreateAccountMutation,
  useLazyHasSubscriptionQuery,
  useChangeTemplateMutation,
  useLookupPropertyQuery,
  useGetBusinessCategoriesQuery,
  useLazyReverseGeocodeQuery,
} = eazotelApi;

export const dashboardLink = (token: string) =>
  `${DASHBOARD_URL}/?id=${encodeURIComponent(token)}`;
