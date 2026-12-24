import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { eazotelApi } from "../api/eazotelApi";
import { logout, persistToken, setToken } from "./authSlice";
import type { RootState } from "../store";

export type OnboardingStep = "account" | "property" | "launch" | "success";

export const ONBOARDING_STEPS: { id: OnboardingStep; label: string }[] = [
  { id: "account", label: "Create account" },
  { id: "property", label: "Property details" },
  { id: "launch", label: "Review & launch" },
  { id: "success", label: "You're live" },
];

export const PROPERTY_CATEGORIES = [
  "Hotel",
  "Resort",
  "Homestay",
  "Villa",
  "Boutique Stay",
  "Hostel",
] as const;

/**
 * The kinds of business shown before gian-new's list arrives (or if it can't
 * be reached): the same codes gian-new seeds, so a pick from here still saves.
 */
export const FALLBACK_BUSINESS_CATEGORIES: { code: string; name: string }[] = [
  { code: "hotel", name: "Hotel" },
  { code: "resort", name: "Resort" },
  { code: "homestay", name: "Homestay" },
  { code: "villa", name: "Villa" },
  { code: "boutique_stay", name: "Boutique Stay" },
  { code: "hostel", name: "Hostel" },
  { code: "guest_house", name: "Guest House" },
  { code: "travel_company", name: "Travel Company" },
];

/** The fallback code of a category name ("Boutique Stay" -> "boutique_stay"), "" when not one of them. */
export const categoryCodeFor = (name: string) =>
  FALLBACK_BUSINESS_CATEGORIES.find((c) => c.name.toLowerCase() === name.trim().toLowerCase())?.code ?? "";

export type LaunchStage =
  | "idle"
  | "account"
  | "subscription"
  | "website"
  | "template"
  | "done"
  | "error";

export interface OnboardingForm {
  hotelName: string;
  email: string;
  password: string;
  countryCode: string;
  // Alpha-3 country behind countryCode, as +1/+7 are shared. Empty until the
  // hotel picks one or it is detected from the device time zone.
  countryIso?: string;
  phone: string;
  // the kind of business as shown (sent to nexon and gian as before); for
  // "Other" it is what the hotel typed
  category: string;
  // gian-new business_categories code; "" means "Other" (category is the typed name)
  categoryCode: string;
  city: string;
  state: string;
  country: string;
  pinCode: string;
  // the website on the Google listing the hotel picked; its logo becomes the
  // hotel's logo (gian-new). Not shown in the form.
  website?: string;
}

export interface OnboardingState {
  step: OnboardingStep;
  form: OnboardingForm;
  launchStage: LaunchStage;
  error: string | null;
  websiteLink: string | null;
  engineLink: string | null;
  websiteCreated: boolean;
}

const initialForm: OnboardingForm = {
  hotelName: "",
  email: "",
  password: "",
  countryCode: "+91",
  countryIso: "",
  phone: "",
  category: "Hotel",
  categoryCode: "hotel",
  city: "",
  state: "",
  country: "",
  pinCode: "",
};

const initialState: OnboardingState = {
  step: "account",
  form: initialForm,
  launchStage: "idle",
  error: null,
  websiteLink: null,
  engineLink: null,
  websiteCreated: false,
};

// Progress survives a refresh so a half-finished signup can be resumed.
// The password is never stored.
const PROGRESS_STORAGE_KEY = "eazotelOnboarding";

type SavedProgress = Pick<
  OnboardingState,
  "step" | "form" | "websiteCreated" | "websiteLink" | "engineLink"
>;

export const readSavedProgress = (): SavedProgress | null => {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedProgress) : null;
  } catch {
    return null;
  }
};

export const saveProgress = (state: OnboardingState) => {
  try {
    const progress: SavedProgress = {
      step: state.step,
      form: { ...state.form, password: "" },
      websiteCreated: state.websiteCreated,
      websiteLink: state.websiteLink,
      engineLink: state.engineLink,
    };
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // storage unavailable (private mode) — progress stays in memory only
  }
};

// Templates the generator picks from, same set as the original flow.
const TEMPLATES = ["1", "2", "5", "6"];

