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
  const { language, isRTL } = useLanguage();
  const localizedChildren = typeof children === 'string' ? translateText(language, children) : children;
  const directionStyle = typeof children === 'string' && localizedChildren !== children
    ? { writingDirection: isRTL ? 'rtl' as const : 'ltr' as const }
    : undefined;
  return (
    <NativeText
      ref={ref}
      {...props}
      style={directionStyle ? [props.style, directionStyle] : props.style}
      accessibilityLabel={accessibilityLabel ? translateText(language, accessibilityLabel) : accessibilityLabel}
      accessibilityHint={accessibilityHint ? translateText(language, accessibilityHint) : accessibilityHint}
    >
      {localizedChildren}
    </NativeText>
  );
});
