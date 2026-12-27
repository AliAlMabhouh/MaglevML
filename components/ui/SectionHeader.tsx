import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { translateText } from '../../utils/i18n';
import { ThemeColors, radius, spacing, type, touch } from '../../constants/theme';
import { FocusAnchor, sectionKey } from '../settings/settingsFocus';
import { useFocusRing } from './useFocusRing';

export interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Small element after the title, such as a tag. */
  trailing?: React.ReactNode;
}

export function SectionHeader({ title, actionLabel, onAction, trailing }: SectionHeaderProps) {
  const { colors } = useTheme();
  const { language } = useLanguage();
  title = translateText(language, title);
  actionLabel = actionLabel ? translateText(language, actionLabel) : actionLabel;
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { focusStyle, onFocus, onBlur } = useFocusRing({ borderRadius: radius.sm });
  return (
    <FocusAnchor anchorKey={sectionKey(title)}>
      <View style={styles.row}>
        <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
          {title}
        </Text>
        {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
        {actionLabel && onAction ? (
          <Pressable
            onPress={onAction}
            focusable={true}
            onFocus={onFocus}
            onBlur={onBlur}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="button"
            accessibilityLabel={actionLabel}
            style={({ pressed }) => [styles.action, pressed && styles.pressed, focusStyle]}
          >
            <Text style={styles.actionText}>{actionLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    </FocusAnchor>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    row: {
      minHeight: touch.min,
      paddingTop: spacing.sm,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xs,
    },
    title: {
      ...type.bodyStrong,
      fontSize: type.size.xl,
      color: c.text,
      flexShrink: 1,
    },
    trailing: { marginLeft: spacing.sm, marginRight: 'auto' },
    action: { minHeight: 20, justifyContent: 'center' },
    pressed: { opacity: 0.6 },
    actionText: { ...type.bodyStrong, fontSize: type.size.sm, color: c.accentText },
  });
