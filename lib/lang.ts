import { cookies } from "next/headers";
import { dictionaries, isLang, LANG_COOKIE, type Lang } from "./i18n";

// Server-side: current language from the cookie (default English).
export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return isLang(value) ? value : "en";
}

export async function getDict() {
  const lang = await getLang();
  return { lang, t: dictionaries[lang] };
}
