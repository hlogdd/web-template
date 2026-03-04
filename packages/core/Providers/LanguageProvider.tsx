"use client";

import i18n from "@/packages/locales/config";

import React, { useEffect } from "react";
import { I18nextProvider } from "react-i18next";

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const lang = localStorage.getItem("lang");
    if (lang) i18n.changeLanguage(lang);
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};
