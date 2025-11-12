"use client";
import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        event.target instanceof Node &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const switchLocale = (newLocale: string) => {
    // The pathname from usePathname includes the current locale prefix.
    // We need to replace the current locale with the new one.
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
    setIsOpen(false);
  };

  const currentLanguageName = locale === "en" ? "English (US)" : "Arabic";
  const currentLanguageFlag = locale === "en" ? "🇺🇸" : "🇸🇦";

  return (
    <div className="relative inline-block text-left pr-2" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        className="inline-flex items-center font-medium justify-center px-4 py-2 text-sm rounded-lg cursor-pointer"
      >
        <span className="text-xl me-1">{currentLanguageFlag}</span>
        {currentLanguageName}
      </button>

      {isOpen && (
        <div
          className="absolute right-0 z-50 my-2 w-44 text-base bg-white dark:bg-gray-700 divide-y divide-gray-100 rounded-lg shadow-lg"
          id="language-dropdown-menu"
        >
          <ul className="py-2 font-medium" role="none">
            <li
              onClick={() => switchLocale("en")}
              className="cursor-pointer block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600"
            >
              🇺🇸 English (US)
            </li>
            <li
              onClick={() => switchLocale("ar")}
              className="cursor-pointer block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600"
            >
              🇸🇦 Arabic
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
