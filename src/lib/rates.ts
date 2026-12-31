/**
 * Every figure set by law or by a government office lives here.
 * When you confirm or change one, update `checked` for that group. The date is shown on the tool page.
 */
export interface RateInfo {
  checked: string;
  note: string;
  sources: { label: string; url: string }[];
}

export const TAX = {
  /** Nigeria Tax Act 2025, Fourth Schedule, in force from 1 January 2026. [size of band in naira a year, rate %] */
  bands: [
    [800_000, 0],
    [2_200_000, 15],
    [9_000_000, 18],
    [13_000_000, 21],
    [25_000_000, 23],
    [Infinity, 25],
  ] as [number, number][],
  rentReliefRate: 20,
  rentReliefCap: 500_000,
  /** National minimum wage. At or below this, employment income is exempt. A review is due in 2027. */
  minimumWageMonth: 70_000,
  pensionRate: 8,
  nhfRate: 2.5,
};

export const TAX_INFO: RateInfo = {
  checked: '2026-12-31',
  note: 'Bands, rent relief and the ₦70,000 minimum wage were checked against published summaries of the Nigeria Tax Act 2025. The minimum wage is due for review in 2027.',
  sources: [
    { label: 'PwC: Nigeria individual tax summary', url: 'https://taxsummaries.pwc.com/nigeria/individual' },
    { label: 'Legal 500: personal income tax under the Act', url: 'https://www.legal500.com/intelligence/nigeria/tax/understanding-personal-income-tax-under-the-nigerian-tax-act-2025' },
  ],
};

/** Starting values only: visitors can edit every one of these on the page. */
export const CUSTOMS = { surcharge: 7, fobLevy: 1, ecowas: 0.5, vat: 7.5 };

export const CUSTOMS_INFO: RateInfo = {
  checked: '2026-12-31',
  note: 'The 4% FOB levy was suspended in September 2025, and we found no official notice bringing it back, so this tool starts with the older 1% inspection charge. Reports differ, so ask your clearing agent which one applies.',
  sources: [
    { label: 'Ministry of Information: Customs on the 4% FOB directive', url: 'https://fmino.gov.ng/nigeria-customs-service-acknowledges-federal-ministry-of-finance-directive-on-4-fob-implementation/' },
    { label: 'Nairametrics: 4% FOB levy suspended', url: 'https://nairametrics.com/2025/09/16/fg-suspends-4-fob-levy-on-imported-goods/' },
  ],
};
