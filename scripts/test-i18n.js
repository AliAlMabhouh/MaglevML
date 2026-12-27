const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const i18n = read('utils/i18n.ts');
const provider = read('context/LanguageContext.tsx');
const manifest = read('app.json');

const codes = [...i18n.matchAll(/\{ code: '([a-z]+)'/g)].map((match) => match[1]);
const expected = ['en', 'ar', 'de', 'es', 'fa', 'fr', 'he', 'hi', 'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt', 'ru', 'tr', 'uk', 'ur', 'zh'];
if (JSON.stringify(codes) !== JSON.stringify(expected)) throw new Error('Language list is incomplete or out of order');
for (const code of expected.filter((code) => code !== 'en')) {
  if (!new RegExp('^  ' + code + ': \\{', 'm').test(i18n)) throw new Error('Missing translation catalog for ' + code);
}
for (const code of ['ar', 'fa', 'he', 'ur']) {
  if (!new RegExp("code: '" + code + "', name: '[^']+', nativeName: '[^']+', rtl: true").test(i18n)) {
    throw new Error('RTL metadata missing for ' + code);
  }
}
for (const phrase of ['translateText', 'languageForPreference', 'isRtlLanguage', 'readLanguagePreference', 'saveLanguagePreference']) {
  if (!i18n.includes(phrase)) throw new Error('Missing localization API: ' + phrase);
}
if (!provider.includes('I18nManager.allowRTL(true)') || !provider.includes('I18nManager.forceRTL')) {
  throw new Error('Native RTL configuration is missing');
}
if (!manifest.includes('"supportsRTL": true')) throw new Error('Android supportsRTL must be enabled');
for (const file of [
  'components/LocalizedText.tsx', 'components/settings/SettingsParts.tsx', 'components/ui/Button.tsx', 'components/ui/Screen.tsx', 'components/ui/ListRow.tsx',
  'components/ui/SectionHeader.tsx', 'components/ui/Chip.tsx', 'components/ui/EmptyBlock.tsx',
  'components/ui/Sheet.tsx', 'components/ui/Banner.tsx', 'components/ui/TextField.tsx',
  'components/ui/SegmentedControl.tsx', 'components/ui/IconButton.tsx',
  'components/detail/DoneActions.tsx', 'components/detail/ExistingFilesSheet.tsx',
  'components/detail/PrioritySheet.tsx', 'components/detail/WhyStuck.tsx',
  'components/detail/TrackerSheets.tsx', 'components/files/FilesBar.tsx',
  'components/feeds/RuleEditorSheet.tsx', 'components/search/CloudflareSolverSheet.tsx',
  'components/assistant/CapabilitiesSheet.tsx', 'components/assistant/JargonSheet.tsx',
  'components/assistant/Questionnaire.tsx', 'components/browser/ConnectionTestPanel.tsx',
  'components/settings/NotificationPreview.tsx', 'components/transfers/StatusLine.tsx',
]) {
  const source = read(file);
  if (!source.includes('translateText') && !source.includes('LocalizedText as Text')) throw new Error('Shared UI is not localized: ' + file);
}
for (const file of ['app/(tabs)/search.tsx', 'app/(tabs)/feeds.tsx', 'app/(tabs)/index.tsx']) {
  if (!read(file).includes('LocalizedText as Text')) throw new Error('Localized text wrapper is missing: ' + file);
}
const workflowKeys = ['queueAdd', 'queueNotStarted', 'queueStartAll', 'feedsNoneTitle', 'feedsNoneBody', 'feedsNothingNewTitle', 'feedsNothingNewBody', 'newFeedSubtitle', 'feedAlreadyFollowed', 'feedInvalidUrl', 'downloadConnecting', 'downloadWaitingServer', 'downloadFinishing', 'downloadFolderUnavailable', 'downloadFileMissing', 'downloadFileChanged', 'downloadLinkNotFile', 'downloadChecksumMismatch', 'downloadNoApp', 'downloadServerStopped', 'downloadPermission', 'downloadTooBig', 'downloadLocalBlocked', 'downloadLanAddress', 'downloadPolicyBlocked', 'downloadAuthRequired', 'downloadLinkRefused', 'downloadNotFound'];
const workflowCatalog = i18n.slice(i18n.indexOf('const workflowMessages:'));
for (const code of expected.filter((code) => code !== 'en')) {
  const start = workflowCatalog.indexOf('  ' + code + ': {');
  const end = workflowCatalog.indexOf('\n  },', start);
  const finalEnd = end < 0 ? workflowCatalog.indexOf('\n  }\n};', start) : end;
  if (start < 0 || finalEnd < 0) throw new Error('Missing workflow translations for ' + code);
  const localeBlock = workflowCatalog.slice(start, finalEnd);
  for (const key of workflowKeys) if (!localeBlock.includes(key + ':')) throw new Error('Missing ' + key + ' translation for ' + code);
}
const featureKeys = ['notificationDownloadsTitle', 'notificationSummaryTitle', 'notificationSummaryBody', 'notificationEachTitle', 'notificationEachBody', 'notificationBigTitle', 'notificationBigBody', 'notificationFinishedAlerts', 'notificationFinishedAlertsBody', 'notificationLiveProgress', 'notificationLiveProgressBody', 'notificationPreviewLabel', 'notificationPauseAll', 'notificationStopMaglev', 'connectionRunning', 'connectionCopy', 'connectionAgain', 'connectionBack', 'connectionCopied', 'connectionCopyFailed', 'connectionFailurePrefix'];
for (const key of featureKeys) {
  if (!i18n.includes(key)) throw new Error('Missing feature translation key: ' + key);
}
const featureCatalog = i18n.slice(i18n.indexOf('const featureMessages:'));
for (const code of expected.filter((code) => code !== 'en')) {
  const start = featureCatalog.indexOf('  ' + code + ': {');
  const end = featureCatalog.indexOf('\n  },', start);
  const finalEnd = end < 0 ? featureCatalog.indexOf('\n  }\n};', start) : end;
  if (start < 0 || finalEnd < 0) throw new Error('Missing feature translations for ' + code);
  const localeBlock = featureCatalog.slice(start, finalEnd);
  for (const key of featureKeys) {
    if (!localeBlock.includes(key + ':')) throw new Error('Missing ' + key + ' translation for ' + code);
  }
}
if (!read('components/settings/NotificationPreview.tsx').includes('LocalizedText as Text')) throw new Error('Notification preview is not localized');
console.log('i18n contract passed: 20 languages, RTL metadata, persistence, and shared UI localization');
