// Persian numeral helpers
const FA = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toFa(input: number | string): string {
  return String(input).replace(/[0-9]/g, (d) => FA[Number(d)]);
}

export function faDate(d: Date): string {
  return toFa(
    new Intl.DateTimeFormat("fa-IR", { day: "numeric", month: "long", year: "numeric" }).format(d),
  );
}

export function daysBetween(a: Date, b: Date): number {
  const ms = 24 * 60 * 60 * 1000;
  return Math.floor(
    (Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) -
      Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) /
      ms,
  );
}

export function plantEmoji(type?: string | null): string {
  switch (type) {
    case "cactus":
      return "🌵";
    case "garden":
      return "🌻";
    case "aquatic":
      return "🪷";
    default:
      return "🪴";
  }
}

/** YYYY-MM-DD in the device's local time zone. */
export function localIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** The name the app addresses the user by: chosen display name, else profile name. */
export function addressName(
  profile: { display_name?: string | null; name?: string | null } | null | undefined,
  fallback = "دوست گیاه‌دوست",
): string {
  return profile?.display_name?.trim() || profile?.name?.trim() || fallback;
}

/** "09:00" -> "۹:۰۰ صبح" for display next to native time inputs. */
export function faTime(time: string): string {
  const [hRaw, mRaw] = time.split(":").map(Number);
  if (!Number.isFinite(hRaw)) return toFa(time);
  const period = hRaw < 12 ? "صبح" : hRaw < 18 ? "بعدازظهر" : "شب";
  const h12 = hRaw % 12 === 0 ? 12 : hRaw % 12;
  return `${toFa(h12)}:${toFa(String(mRaw || 0).padStart(2, "0"))} ${period}`;
}
