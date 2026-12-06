import type MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { AttendanceApiError } from "./lib/api";
export const colors = {
  // Darker shades of the university crest's dominant green (#367D44).
  primary: "#205B2D",
  primaryLight: "#347F45",
  primarySoft: "#EDF4EA",
  primaryBorder: "#CCDCC6",
  secondary: "#396C89",
  secondarySoft: "#EBF2F7",
  amber: "#8A5A0B",
  amberSoft: "#FFF3DA",
  danger: "#B53D3A",
  dangerSoft: "#FCECE9",
  bg: "#F5F6F2",
  card: "#FFFFFF",
  cardSubtle: "#F0F3EE",
  text: "#1D302A",
  textMuted: "#5D6B63",
  textSubtle: "#65736B",
  border: "#DFE6DD",
  borderSubtle: "#EDF0E9",
  overlay: "rgba(19, 35, 22, 0.58)",
  forest: "#153D20",
  lime: "#D6E8CD"
};

export const iconName = (name: React.ComponentProps<typeof MaterialCommunityIcons>["name"]) => name;

export function getErrorMessage(error: unknown) {
  if (error instanceof AttendanceApiError) return error.message;
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "The attendance service could not complete that request.";
}

export function formatAmPm(timeStr: string): string {
  if (!timeStr) return "";
  const parts = timeStr.split(":");
  let hours = parseInt(parts[0], 10);
  if (isNaN(hours)) return timeStr;
  const minutes = parts[1] ? parts[1].slice(0, 2) : "00";
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12;
  return `${hours.toString().padStart(2, "0")}:${minutes} ${ampm}`;
}

export const WEEK_DAYS = [
  { day: 1, name: "Mon", full: "Monday" },
  { day: 2, name: "Tue", full: "Tuesday" },
  { day: 3, name: "Wed", full: "Wednesday" },
  { day: 4, name: "Thu", full: "Thursday" },
  { day: 5, name: "Fri", full: "Friday" },
  { day: 6, name: "Sat", full: "Saturday" }
];

// Reusable Confirmation Popup Modal
