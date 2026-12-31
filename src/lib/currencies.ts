/**
 * [code, name, scale]. Scale turns sample figures into believable ones: a salary of 40,000 suits dollars,
 * while 4,000,000 suits yen. It is not an exchange rate and never touches figures a visitor typed.
 */
const LIST: [code: string, name: string, scale: number][] = [
  ['USD', 'US dollar', 1], ['EUR', 'Euro', 1], ['GBP', 'British pound', 1], ['AFN', 'Afghan afghani', 50], ['ALL', 'Albanian lek', 100], ['DZD', 'Algerian dinar', 100],
  ['AOA', 'Angolan kwanza', 1000], ['ARS', 'Argentine peso', 1000], ['AMD', 'Armenian dram', 500], ['AUD', 'Australian dollar', 1], ['AZN', 'Azerbaijani manat', 2],
  ['BSD', 'Bahamian dollar', 1], ['BHD', 'Bahraini dinar', 0.5], ['BDT', 'Bangladeshi taka', 100], ['BBD', 'Barbadian dollar', 2], ['BYN', 'Belarusian ruble', 5],
  ['BZD', 'Belize dollar', 2], ['BOB', 'Bolivian boliviano', 5], ['BAM', 'Bosnian convertible mark', 2], ['BWP', 'Botswana pula', 10], ['BRL', 'Brazilian real', 5],
  ['BND', 'Brunei dollar', 1], ['KHR', 'Cambodian riel', 5000], ['CAD', 'Canadian dollar', 1], ['XAF', 'Central African CFA franc', 500], ['CLP', 'Chilean peso', 1000],
  ['CNY', 'Chinese yuan', 5], ['COP', 'Colombian peso', 5000], ['CDF', 'Congolese franc', 2000], ['CRC', 'Costa Rican colon', 500], ['CZK', 'Czech koruna', 20],
  ['DKK', 'Danish krone', 5], ['DOP', 'Dominican peso', 50], ['EGP', 'Egyptian pound', 50], ['ETB', 'Ethiopian birr', 100], ['FJD', 'Fijian dollar', 2],
  ['GMD', 'Gambian dalasi', 50], ['GEL', 'Georgian lari', 5], ['GHS', 'Ghanaian cedi', 10], ['GTQ', 'Guatemalan quetzal', 10], ['GYD', 'Guyanese dollar', 200],
  ['HNL', 'Honduran lempira', 20], ['HKD', 'Hong Kong dollar', 10], ['HUF', 'Hungarian forint', 500], ['ISK', 'Icelandic krona', 100], ['INR', 'Indian rupee', 50],
  ['IDR', 'Indonesian rupiah', 10000], ['IQD', 'Iraqi dinar', 1000], ['ILS', 'Israeli shekel', 5], ['JMD', 'Jamaican dollar', 100], ['JPY', 'Japanese yen', 100],
  ['JOD', 'Jordanian dinar', 1], ['KZT', 'Kazakhstani tenge', 500], ['KES', 'Kenyan shilling', 100], ['KWD', 'Kuwaiti dinar', 0.5], ['LAK', 'Lao kip', 20000],
  ['LRD', 'Liberian dollar', 200], ['LYD', 'Libyan dinar', 5], ['MOP', 'Macanese pataca', 10], ['MKD', 'Macedonian denar', 50], ['MGA', 'Malagasy ariary', 5000],
  ['MWK', 'Malawian kwacha', 2000], ['MYR', 'Malaysian ringgit', 5], ['MVR', 'Maldivian rufiyaa', 20], ['MUR', 'Mauritian rupee', 50], ['MXN', 'Mexican peso', 20],
  ['MDL', 'Moldovan leu', 20], ['MNT', 'Mongolian tugrik', 5000], ['MAD', 'Moroccan dirham', 10], ['MZN', 'Mozambican metical', 50], ['MMK', 'Myanmar kyat', 2000],
  ['NAD', 'Namibian dollar', 20], ['NPR', 'Nepalese rupee', 100], ['TWD', 'New Taiwan dollar', 50], ['NZD', 'New Zealand dollar', 1], ['NIO', 'Nicaraguan cordoba', 50],
  ['NGN', 'Nigerian naira', 1000], ['NOK', 'Norwegian krone', 10], ['OMR', 'Omani rial', 0.5], ['PKR', 'Pakistani rupee', 200], ['PAB', 'Panamanian balboa', 1],
  ['PGK', 'Papua New Guinean kina', 5], ['PYG', 'Paraguayan guarani', 5000], ['PEN', 'Peruvian sol', 5], ['PHP', 'Philippine peso', 50], ['PLN', 'Polish zloty', 5],
  ['QAR', 'Qatari riyal', 5], ['RON', 'Romanian leu', 5], ['RUB', 'Russian ruble', 100], ['RWF', 'Rwandan franc', 1000], ['SAR', 'Saudi riyal', 5],
  ['RSD', 'Serbian dinar', 100], ['SLE', 'Sierra Leonean leone', 20], ['SGD', 'Singapore dollar', 1], ['ZAR', 'South African rand', 20],
  ['KRW', 'South Korean won', 1000], ['LKR', 'Sri Lankan rupee', 200], ['SEK', 'Swedish krona', 10], ['CHF', 'Swiss franc', 1], ['TZS', 'Tanzanian shilling', 2000],
  ['THB', 'Thai baht', 50], ['TTD', 'Trinidad and Tobago dollar', 5], ['TND', 'Tunisian dinar', 2], ['TRY', 'Turkish lira', 50], ['AED', 'UAE dirham', 5],
  ['UGX', 'Ugandan shilling', 5000], ['UAH', 'Ukrainian hryvnia', 50], ['UYU', 'Uruguayan peso', 50], ['UZS', 'Uzbekistani som', 10000],
  ['VND', 'Vietnamese dong', 20000], ['XOF', 'West African CFA franc', 500], ['ZMW', 'Zambian kwacha', 20],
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
  'Africa/Algiers': 'DZD', 'Africa/Luanda': 'AOA', 'Africa/Maputo': 'MZN', 'Africa/Windhoek': 'NAD', 'Africa/Blantyre': 'MWK', 'Africa/Banjul': 'GMD',
  'Africa/Freetown': 'SLE', 'Africa/Monrovia': 'LRD', 'Africa/Tripoli': 'LYD', 'Africa/Kinshasa': 'CDF', 'Africa/Lubumbashi': 'CDF', 'Africa/Bamako': 'XOF',
  'Africa/Ouagadougou': 'XOF', 'Africa/Niamey': 'XOF', 'Africa/Lome': 'XOF', 'Africa/Porto-Novo': 'XOF', 'Africa/Bissau': 'XOF', 'Africa/Libreville': 'XAF',
  'Africa/Brazzaville': 'XAF', 'Africa/Ndjamena': 'XAF', 'Africa/Bangui': 'XAF', 'Africa/Malabo': 'XAF', 'Indian/Mauritius': 'MUR', 'Indian/Antananarivo': 'MGA',
  'Indian/Maldives': 'MVR', 'Europe/Belgrade': 'RSD', 'Europe/Sarajevo': 'BAM', 'Europe/Skopje': 'MKD', 'Europe/Tirane': 'ALL', 'Europe/Chisinau': 'MDL',
  'Europe/Minsk': 'BYN', 'Europe/Moscow': 'RUB', 'Europe/Samara': 'RUB', 'Asia/Yekaterinburg': 'RUB', 'Asia/Novosibirsk': 'RUB', 'Asia/Krasnoyarsk': 'RUB',
  'Asia/Vladivostok': 'RUB', 'Atlantic/Reykjavik': 'ISK', 'Europe/Jersey': 'GBP', 'Europe/Guernsey': 'GBP', 'Europe/Isle_of_Man': 'GBP', 'Europe/Vaduz': 'CHF',
  'Asia/Tbilisi': 'GEL', 'Asia/Yerevan': 'AMD', 'Asia/Baku': 'AZN', 'Asia/Almaty': 'KZT', 'Asia/Tashkent': 'UZS', 'Asia/Samarkand': 'UZS', 'Asia/Ulaanbaatar': 'MNT',
  'Asia/Baghdad': 'IQD', 'Asia/Kabul': 'AFN', 'Asia/Yangon': 'MMK', 'Asia/Rangoon': 'MMK', 'Asia/Phnom_Penh': 'KHR', 'Asia/Vientiane': 'LAK', 'Asia/Brunei': 'BND',
  'Asia/Macau': 'MOP', 'Asia/Urumqi': 'CNY', 'Asia/Makassar': 'IDR', 'Asia/Jayapura': 'IDR', 'Asia/Pontianak': 'IDR', 'Asia/Kuching': 'MYR', 'Pacific/Fiji': 'FJD',
  'Pacific/Port_Moresby': 'PGK', 'America/St_Johns': 'CAD', 'America/Regina': 'CAD', 'America/Moncton': 'CAD', 'America/Monterrey': 'MXN', 'America/Tijuana': 'MXN',
  'America/Cancun': 'MXN', 'America/Merida': 'MXN', 'America/Chihuahua': 'MXN', 'America/Hermosillo': 'MXN', 'America/Fortaleza': 'BRL', 'America/Recife': 'BRL',
  'America/Bahia': 'BRL', 'America/Belem': 'BRL', 'America/Manaus': 'BRL', 'America/Cuiaba': 'BRL', 'America/Cordoba': 'ARS', 'America/Montevideo': 'UYU',
  'America/Asuncion': 'PYG', 'America/La_Paz': 'BOB', 'America/Guyana': 'GYD', 'America/Guatemala': 'GTQ', 'America/Costa_Rica': 'CRC', 'America/Tegucigalpa': 'HNL',
  'America/Managua': 'NIO', 'America/Panama': 'PAB', 'America/Belize': 'BZD', 'America/Santo_Domingo': 'DOP', 'America/Port_of_Spain': 'TTD', 'America/Barbados': 'BBD',
  'America/Nassau': 'BSD',
  'America/Bogota': 'COP', 'America/Lima': 'PEN', 'America/Jamaica': 'JMD',
};
const EURO = ['Paris', 'Berlin', 'Madrid', 'Rome', 'Amsterdam', 'Brussels', 'Vienna', 'Dublin', 'Lisbon', 'Athens', 'Helsinki', 'Luxembourg', 'Malta', 'Bratislava', 'Ljubljana', 'Zagreb', 'Tallinn', 'Riga', 'Vilnius', 'Sofia', 'Monaco', 'San_Marino', 'Vatican', 'Andorra', 'Podgorica', 'Busingen'];

/** A first guess, worked out on the visitor's device. They can change it at any time. */
export function guessCurrency(zone: string): string {
  if (ZONES[zone]) return ZONES[zone];
  if (zone.startsWith('Australia/')) return 'AUD';
  if (zone.startsWith('America/Argentina/')) return 'ARS';
  const [area, city] = zone.split('/');
  if ((area === 'Europe' && EURO.includes(city)) || ['Asia/Nicosia', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Africa/Ceuta'].includes(zone)) return 'EUR';
  return DEFAULT_CURRENCY;
}
