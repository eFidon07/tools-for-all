/**
 * [code, name, scale]. Scale turns sample figures into believable ones: a salary of 40,000 suits dollars,
 * while 40,000,000 suits naira. It is not an exchange rate and never touches figures a visitor typed.
 */
const LIST: [code: string, name: string, scale: number][] = [
  ['USD', 'US dollar', 1], ['EUR', 'Euro', 1], ['GBP', 'British pound', 1], ['NGN', 'Nigerian naira', 1000], ['INR', 'Indian rupee', 50],
  ['AED', 'UAE dirham', 5], ['ARS', 'Argentine peso', 1000], ['AUD', 'Australian dollar', 1], ['BDT', 'Bangladeshi taka', 100], ['BGN', 'Bulgarian lev', 2],
  ['BHD', 'Bahraini dinar', 0.5], ['BRL', 'Brazilian real', 5], ['BWP', 'Botswana pula', 10], ['CAD', 'Canadian dollar', 1], ['CHF', 'Swiss franc', 1],
  ['CLP', 'Chilean peso', 1000], ['CNY', 'Chinese yuan', 5], ['COP', 'Colombian peso', 5000], ['CZK', 'Czech koruna', 20], ['DKK', 'Danish krone', 5],
  ['EGP', 'Egyptian pound', 50], ['ETB', 'Ethiopian birr', 100], ['GHS', 'Ghanaian cedi', 10], ['HKD', 'Hong Kong dollar', 10], ['HUF', 'Hungarian forint', 500],
  ['IDR', 'Indonesian rupiah', 10000], ['ILS', 'Israeli shekel', 5], ['JMD', 'Jamaican dollar', 100], ['JOD', 'Jordanian dinar', 1], ['JPY', 'Japanese yen', 100],
  ['KES', 'Kenyan shilling', 100], ['KRW', 'South Korean won', 1000], ['KWD', 'Kuwaiti dinar', 0.5], ['LKR', 'Sri Lankan rupee', 200], ['MAD', 'Moroccan dirham', 10],
  ['MXN', 'Mexican peso', 20], ['MYR', 'Malaysian ringgit', 5], ['NOK', 'Norwegian krone', 10], ['NPR', 'Nepalese rupee', 100], ['NZD', 'New Zealand dollar', 1],
  ['OMR', 'Omani rial', 0.5], ['PEN', 'Peruvian sol', 5], ['PHP', 'Philippine peso', 50], ['PKR', 'Pakistani rupee', 200], ['PLN', 'Polish zloty', 5],
  ['QAR', 'Qatari riyal', 5], ['RON', 'Romanian leu', 5], ['RWF', 'Rwandan franc', 1000], ['SAR', 'Saudi riyal', 5], ['SEK', 'Swedish krona', 10],
  ['SGD', 'Singapore dollar', 1], ['THB', 'Thai baht', 50], ['TND', 'Tunisian dinar', 2], ['TRY', 'Turkish lira', 50], ['TWD', 'New Taiwan dollar', 50],
  ['TZS', 'Tanzanian shilling', 2000], ['UAH', 'Ukrainian hryvnia', 50], ['UGX', 'Ugandan shilling', 5000], ['VND', 'Vietnamese dong', 20000], ['XAF', 'Central African CFA franc', 500],
  ['XOF', 'West African CFA franc', 500], ['ZAR', 'South African rand', 20], ['ZMW', 'Zambian kwacha', 20],
];

export const DEFAULT_CURRENCY = 'USD';
export const CURRENCIES: Record<string, string> = Object.fromEntries(LIST.map(([code, name]) => [code, `${name} (${code})`]));
export const isCurrency = (code: unknown): code is string => typeof code === 'string' && Object.hasOwn(CURRENCIES, code);

const SCALES = Object.fromEntries(LIST.map(([code, , scale]) => [code, scale]));
export const sampleScale = (code: string) => SCALES[code] ?? 1;

