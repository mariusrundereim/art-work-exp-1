import type { MediumType } from "@/app/types/medium";

export function parseMediumString(medium: string, mediums: MediumType[]) {
  const parenMatch = medium.match(/^(.+)\s+\((.+)\)$/);
  if (parenMatch) {
    const [, subtypeName, categoryName] = parenMatch;
    const cat = mediums.find((m) => m.name === categoryName);
    const sub = cat?.subtypes.find((s) => s.name === subtypeName);
    if (cat && sub) return { category: cat.id, subtype: sub.id, custom: "" };
  }
  const cat = mediums.find((m) => m.name === medium);
  if (cat) return { category: cat.id, subtype: "", custom: "" };
  return { category: "other", subtype: "", custom: medium };
}

export function buildMediumValue(
  category: string,
  subtype: string,
  custom: string,
  mediums: MediumType[],
) {
  if (category === "other") return custom.trim();
  const cat = mediums.find((m) => m.id === category);
  const sub = cat?.subtypes.find((s) => s.id === subtype);
  if (cat && sub) return `${sub.name} (${cat.name})`;
  if (cat) return cat.name;
  return "";
}