// nexon sometimes sends a raw Python exception as the message, e.g.
// "('Unable to decode token error : {}', AttributeError(...))".
// Never show those to the hotel.
const looksLikeServerCrash = (text: string) =>
  /^\(|Error\(|Traceback|NoneType/.test(text);

const errorMessage = (err: unknown, fallback: string) => {
  if (err && typeof err === "object") {
    const e = err as { data?: { Message?: string; message?: string; error?: { message?: string } } };
    const text = e.data?.Message || e.data?.message || e.data?.error?.message;
    if (text && !looksLikeServerCrash(text)) return text;
  }
  return fallback;
};

// The token saved in this browser is no longer accepted (expired, or left over
// from another account). LaunchStep shows a "Log in again" button for this.
export const SESSION_EXPIRED_MESSAGE =
  "Your sign-in has expired. Log in again to finish setting up your website.";

const isTokenRejected = (text: string | undefined) =>
  !!text && /decode token|invalid token|token.*expired/i.test(text);

const rawMessage = (err: unknown) =>
  (err as { data?: { Message?: string; message?: string } })?.data?.Message ||
  (err as { data?: { Message?: string; message?: string } })?.data?.message;

/**
 * Runs the full launch sequence:
 *   1. register the account (skipped when already signed in)
 *   2. set up the account on gian-new: website, booking engine, free trial
 *      (safe to repeat on a retry)
 *   3. save the kind of business, then apply a random starter template
 *      (neither is fatal)
 */
export const launchOnboarding = createAsyncThunk<
  { websiteLink: string | null; engineLink: string | null },
  void,
  { state: RootState; rejectValue: string }
>("onboarding/launch", async (_, { getState, dispatch, rejectWithValue }) => {
  const { form } = getState().onboarding;
  let token = getState().auth.token;

  if (!token) {
    dispatch(setLaunchStage("account"));
    try {
      const res = await dispatch(
        eazotelApi.endpoints.createUser.initiate({
          register: true,
          emailId: form.email.trim(),
          userName: form.hotelName.trim(),
          accesskey: form.password,
        })
      ).unwrap();
      if (!res.Status || !res.Token) {
        return rejectWithValue(
          "This email is already registered. Please log in to continue."
        );
      }
      token = res.Token;
      persistToken(token);
      dispatch(setToken(token));
    } catch (err) {
      return rejectWithValue(
        errorMessage(err, "We couldn't reach the server. Please try again.")
      );
    }
  }

  // gian-new sets up the profile, website, booking engine and free trial in one
  // call. It is safe to repeat: a retry finishes what is missing and returns the
  // same links, so it runs on every launch.
  let { websiteLink, engineLink } = getState().onboarding;
  dispatch(setLaunchStage("website"));
  try {
    const res = await dispatch(
      eazotelApi.endpoints.createAccount.initiate({
        token,
        hotelName: form.hotelName.trim(),
        hotelPhone: `${form.countryCode}${form.phone}`,
        hotelEmail: form.email.trim(),
        category: form.category,
        city: form.city.trim(),
        state: form.state.trim(),
        country: form.country.trim(),
        pinCode: form.pinCode.trim(),
        website: form.website?.trim() || undefined,
      })
    ).unwrap();
    websiteLink = res.links.website;
    engineLink = res.links.engine;
    dispatch(setWebsiteCreated({ websiteLink, engineLink }));
  } catch (err) {
    if ((err as { status?: unknown })?.status === 401 || isTokenRejected(rawMessage(err))) {
      persistToken(null);
      dispatch(logout());
      return rejectWithValue(SESSION_EXPIRED_MESSAGE);
    }
    return rejectWithValue(
      errorMessage(err, "We couldn't set up your website. Please try again.")
    );
  }
  // the free trial was made in the same call
  dispatch(setLaunchStage("subscription"));

  // the kind of business on gian-new (hotel, travel company ...). Not fatal:
  // the hotel can set it later in Settings → Profile.
  try {
    const name = form.category.trim();
    await dispatch(
      eazotelApi.endpoints.setBusinessCategory.initiate({
        token,
        choice: form.categoryCode ? { code: form.categoryCode } : { name },
      })
    ).unwrap();
  } catch {
    // carry on
  }

  dispatch(setLaunchStage("template"));
  try {
    await dispatch(
      eazotelApi.endpoints.changeTemplate.initiate({
        token,
        template: TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)],
      })
    ).unwrap();
  } catch {
    // The site already exists with the default template; carry on.
  }

  return { websiteLink, engineLink };
});

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    updateForm(state, action: PayloadAction<Partial<OnboardingForm>>) {
      state.form = { ...state.form, ...action.payload };
    },
    goToStep(state, action: PayloadAction<OnboardingStep>) {
      state.step = action.payload;
      state.error = null;
    },
    setLaunchStage(state, action: PayloadAction<LaunchStage>) {
      state.launchStage = action.payload;
    },
    setWebsiteCreated(
      state,
      action: PayloadAction<{
        websiteLink: string | null;
        engineLink: string | null;
      }>
    ) {
      state.websiteLink = action.payload.websiteLink;
      state.engineLink = action.payload.engineLink;
      state.websiteCreated = true;
    },
    setExistingWebsite(
      state,
      action: PayloadAction<{
        websiteLink: string | null;
        engineLink: string | null;
      }>
    ) {
      state.websiteLink = action.payload.websiteLink;
      state.engineLink = action.payload.engineLink;
      state.launchStage = "done";
      state.step = "success";
    },
    // The website exists but the subscription doesn't (e.g. the tab was
    // refreshed mid-launch). Back to the form; launch then only runs the
    // remaining subscription + template steps.
    resumeWithWebsite(
      state,
      action: PayloadAction<{
        websiteLink: string | null;
        engineLink: string | null;
      }>
    ) {
      state.websiteLink = action.payload.websiteLink;
      state.engineLink = action.payload.engineLink;
      state.websiteCreated = true;
      state.launchStage = "idle";
      const { hotelName, phone, city } = state.form;
      state.step = !hotelName ? "account" : phone && city ? "launch" : "property";
    },
    hydrateProgress(state, action: PayloadAction<SavedProgress | null>) {
      if (!action.payload) return;
      const { form, ...rest } = action.payload;
      Object.assign(state, rest);
      state.form = { ...initialForm, ...form, password: "" };
      // progress saved before categories had codes
      if (form && form.categoryCode === undefined) state.form.categoryCode = categoryCodeFor(form.category ?? "");
    },
    clearError(state) {
      state.error = null;
    },
    resetOnboarding() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(launchOnboarding.pending, (state) => {
        state.error = null;
      })
      .addCase(launchOnboarding.fulfilled, (state, action) => {
        state.launchStage = "done";
        state.websiteLink = action.payload.websiteLink;
        state.engineLink = action.payload.engineLink;
        state.step = "success";
        state.form.password = "";
      })
      .addCase(launchOnboarding.rejected, (state, action) => {
        state.launchStage = "error";
        state.error = action.payload ?? "Something went wrong.";
      });
  },
});

export const {
  updateForm,
  goToStep,
  setLaunchStage,
  setWebsiteCreated,
  setExistingWebsite,
  resumeWithWebsite,
  hydrateProgress,
  clearError,
  resetOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
