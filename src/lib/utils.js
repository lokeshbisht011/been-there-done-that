import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const emojiIcon = (emoji) =>
  L.divIcon({
    html: `<div style="font-size: 24px">${emoji}</div>`,
    className: "",
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  });

export const pluralize = (count, singular, plural) =>
  count === 1 ? singular : plural;
