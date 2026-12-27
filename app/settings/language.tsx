import React from 'react';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import { FocusAnchor, rowKey } from '../../components/settings/settingsFocus';
import { SectionHeader } from '../../components/ui';
import { ListRow } from '../../components/ui';
import { Caption, Card, SettingsPage } from '../../components/settings/SettingsParts';
import { useLanguage } from '../../context/LanguageContext';
import { getLanguageOption, LANGUAGES } from '../../utils/i18n';

const LANGUAGE_INDEX_LABEL = 'Language';

export default function LanguageSettings() {
  const { preference, language, restartRequired, setLanguage, t } = useLanguage();
  const current = getLanguageOption(language);

  return (
    <SettingsPage title={t('language')}>
      <Stack.Screen options={{ headerShown: false }} />
      <Caption>{t('languageDescription')}</Caption>
      <FocusAnchor anchorKey={rowKey(LANGUAGE_INDEX_LABEL)}>
        <View>
          <SectionHeader title={t('language')} />
      <Card>
        <ListRow
          title={t('systemDefault')}
          subtitle={current.nativeName}
          selected={preference === 'system'}
          onPress={() => setLanguage('system')}
        />
      </Card>
      <Card>
        {LANGUAGES.map((item) => (
          <ListRow
            key={item.code}
            title={item.nativeName}
            subtitle={item.name}
            selected={preference === item.code}
            onPress={() => setLanguage(item.code)}
          />
        ))}
      </Card>
        </View>
      </FocusAnchor>
      {restartRequired ? (
        <Caption tone="warning">
          {t('restartRequired')}. {t('restartDescription')}
        </Caption>
      ) : null}
    </SettingsPage>
  );
}

export { ErrorBoundary } from '../../components/ErrorScreen';
