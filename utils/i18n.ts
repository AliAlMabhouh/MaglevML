import { kvGet, kvSet } from './prefs/kv';

export type LanguageCode =
  | 'en' | 'ar' | 'de' | 'es' | 'fa' | 'fr' | 'he' | 'hi' | 'id' | 'it'
  | 'ja' | 'ko' | 'nl' | 'pl' | 'pt' | 'ru' | 'tr' | 'uk' | 'ur' | 'zh';

export type TranslationKey =
  | 'transfers' | 'search' | 'feeds' | 'settings' | 'assistant' | 'browser'
  | 'app' | 'general' | 'findingThings' | 'networkPower' | 'appearance'
  | 'notifications' | 'backupRestore' | 'searchSources' | 'autoDownload'
  | 'subtitles' | 'addingFinishing' | 'speedSharing' | 'videoSites'
  | 'scheduling' | 'network' | 'power' | 'about' | 'updates' | 'tips'
  | 'stats' | 'language' | 'languageDescription' | 'systemDefault'
  | 'restartRequired' | 'restartDescription' | 'languageSearch'
  | 'on' | 'off' | 'unlimited' | 'chargingOnly' | 'wifiOnly';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  rtl: boolean;
}

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', rtl: false },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', rtl: true },
  { code: 'de', name: 'German', nativeName: 'Deutsch', rtl: false },
  { code: 'es', name: 'Spanish', nativeName: 'Español', rtl: false },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', rtl: true },
  { code: 'fr', name: 'French', nativeName: 'Français', rtl: false },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', rtl: true },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', rtl: false },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', rtl: false },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', rtl: false },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', rtl: false },
  { code: 'ko', name: 'Korean', nativeName: '한국어', rtl: false },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', rtl: false },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', rtl: false },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', rtl: false },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', rtl: false },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', rtl: false },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', rtl: false },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', rtl: true },
  { code: 'zh', name: 'Chinese (Simplified)', nativeName: '简体中文', rtl: false },
];

export type LanguagePreference = LanguageCode | 'system';
export const LANGUAGE_STORAGE_KEY = 'maglev.language';

const en: Record<TranslationKey, string> = {
  transfers: 'Transfers', search: 'Search', feeds: 'Feeds', settings: 'Settings',
  assistant: 'Assistant', browser: 'Browser', app: 'App', general: 'General',
  findingThings: 'Finding things', networkPower: 'Network and power',
  appearance: 'Appearance', notifications: 'Notifications',
  backupRestore: 'Backup and restore', searchSources: 'Search sources',
  autoDownload: 'Auto-download', subtitles: 'Subtitles',
  addingFinishing: 'Adding and finishing', speedSharing: 'Speed and sharing',
  videoSites: 'Video sites', scheduling: 'Scheduling', network: 'Network',
  power: 'Power', about: 'About', updates: 'Updates', tips: 'Tips', stats: 'Stats',
  language: 'Language', languageDescription: 'Choose the language used by Maglev.',
  systemDefault: 'Follow device language', restartRequired: 'Restart required',
  restartDescription: 'Close and reopen Maglev to apply the new layout direction.',
  languageSearch: 'Search languages', on: 'On', off: 'Off',
  unlimited: 'Unlimited', chargingOnly: 'Charging only', wifiOnly: 'Wi-Fi only',
};

