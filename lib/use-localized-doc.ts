"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

/**
 * A long document in the visitor's language: English (what the server renders)
 * first, then the translation, downloaded only when that language is active.
 */
export function useLocalizedDoc<T>(en: T, loaders: Record<string, () => Promise<T>>): T {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const [loaded, setLoaded] = useState<{ lang: string; doc: T } | null>(null);

  useEffect(() => {
    const load = loaders[lang];
    if (!load) return;
    let active = true;
    load()
      .then((doc) => active && setLoaded({ lang, doc }))
      .catch(() => {}); // stays in English
    return () => {
      active = false;
    };
  }, [lang, loaders]);

  return loaded?.lang === lang ? loaded.doc : en;
}
