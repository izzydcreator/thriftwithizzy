export const CURRENCY_OPTIONS = [
  { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', locale: 'en-NG' },
  { code: 'USD', name: 'US Dollar', symbol: '$', locale: 'en-US' },
  { code: 'GBP', name: 'British Pound', symbol: '£', locale: 'en-GB' },
  { code: 'EUR', name: 'Euro', symbol: '€', locale: 'en-IE' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', locale: 'en-CA' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', locale: 'en-AU' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', locale: 'en-NZ' },
  { code: 'GHS', name: 'Ghanaian Cedi', symbol: 'GH₵', locale: 'en-GH' },
  { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', locale: 'en-KE' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', locale: 'en-ZA' },
  { code: 'XOF', name: 'West African CFA Franc', symbol: 'CFA', locale: 'fr-SN' },
  { code: 'XAF', name: 'Central African CFA Franc', symbol: 'FCFA', locale: 'fr-CM' },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', locale: 'ar-AE' },
  { code: 'SAR', name: 'Saudi Riyal', symbol: 'ر.س', locale: 'ar-SA' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', locale: 'en-IN' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', locale: 'ja-JP' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', locale: 'zh-CN' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', locale: 'en-SG' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', locale: 'de-CH' },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', locale: 'sv-SE' },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', locale: 'nb-NO' },
  { code: 'DKK', name: 'Danish Krone', symbol: 'kr', locale: 'da-DK' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', locale: 'pt-BR' },
  { code: 'MXN', name: 'Mexican Peso', symbol: 'MX$', locale: 'es-MX' },
  { code: 'EGP', name: 'Egyptian Pound', symbol: 'E£', locale: 'en-EG' },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', locale: 'tr-TR' },
  { code: 'PKR', name: 'Pakistani Rupee', symbol: 'Rs', locale: 'en-PK' },
  { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', locale: 'en-BD' },
  { code: 'UGX', name: 'Ugandan Shilling', symbol: 'USh', locale: 'en-UG' },
  { code: 'TZS', name: 'Tanzanian Shilling', symbol: 'TSh', locale: 'en-TZ' },
] as const;
export type CurrencyCode = typeof CURRENCY_OPTIONS[number]['code'];
export const COUNTRY_CURRENCY: Record<string, CurrencyCode> = {
  NG:'NGN', US:'USD', GB:'GBP', IE:'EUR', DE:'EUR', FR:'EUR', IT:'EUR', ES:'EUR', PT:'EUR', NL:'EUR', BE:'EUR', AT:'EUR', FI:'EUR', GR:'EUR', LU:'EUR', CY:'EUR', MT:'EUR', EE:'EUR', LV:'EUR', LT:'EUR', SK:'EUR', SI:'EUR', HR:'EUR',
  CA:'CAD', AU:'AUD', NZ:'NZD', GH:'GHS', KE:'KES', ZA:'ZAR', SN:'XOF', CI:'XOF', BF:'XOF', ML:'XOF', NE:'XOF', TG:'XOF', BJ:'XOF', CM:'XAF', GA:'XAF', CG:'XAF', TD:'XAF', CF:'XAF', GQ:'XAF', AE:'AED', SA:'SAR', IN:'INR', JP:'JPY', CN:'CNY', SG:'SGD', CH:'CHF', SE:'SEK', NO:'NOK', DK:'DKK', BR:'BRL', MX:'MXN', EG:'EGP', TR:'TRY', PK:'PKR', BD:'BDT', UG:'UGX', TZ:'TZS'
};
export const isCurrencyCode = (value: string): value is CurrencyCode => CURRENCY_OPTIONS.some((item) => item.code === value);