const messages: Partial<Record<LanguageCode, Partial<Record<TranslationKey, string>>>> = {
  ar: {
    transfers: 'التنزيلات', search: 'بحث', feeds: 'الخلاصات', settings: 'الإعدادات',
    assistant: 'المساعد', browser: 'المتصفح', app: 'التطبيق', general: 'عام',
    findingThings: 'العثور على المحتوى', networkPower: 'الشبكة والطاقة',
    appearance: 'المظهر', notifications: 'الإشعارات', backupRestore: 'النسخ الاحتياطي والاستعادة',
    searchSources: 'مصادر البحث', autoDownload: 'التنزيل التلقائي', subtitles: 'الترجمة',
    addingFinishing: 'إضافة التنزيلات وإنهاؤها', speedSharing: 'السرعة والمشاركة',
    videoSites: 'مواقع الفيديو', scheduling: 'الجدولة', network: 'الشبكة',
    power: 'الطاقة', about: 'حول التطبيق', updates: 'التحديثات', tips: 'نصائح',
    stats: 'الإحصائيات', language: 'اللغة', languageDescription: 'اختر اللغة المستخدمة في Maglev.',
    systemDefault: 'استخدام لغة الجهاز', restartRequired: 'إعادة التشغيل مطلوبة',
    restartDescription: 'أغلق Maglev وافتحه مجدداً لتطبيق اتجاه التخطيط الجديد.',
    languageSearch: 'البحث عن لغة', on: 'مفعّل', off: 'متوقف',
    unlimited: 'غير محدود', chargingOnly: 'أثناء الشحن فقط', wifiOnly: 'واي فاي فقط',
  },
  de: {
    transfers: 'Downloads', search: 'Suche', feeds: 'Feeds', settings: 'Einstellungen',
    assistant: 'Assistent', browser: 'Browser', app: 'App', general: 'Allgemein',
    findingThings: 'Inhalte finden', networkPower: 'Netzwerk und Energie',
    appearance: 'Darstellung', notifications: 'Benachrichtigungen',
    backupRestore: 'Sichern und wiederherstellen', searchSources: 'Suchquellen',
    autoDownload: 'Automatischer Download', subtitles: 'Untertitel',
    addingFinishing: 'Hinzufügen und Abschließen', speedSharing: 'Geschwindigkeit und Teilen',
    videoSites: 'Videoseiten', scheduling: 'Zeitplanung', network: 'Netzwerk',
    power: 'Energie', about: 'Über', updates: 'Updates', tips: 'Tipps', stats: 'Statistik',
    language: 'Sprache', languageDescription: 'Wähle die Sprache für Maglev.',
    systemDefault: 'Gerätesprache verwenden', restartRequired: 'Neustart erforderlich',
    restartDescription: 'Schließe Maglev und öffne es erneut, um die Schreibrichtung anzuwenden.',
    languageSearch: 'Sprachen suchen', on: 'Ein', off: 'Aus', unlimited: 'Unbegrenzt',
    chargingOnly: 'Nur beim Laden', wifiOnly: 'Nur WLAN',
  },
  es: {
    transfers: 'Transferencias', search: 'Buscar', feeds: 'Fuentes', settings: 'Ajustes',
    assistant: 'Asistente', browser: 'Navegador', app: 'Aplicación', general: 'General',
    findingThings: 'Buscar contenido', networkPower: 'Red y energía',
    appearance: 'Apariencia', notifications: 'Notificaciones', backupRestore: 'Copia y restauración',
    searchSources: 'Fuentes de búsqueda', autoDownload: 'Descarga automática',
    subtitles: 'Subtítulos', addingFinishing: 'Añadir y finalizar',
    speedSharing: 'Velocidad y uso compartido', videoSites: 'Sitios de vídeo',
    scheduling: 'Programación', network: 'Red', power: 'Energía', about: 'Acerca de',
    updates: 'Actualizaciones', tips: 'Consejos', stats: 'Estadísticas',
    language: 'Idioma', languageDescription: 'Elige el idioma de Maglev.',
    systemDefault: 'Usar idioma del dispositivo', restartRequired: 'Se requiere reiniciar',
    restartDescription: 'Cierra y vuelve a abrir Maglev para aplicar la dirección de la interfaz.',
    languageSearch: 'Buscar idiomas', on: 'Activado', off: 'Desactivado',
    unlimited: 'Ilimitado', chargingOnly: 'Solo al cargar', wifiOnly: 'Solo Wi-Fi',
  },
  fa: {
    transfers: 'انتقال‌ها', search: 'جستجو', feeds: 'فیدها', settings: 'تنظیمات',
    assistant: 'دستیار', browser: 'مرورگر', app: 'برنامه', general: 'عمومی',
    findingThings: 'پیدا کردن محتوا', networkPower: 'شبکه و انرژی',
    appearance: 'ظاهر', notifications: 'اعلان‌ها', backupRestore: 'پشتیبان‌گیری و بازیابی',
    searchSources: 'منابع جستجو', autoDownload: 'دانلود خودکار', subtitles: 'زیرنویس',
    addingFinishing: 'افزودن و تکمیل', speedSharing: 'سرعت و اشتراک‌گذاری',
    videoSites: 'سایت‌های ویدیو', scheduling: 'زمان‌بندی', network: 'شبکه',
    power: 'انرژی', about: 'درباره', updates: 'به‌روزرسانی‌ها', tips: 'راهنما',
    stats: 'آمار', language: 'زبان', languageDescription: 'زبان مورد استفاده در Maglev را انتخاب کنید.',
    systemDefault: 'استفاده از زبان دستگاه', restartRequired: 'راه‌اندازی مجدد لازم است',
    restartDescription: 'برای اعمال جهت جدید رابط، Maglev را ببندید و دوباره باز کنید.',
    languageSearch: 'جستجوی زبان‌ها', on: 'روشن', off: 'خاموش',
    unlimited: 'نامحدود', chargingOnly: 'فقط هنگام شارژ', wifiOnly: 'فقط وای‌فای',
  },
  fr: {
    transfers: 'Transferts', search: 'Rechercher', feeds: 'Flux', settings: 'Paramètres',
    assistant: 'Assistant', browser: 'Navigateur', app: 'Application', general: 'Général',
    findingThings: 'Trouver du contenu', networkPower: 'Réseau et énergie',
    appearance: 'Apparence', notifications: 'Notifications', backupRestore: 'Sauvegarde et restauration',
    searchSources: 'Sources de recherche', autoDownload: 'Téléchargement automatique',
    subtitles: 'Sous-titres', addingFinishing: 'Ajout et finalisation',
    speedSharing: 'Vitesse et partage', videoSites: 'Sites vidéo', scheduling: 'Planification',
    network: 'Réseau', power: 'Énergie', about: 'À propos', updates: 'Mises à jour',
    tips: 'Conseils', stats: 'Statistiques', language: 'Langue',
    languageDescription: 'Choisissez la langue utilisée par Maglev.',
    systemDefault: 'Suivre la langue de l’appareil', restartRequired: 'Redémarrage requis',
    restartDescription: 'Fermez puis rouvrez Maglev pour appliquer le sens de mise en page.',
    languageSearch: 'Rechercher une langue', on: 'Activé', off: 'Désactivé',
    unlimited: 'Illimité', chargingOnly: 'En charge uniquement', wifiOnly: 'Wi-Fi uniquement',
  },
  he: {
    transfers: 'העברות', search: 'חיפוש', feeds: 'עדכונים', settings: 'הגדרות',
    assistant: 'עוזר', browser: 'דפדפן', app: 'אפליקציה', general: 'כללי',
    findingThings: 'מציאת תוכן', networkPower: 'רשת וסוללה',
    appearance: 'מראה', notifications: 'התראות', backupRestore: 'גיבוי ושחזור',
    searchSources: 'מקורות חיפוש', autoDownload: 'הורדה אוטומטית',
    subtitles: 'כתוביות', addingFinishing: 'הוספה וסיום', speedSharing: 'מהירות ושיתוף',
    videoSites: 'אתרי וידאו', scheduling: 'תזמון', network: 'רשת', power: 'סוללה',
    about: 'מידע', updates: 'עדכונים', tips: 'טיפים', stats: 'נתונים',
    language: 'שפה', languageDescription: 'בחרו את השפה של Maglev.',
    systemDefault: 'שפת המכשיר', restartRequired: 'נדרשת הפעלה מחדש',
    restartDescription: 'סגרו ופתחו מחדש את Maglev כדי להחיל את כיוון הממשק.',
    languageSearch: 'חיפוש שפות', on: 'פעיל', off: 'כבוי',
    unlimited: 'ללא הגבלה', chargingOnly: 'בזמן טעינה בלבד', wifiOnly: 'Wi-Fi בלבד',
  },
  hi: {
    transfers: 'डाउनलोड', search: 'खोजें', feeds: 'फ़ीड', settings: 'सेटिंग',
    assistant: 'सहायक', browser: 'ब्राउज़र', app: 'ऐप', general: 'सामान्य',
    findingThings: 'सामग्री खोजें', networkPower: 'नेटवर्क और पावर',
    appearance: 'दिखावट', notifications: 'सूचनाएँ', backupRestore: 'बैकअप और पुनर्स्थापना',
    searchSources: 'खोज स्रोत', autoDownload: 'अपने आप डाउनलोड', subtitles: 'उपशीर्षक',
    addingFinishing: 'जोड़ना और पूरा करना', speedSharing: 'गति और साझा करना',
    videoSites: 'वीडियो साइट', scheduling: 'शेड्यूल', network: 'नेटवर्क',
    power: 'पावर', about: 'ऐप के बारे में', updates: 'अपडेट', tips: 'सुझाव',
    stats: 'आँकड़े', language: 'भाषा', languageDescription: 'Maglev की भाषा चुनें।',
    systemDefault: 'डिवाइस की भाषा', restartRequired: 'रीस्टार्ट आवश्यक',
    restartDescription: 'लेआउट दिशा लागू करने के लिए Maglev बंद करके फिर खोलें।',
    languageSearch: 'भाषाएँ खोजें', on: 'चालू', off: 'बंद',
    unlimited: 'असीमित', chargingOnly: 'केवल चार्जिंग पर', wifiOnly: 'केवल Wi-Fi',
  },
  id: {
    transfers: 'Unduhan', search: 'Cari', feeds: 'Feed', settings: 'Pengaturan',
    assistant: 'Asisten', browser: 'Browser', app: 'Aplikasi', general: 'Umum',
    findingThings: 'Cari konten', networkPower: 'Jaringan dan daya',
    appearance: 'Tampilan', notifications: 'Notifikasi', backupRestore: 'Cadangkan dan pulihkan',
    searchSources: 'Sumber pencarian', autoDownload: 'Unduh otomatis', subtitles: 'Subtitle',
    addingFinishing: 'Menambah dan menyelesaikan', speedSharing: 'Kecepatan dan berbagi',
    videoSites: 'Situs video', scheduling: 'Penjadwalan', network: 'Jaringan',
    power: 'Daya', about: 'Tentang', updates: 'Pembaruan', tips: 'Tips', stats: 'Statistik',
    language: 'Bahasa', languageDescription: 'Pilih bahasa untuk Maglev.',
    systemDefault: 'Ikuti bahasa perangkat', restartRequired: 'Perlu dimulai ulang',
    restartDescription: 'Tutup lalu buka kembali Maglev untuk menerapkan arah tata letak.',
    languageSearch: 'Cari bahasa', on: 'Aktif', off: 'Nonaktif',
    unlimited: 'Tanpa batas', chargingOnly: 'Hanya saat mengisi daya', wifiOnly: 'Hanya Wi-Fi',
  },
  it: {
    transfers: 'Trasferimenti', search: 'Cerca', feeds: 'Feed', settings: 'Impostazioni',
    assistant: 'Assistente', browser: 'Browser', app: 'App', general: 'Generale',
    findingThings: 'Trova contenuti', networkPower: 'Rete e alimentazione',
    appearance: 'Aspetto', notifications: 'Notifiche', backupRestore: 'Backup e ripristino',
    searchSources: 'Fonti di ricerca', autoDownload: 'Download automatico',
    subtitles: 'Sottotitoli', addingFinishing: 'Aggiunta e completamento',
    speedSharing: 'Velocità e condivisione', videoSites: 'Siti video',
    scheduling: 'Programmazione', network: 'Rete', power: 'Alimentazione',
    about: 'Informazioni', updates: 'Aggiornamenti', tips: 'Suggerimenti', stats: 'Statistiche',
    language: 'Lingua', languageDescription: 'Scegli la lingua di Maglev.',
    systemDefault: 'Segui la lingua del dispositivo', restartRequired: 'Riavvio richiesto',
    restartDescription: 'Chiudi e riapri Maglev per applicare la direzione del layout.',
    languageSearch: 'Cerca lingue', on: 'Attivo', off: 'Disattivato',
    unlimited: 'Illimitato', chargingOnly: 'Solo durante la ricarica', wifiOnly: 'Solo Wi-Fi',
  },
  ja: {
    transfers: 'ダウンロード', search: '検索', feeds: 'フィード', settings: '設定',
    assistant: 'アシスタント', browser: 'ブラウザー', app: 'アプリ', general: '一般',
    findingThings: 'コンテンツを探す', networkPower: 'ネットワークと電源',
    appearance: '外観', notifications: '通知', backupRestore: 'バックアップと復元',
    searchSources: '検索ソース', autoDownload: '自動ダウンロード', subtitles: '字幕',
    addingFinishing: '追加と完了', speedSharing: '速度と共有', videoSites: '動画サイト',
    scheduling: 'スケジュール', network: 'ネットワーク', power: '電源',
    about: 'アプリ情報', updates: 'アップデート', tips: 'ヒント', stats: '統計',
    language: '言語', languageDescription: 'Maglevで使用する言語を選択します。',
    systemDefault: '端末の言語に合わせる', restartRequired: '再起動が必要です',
    restartDescription: 'レイアウト方向を適用するにはMaglevを終了して再度開いてください。',
    languageSearch: '言語を検索', on: 'オン', off: 'オフ',
    unlimited: '無制限', chargingOnly: '充電中のみ', wifiOnly: 'Wi-Fiのみ',
  },
  ko: {
    transfers: '전송', search: '검색', feeds: '피드', settings: '설정',
    assistant: '도우미', browser: '브라우저', app: '앱', general: '일반',
    findingThings: '콘텐츠 찾기', networkPower: '네트워크 및 전원',
    appearance: '모양', notifications: '알림', backupRestore: '백업 및 복원',
    searchSources: '검색 소스', autoDownload: '자동 다운로드', subtitles: '자막',
    addingFinishing: '추가 및 완료', speedSharing: '속도 및 공유', videoSites: '동영상 사이트',
    scheduling: '예약', network: '네트워크', power: '전원', about: '정보',
    updates: '업데이트', tips: '팁', stats: '통계', language: '언어',
    languageDescription: 'Maglev에서 사용할 언어를 선택하세요.',
    systemDefault: '기기 언어 사용', restartRequired: '다시 시작해야 합니다',
    restartDescription: '레이아웃 방향을 적용하려면 Maglev를 닫았다가 다시 여세요.',
    languageSearch: '언어 검색', on: '켜짐', off: '꺼짐',
    unlimited: '무제한', chargingOnly: '충전 중에만', wifiOnly: 'Wi-Fi만',
  },
  nl: {
    transfers: 'Downloads', search: 'Zoeken', feeds: 'Feeds', settings: 'Instellingen',
    assistant: 'Assistent', browser: 'Browser', app: 'App', general: 'Algemeen',
    findingThings: 'Inhoud zoeken', networkPower: 'Netwerk en energie',
    appearance: 'Weergave', notifications: 'Meldingen', backupRestore: 'Back-up en herstel',
    searchSources: 'Zoekbronnen', autoDownload: 'Automatisch downloaden',
    subtitles: 'Ondertitels', addingFinishing: 'Toevoegen en afronden',
    speedSharing: 'Snelheid en delen', videoSites: 'Videosites', scheduling: 'Planning',
    network: 'Netwerk', power: 'Energie', about: 'Over', updates: 'Updates',
    tips: 'Tips', stats: 'Statistieken', language: 'Taal',
    languageDescription: 'Kies de taal voor Maglev.',
    systemDefault: 'Taal van apparaat volgen', restartRequired: 'Opnieuw starten vereist',
    restartDescription: 'Sluit Maglev en open het opnieuw om de lay-outrichting toe te passen.',
    languageSearch: 'Talen zoeken', on: 'Aan', off: 'Uit',
    unlimited: 'Onbeperkt', chargingOnly: 'Alleen tijdens opladen', wifiOnly: 'Alleen wifi',
  },
  pl: {
    transfers: 'Transfery', search: 'Szukaj', feeds: 'Kanały', settings: 'Ustawienia',
    assistant: 'Asystent', browser: 'Przeglądarka', app: 'Aplikacja', general: 'Ogólne',
    findingThings: 'Znajdowanie treści', networkPower: 'Sieć i zasilanie',
    appearance: 'Wygląd', notifications: 'Powiadomienia', backupRestore: 'Kopia i przywracanie',
    searchSources: 'Źródła wyszukiwania', autoDownload: 'Automatyczne pobieranie',
    subtitles: 'Napisy', addingFinishing: 'Dodawanie i kończenie',
    speedSharing: 'Prędkość i udostępnianie', videoSites: 'Serwisy wideo',
    scheduling: 'Harmonogram', network: 'Sieć', power: 'Zasilanie',
    about: 'Informacje', updates: 'Aktualizacje', tips: 'Wskazówki', stats: 'Statystyki',
    language: 'Język', languageDescription: 'Wybierz język Maglev.',
    systemDefault: 'Język urządzenia', restartRequired: 'Wymagane ponowne uruchomienie',
    restartDescription: 'Zamknij i ponownie otwórz Maglev, aby zastosować kierunek układu.',
    languageSearch: 'Szukaj języków', on: 'Wł.', off: 'Wył.',
    unlimited: 'Bez limitu', chargingOnly: 'Tylko podczas ładowania', wifiOnly: 'Tylko Wi-Fi',
  },
  pt: {
    transfers: 'Transferências', search: 'Pesquisar', feeds: 'Feeds', settings: 'Definições',
    assistant: 'Assistente', browser: 'Navegador', app: 'Aplicação', general: 'Geral',
    findingThings: 'Encontrar conteúdo', networkPower: 'Rede e energia',
    appearance: 'Aparência', notifications: 'Notificações', backupRestore: 'Cópia e restauro',
    searchSources: 'Fontes de pesquisa', autoDownload: 'Transferência automática',
    subtitles: 'Legendas', addingFinishing: 'Adicionar e concluir',
    speedSharing: 'Velocidade e partilha', videoSites: 'Sites de vídeo',
    scheduling: 'Agendamento', network: 'Rede', power: 'Energia', about: 'Sobre',
    updates: 'Atualizações', tips: 'Dicas', stats: 'Estatísticas', language: 'Idioma',
    languageDescription: 'Escolha o idioma usado pelo Maglev.',
    systemDefault: 'Seguir idioma do dispositivo', restartRequired: 'É necessário reiniciar',
    restartDescription: 'Feche e abra novamente o Maglev para aplicar a direção do layout.',
    languageSearch: 'Pesquisar idiomas', on: 'Ativado', off: 'Desativado',
    unlimited: 'Ilimitado', chargingOnly: 'Apenas durante o carregamento', wifiOnly: 'Só Wi-Fi',
  },
  ru: {
    transfers: 'Загрузки', search: 'Поиск', feeds: 'Ленты', settings: 'Настройки',
    assistant: 'Ассистент', browser: 'Браузер', app: 'Приложение', general: 'Общие',
    findingThings: 'Поиск контента', networkPower: 'Сеть и питание',
    appearance: 'Внешний вид', notifications: 'Уведомления', backupRestore: 'Резервное копирование',
    searchSources: 'Источники поиска', autoDownload: 'Автозагрузка', subtitles: 'Субтитры',
    addingFinishing: 'Добавление и завершение', speedSharing: 'Скорость и обмен',
    videoSites: 'Видеосайты', scheduling: 'Расписание', network: 'Сеть',
    power: 'Питание', about: 'О приложении', updates: 'Обновления', tips: 'Советы',
    stats: 'Статистика', language: 'Язык', languageDescription: 'Выберите язык Maglev.',
    systemDefault: 'Язык устройства', restartRequired: 'Требуется перезапуск',
    restartDescription: 'Закройте и снова откройте Maglev, чтобы применить направление интерфейса.',
    languageSearch: 'Поиск языков', on: 'Вкл.', off: 'Выкл.',
    unlimited: 'Без ограничений', chargingOnly: 'Только при зарядке', wifiOnly: 'Только Wi-Fi',
  },
  tr: {
    transfers: 'İndirmeler', search: 'Ara', feeds: 'Akışlar', settings: 'Ayarlar',
    assistant: 'Asistan', browser: 'Tarayıcı', app: 'Uygulama', general: 'Genel',
    findingThings: 'İçerik bulma', networkPower: 'Ağ ve güç',
    appearance: 'Görünüm', notifications: 'Bildirimler', backupRestore: 'Yedekleme ve geri yükleme',
    searchSources: 'Arama kaynakları', autoDownload: 'Otomatik indirme',
    subtitles: 'Altyazılar', addingFinishing: 'Ekleme ve tamamlama',
    speedSharing: 'Hız ve paylaşım', videoSites: 'Video siteleri',
    scheduling: 'Zamanlama', network: 'Ağ', power: 'Güç', about: 'Hakkında',
    updates: 'Güncellemeler', tips: 'İpuçları', stats: 'İstatistikler', language: 'Dil',
    languageDescription: 'Maglev için kullanılacak dili seçin.',
    systemDefault: 'Cihaz dilini kullan', restartRequired: 'Yeniden başlatma gerekli',
    restartDescription: 'Düzen yönünü uygulamak için Maglev’i kapatıp yeniden açın.',
    languageSearch: 'Dil ara', on: 'Açık', off: 'Kapalı',
    unlimited: 'Sınırsız', chargingOnly: 'Yalnızca şarj olurken', wifiOnly: 'Yalnızca Wi-Fi',
  },
  uk: {
    transfers: 'Завантаження', search: 'Пошук', feeds: 'Стрічки', settings: 'Налаштування',
    assistant: 'Помічник', browser: 'Браузер', app: 'Застосунок', general: 'Загальні',
    findingThings: 'Пошук вмісту', networkPower: 'Мережа та живлення',
    appearance: 'Вигляд', notifications: 'Сповіщення', backupRestore: 'Резервне копіювання',
    searchSources: 'Джерела пошуку', autoDownload: 'Автозавантаження', subtitles: 'Субтитри',
    addingFinishing: 'Додавання та завершення', speedSharing: 'Швидкість і поширення',
    videoSites: 'Відеосайти', scheduling: 'Розклад', network: 'Мережа',
    power: 'Живлення', about: 'Про застосунок', updates: 'Оновлення', tips: 'Поради',
    stats: 'Статистика', language: 'Мова', languageDescription: 'Виберіть мову Maglev.',
    systemDefault: 'Мова пристрою', restartRequired: 'Потрібен перезапуск',
    restartDescription: 'Закрийте та знову відкрийте Maglev, щоб застосувати напрямок інтерфейсу.',
    languageSearch: 'Пошук мов', on: 'Увімкнено', off: 'Вимкнено',
    unlimited: 'Без обмежень', chargingOnly: 'Лише під час заряджання', wifiOnly: 'Лише Wi-Fi',
  },
  ur: {
    transfers: 'ڈاؤن لوڈز', search: 'تلاش', feeds: 'فیڈز', settings: 'ترتیبات',
    assistant: 'معاون', browser: 'براؤزر', app: 'ایپ', general: 'عمومی',
    findingThings: 'مواد تلاش کریں', networkPower: 'نیٹ ورک اور پاور',
    appearance: 'ظاہری شکل', notifications: 'اطلاعات', backupRestore: 'بیک اپ اور بحالی',
    searchSources: 'تلاش کے ذرائع', autoDownload: 'خودکار ڈاؤن لوڈ', subtitles: 'سب ٹائٹلز',
    addingFinishing: 'شامل کرنا اور مکمل کرنا', speedSharing: 'رفتار اور شیئرنگ',
    videoSites: 'ویڈیو سائٹس', scheduling: 'شیڈول', network: 'نیٹ ورک',
    power: 'پاور', about: 'تعارف', updates: 'اپ ڈیٹس', tips: 'تجاویز',
    stats: 'اعدادوشمار', language: 'زبان', languageDescription: 'Maglev کی زبان منتخب کریں۔',
    systemDefault: 'ڈیوائس کی زبان استعمال کریں', restartRequired: 'دوبارہ شروع کرنا ضروری ہے',
    restartDescription: 'لے آؤٹ کی سمت لاگو کرنے کے لیے Maglev بند کرکے دوبارہ کھولیں۔',
    languageSearch: 'زبانیں تلاش کریں', on: 'آن', off: 'آف',
    unlimited: 'لامحدود', chargingOnly: 'صرف چارجنگ کے دوران', wifiOnly: 'صرف Wi-Fi',
  },
  zh: {
    transfers: '下载', search: '搜索', feeds: '订阅源', settings: '设置',
    assistant: '助手', browser: '浏览器', app: '应用', general: '通用',
    findingThings: '查找内容', networkPower: '网络和电源',
    appearance: '外观', notifications: '通知', backupRestore: '备份与恢复',
    searchSources: '搜索来源', autoDownload: '自动下载', subtitles: '字幕',
    addingFinishing: '添加与完成', speedSharing: '速度与共享', videoSites: '视频网站',
    scheduling: '计划任务', network: '网络', power: '电源', about: '关于',
    updates: '更新', tips: '提示', stats: '统计', language: '语言',
    languageDescription: '选择 Maglev 使用的语言。',
    systemDefault: '跟随设备语言', restartRequired: '需要重新启动',
    restartDescription: '关闭并重新打开 Maglev 以应用新的布局方向。',
    languageSearch: '搜索语言', on: '开启', off: '关闭',
    unlimited: '不限', chargingOnly: '仅充电时', wifiOnly: '仅 Wi-Fi',
  },
};

