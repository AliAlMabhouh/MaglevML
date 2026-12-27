import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { I18nManager } from 'react-native';
import {
  deviceLanguage,
  isRtlLanguage,
  languageForPreference,
  readLanguagePreference,
  saveLanguagePreference,
  translate,
  type LanguageCode,
  type LanguagePreference,
  type TranslationKey,
} from '../utils/i18n';

interface LanguageContextValue {
  preference: LanguagePreference;
  language: LanguageCode;
  isRTL: boolean;
  restartRequired: boolean;
  setLanguage: (value: LanguagePreference) => void;
  t: (key: TranslationKey) => string;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
  formatDate: (value: Date | number, options?: Intl.DateTimeFormatOptions) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreference] = useState<LanguagePreference>(readLanguagePreference);
  const language = languageForPreference(preference);
  const isRTL = isRtlLanguage(language);
  const [restartRequired, setRestartRequired] = useState(false);

  useEffect(() => {
    // Android mirrors start/end layout values after the next process start. Keep the native
    // direction preference in sync without forcing an in-place reload that could interrupt a transfer.
    I18nManager.allowRTL(true);
    if (I18nManager.isRTL !== isRTL) setRestartRequired(true);
    I18nManager.forceRTL(isRTL);
  }, []);

  const setLanguage = useCallback((value: LanguagePreference) => {
    const nextLanguage = languageForPreference(value);
    const nextRTL = isRtlLanguage(nextLanguage);
    saveLanguagePreference(value);
    setPreference(value);
    I18nManager.allowRTL(true);
    if (I18nManager.isRTL !== nextRTL) setRestartRequired(true);
    I18nManager.forceRTL(nextRTL);
  }, []);

  const t = useCallback((key: TranslationKey) => translate(language, key), [language]);
  const formatNumber = useCallback(
    (value: number, options?: Intl.NumberFormatOptions) => new Intl.NumberFormat(language, options).format(value),
    [language],
  );
  const formatDate = useCallback(
    (value: Date | number, options?: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(language, options).format(value),
    [language],
  );

  const value = useMemo(
    () => ({ preference, language, isRTL, restartRequired, setLanguage, t, formatNumber, formatDate }),
    [preference, language, isRTL, restartRequired, setLanguage, t, formatNumber, formatDate],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}

export function currentDeviceLanguage(): LanguageCode {
  return deviceLanguage();
}
