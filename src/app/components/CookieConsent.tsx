"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function CookieConsent() {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("lumiere_cookie_consent");
    if (!stored) setOpen(true);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[70] bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="text-sm text-gray-600">
          {t("We use cookies to improve your experience.", "نستخدم ملفات تعريف الارتباط لتحسين تجربتك.")}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              window.localStorage.setItem("lumiere_cookie_consent", "1");
              setOpen(false);
            }}
            className="px-4 py-2 bg-gray-900 text-white text-sm rounded hover:bg-rose-700 transition-colors"
          >
            {t("Accept", "موافق")}
          </button>
          <button
            onClick={() => {
              window.localStorage.setItem("lumiere_cookie_consent", "1");
              setOpen(false);
            }}
            className="px-4 py-2 border border-gray-200 text-gray-700 text-sm rounded hover:border-gray-300 transition-colors"
          >
            {t("Decline", "رفض")}
          </button>
        </div>
      </div>
    </div>
  );
}

