"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function LanguageModal() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = window.localStorage.getItem("lumiere_lang_modal_dismissed");
    if (!dismissed) setOpen(true);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50">
      <div className="w-[92%] max-w-md bg-white rounded-lg shadow-xl p-6">
        <h3 className="font-serif text-lg font-light text-gray-900 mb-4">Choose Language</h3>
        <p className="text-sm text-gray-500 mb-6">
          اختر اللغة المناسبة لعرض الموقع.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              setLanguage("en");
              setOpen(false);
              window.localStorage.setItem("lumiere_lang_modal_dismissed", "1");
            }}
            className={`px-4 py-3 border rounded-md text-sm font-medium ${language === "en" ? "border-rose-700 text-rose-700" : "border-gray-200 text-gray-700 hover:border-gray-300"}`}
          >
            English
          </button>
          <button
            onClick={() => {
              setLanguage("ar");
              setOpen(false);
              window.localStorage.setItem("lumiere_lang_modal_dismissed", "1");
            }}
            className={`px-4 py-3 border rounded-md text-sm font-medium ${language === "ar" ? "border-rose-700 text-rose-700" : "border-gray-200 text-gray-700 hover:border-gray-300"}`}
          >
            العربية
          </button>
        </div>
        <button
          onClick={() => {
            setOpen(false);
            window.localStorage.setItem("lumiere_lang_modal_dismissed", "1");
          }}
          className="mt-5 w-full text-sm text-gray-500 hover:text-gray-700"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

