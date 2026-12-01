import type { IconType } from "react-icons";
import {
  FaBullhorn,
  FaChartBar,
  FaChartLine,
  FaClipboardCheck,
  FaComments,
  FaHandHoldingUsd,
  FaLaptopCode,
  FaLayerGroup,
  FaLightbulb,
  FaMousePointer,
  FaRobot,
  FaRocket,
  FaRoute,
  FaSearch,
  FaShareAlt,
  FaShieldAlt,
} from "react-icons/fa";
import { FaEarListen, FaHandshakeAngle, FaSeedling } from "react-icons/fa6";

// Icon keys used in src/data/home.ts → react-icons component.
const ICONS: Record<string, IconType> = {
  // service categories
  rocket: FaRocket,
  shield: FaShieldAlt,
  funding: FaHandHoldingUsd,
  digital: FaLaptopCode,
  // journey stages
  idea: FaLightbulb,
  start: FaSeedling,
  grow: FaChartLine,
  // digital marketing
  ads: FaBullhorn,
  seo: FaSearch,
  social: FaShareAlt,
  conversion: FaMousePointer,
  automation: FaRobot,
  analytics: FaChartBar,
  // why StartupHealer
  listen: FaEarListen,
  all: FaLayerGroup,
  talk: FaComments,
  support: FaHandshakeAngle,
  // Services page process steps
  plan: FaRoute,
  work: FaClipboardCheck,
};

export default function HomeIcon({ name, className = "" }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? FaRocket;
  return <Icon className={className} aria-hidden />;
}