export function normalizeLanguage(input?: string | null): LanguageCode {
  const base = (input ?? 'en').replace(/_/g, '-').toLowerCase().split('-')[0];
  return LANGUAGES.some((item) => item.code === base) ? (base as LanguageCode) : 'en';
}

export function deviceLanguage(): LanguageCode {
  try {
    return normalizeLanguage(Intl.DateTimeFormat().resolvedOptions().locale);
  } catch {
    return 'en';
  }
}

export function languageForPreference(preference: LanguagePreference): LanguageCode {
  return preference === 'system' ? deviceLanguage() : preference;
}

export function isRtlLanguage(code: LanguageCode): boolean {
  return LANGUAGES.find((item) => item.code === code)?.rtl ?? false;
}

export function translate(code: LanguageCode, key: TranslationKey): string {
  return messages[code]?.[key] ?? en[key];
}


const COMMON_LABEL_KEYS: Record<string, TranslationKey> = {
  'transfers': 'transfers', 'downloads': 'transfers', 'search': 'search',
  'feeds': 'feeds', 'settings': 'settings', 'assistant': 'assistant',
  'browser': 'browser', 'app': 'app', 'general': 'general',
  'finding things': 'findingThings', 'network and power': 'networkPower',
  'appearance': 'appearance', 'notifications': 'notifications',
  'backup and restore': 'backupRestore', 'backup & restore': 'backupRestore',
  'search sources': 'searchSources', 'auto-download': 'autoDownload',
  'auto download': 'autoDownload', 'subtitles': 'subtitles',
  'adding and finishing': 'addingFinishing', 'speed and sharing': 'speedSharing',
  'video sites': 'videoSites', 'scheduling': 'scheduling', 'network': 'network',
  'power': 'power', 'about': 'about', 'about maglev': 'about',
  'updates': 'updates', 'tips': 'tips', 'stats': 'stats', 'statistics': 'stats',
  'language': 'language', 'follow device language': 'systemDefault',
  'use device language': 'systemDefault', 'system default': 'systemDefault',
  'on': 'on', 'enabled': 'on', 'off': 'off', 'disabled': 'off',
  'unlimited': 'unlimited', 'charging only': 'chargingOnly', 'wi-fi only': 'wifiOnly',
  'wifi only': 'wifiOnly',
};

export function translateText(code: LanguageCode, value: string): string {
  const key = COMMON_LABEL_KEYS[value.trim().toLowerCase()];
  return key ? translate(code, key) : value;
}

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((item) => item.code === code) ?? LANGUAGES[0];
}

export function readLanguagePreference(): LanguagePreference {
  const saved = kvGet(LANGUAGE_STORAGE_KEY);
  if (saved === 'system' || LANGUAGES.some((item) => item.code === saved)) return saved as LanguagePreference;
  return 'system';
}

export function saveLanguagePreference(value: LanguagePreference): void {
  kvSet(LANGUAGE_STORAGE_KEY, value);
}
