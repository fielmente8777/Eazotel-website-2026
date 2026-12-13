import type { IconKey } from "@/data/products";
import type { IconType } from "react-icons";
import {
  LuBedDouble, LuBellRing, LuBot, LuBuilding2, LuCalendarCheck, LuChartColumn, LuCheck, LuClock,
  LuConciergeBell, LuCreditCard, LuGlobe, LuHotel, LuHouse, LuLanguages, LuLayers, LuLayoutDashboard,
  LuMail, LuMapPin, LuMessageCircle, LuMic, LuPackage, LuPhone, LuPhoneCall, LuPlug, LuSearch, LuSend,
  LuShieldCheck, LuSparkles, LuTag, LuTarget, LuTreePalm, LuTrendingUp, LuUpload, LuUsers, LuWorkflow,
  LuMegaphone,
} from "react-icons/lu";

const MAP: Record<IconKey, IconType> = {
  users: LuUsers,
  message: LuMessageCircle,
  bot: LuBot,
  phone: LuPhone,
  phonecall: LuPhoneCall,
  calendar: LuCalendarCheck,
  card: LuCreditCard,
  desk: LuConciergeBell,
  bell: LuBellRing,
  send: LuSend,
  mail: LuMail,
  meta: LuMegaphone,
  target: LuTarget,
  pin: LuMapPin,
  globe: LuGlobe,
  chart: LuChartColumn,
  mic: LuMic,
  upload: LuUpload,
  tag: LuTag,
  clock: LuClock,
  search: LuSearch,
  layout: LuLayoutDashboard,
  bed: LuBedDouble,
  shield: LuShieldCheck,
  sparkles: LuSparkles,
  languages: LuLanguages,
  workflow: LuWorkflow,
  package: LuPackage,
  trend: LuTrendingUp,
  plug: LuPlug,
  hotel: LuHotel,
  palm: LuTreePalm,
  building: LuBuilding2,
  house: LuHouse,
  layers: LuLayers,
  check: LuCheck,
};

export default function ProductIcon({ name, className = "size-5" }: { name: IconKey; className?: string }) {
  const Icon = MAP[name] ?? LuSparkles;
  return <Icon className={className} aria-hidden />;
}