// Time zone says where someone is. Language often does not: many people outside the US use US English.
const ZONES: Record<string, string> = {
  'Africa/Lagos': 'NGN', 'Africa/Accra': 'GHS', 'Africa/Nairobi': 'KES', 'Africa/Johannesburg': 'ZAR', 'Africa/Cairo': 'EGP', 'Africa/Kampala': 'UGX',
  'Africa/Dar_es_Salaam': 'TZS', 'Africa/Kigali': 'RWF', 'Africa/Addis_Ababa': 'ETB', 'Africa/Lusaka': 'ZMW', 'Africa/Gaborone': 'BWP', 'Africa/Casablanca': 'MAD',
  'Africa/Tunis': 'TND', 'Africa/Abidjan': 'XOF', 'Africa/Dakar': 'XOF', 'Africa/Douala': 'XAF', 'Europe/London': 'GBP', 'Europe/Belfast': 'GBP',
  'Europe/Zurich': 'CHF', 'Europe/Stockholm': 'SEK', 'Europe/Oslo': 'NOK', 'Europe/Copenhagen': 'DKK', 'Europe/Warsaw': 'PLN', 'Europe/Prague': 'CZK',
  'Europe/Budapest': 'HUF', 'Europe/Bucharest': 'RON', 'Europe/Kyiv': 'UAH', 'Europe/Kiev': 'UAH', 'Europe/Istanbul': 'TRY',
  'Asia/Kolkata': 'INR', 'Asia/Calcutta': 'INR', 'Asia/Karachi': 'PKR', 'Asia/Dhaka': 'BDT', 'Asia/Colombo': 'LKR', 'Asia/Kathmandu': 'NPR', 'Asia/Katmandu': 'NPR',
  'Asia/Dubai': 'AED', 'Asia/Riyadh': 'SAR', 'Asia/Qatar': 'QAR', 'Asia/Kuwait': 'KWD', 'Asia/Bahrain': 'BHD', 'Asia/Muscat': 'OMR', 'Asia/Amman': 'JOD', 'Asia/Jerusalem': 'ILS',
  'Asia/Tokyo': 'JPY', 'Asia/Seoul': 'KRW', 'Asia/Shanghai': 'CNY', 'Asia/Hong_Kong': 'HKD', 'Asia/Taipei': 'TWD', 'Asia/Singapore': 'SGD', 'Asia/Kuala_Lumpur': 'MYR',
  'Asia/Jakarta': 'IDR', 'Asia/Manila': 'PHP', 'Asia/Bangkok': 'THB', 'Asia/Ho_Chi_Minh': 'VND', 'Asia/Saigon': 'VND',
  'Pacific/Auckland': 'NZD', 'America/Toronto': 'CAD', 'America/Vancouver': 'CAD', 'America/Edmonton': 'CAD', 'America/Winnipeg': 'CAD', 'America/Halifax': 'CAD',
  'America/Mexico_City': 'MXN', 'America/Sao_Paulo': 'BRL', 'America/Buenos_Aires': 'ARS', 'America/Argentina/Buenos_Aires': 'ARS', 'America/Santiago': 'CLP',
  'America/Bogota': 'COP', 'America/Lima': 'PEN', 'America/Jamaica': 'JMD',
};
const EURO = ['Paris', 'Berlin', 'Madrid', 'Rome', 'Amsterdam', 'Brussels', 'Vienna', 'Dublin', 'Lisbon', 'Athens', 'Helsinki', 'Luxembourg', 'Malta', 'Bratislava', 'Ljubljana', 'Zagreb', 'Tallinn', 'Riga', 'Vilnius', 'Sofia'];

/** A first guess, worked out on the visitor's device. They can change it at any time. */
export function guessCurrency(zone: string): string {
  if (ZONES[zone]) return ZONES[zone];
  if (zone.startsWith('Australia/')) return 'AUD';
  const [area, city] = zone.split('/');
  if ((area === 'Europe' && EURO.includes(city)) || zone === 'Asia/Nicosia') return 'EUR';
  return DEFAULT_CURRENCY;
}
