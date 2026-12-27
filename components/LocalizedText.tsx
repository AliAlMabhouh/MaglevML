import React, { forwardRef } from 'react';
import { Text as NativeText, type TextProps } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { translateText } from '../utils/i18n';

/**
 * Drop-in Text wrapper. It translates only known application phrases; user-entered names,
 * URLs, filenames, provider output, and other unknown content remain untouched.
 */
export const LocalizedText = forwardRef<NativeText, TextProps>(function LocalizedText(
  { children, accessibilityLabel, accessibilityHint, ...props },
  ref,
) {
  const { language } = useLanguage();
  const localizedChildren = typeof children === 'string' ? translateText(language, children) : children;
  return (
    <NativeText
      ref={ref}
      {...props}
      accessibilityLabel={accessibilityLabel ? translateText(language, accessibilityLabel) : accessibilityLabel}
      accessibilityHint={accessibilityHint ? translateText(language, accessibilityHint) : accessibilityHint}
    >
      {localizedChildren}
    </NativeText>
  );
});
