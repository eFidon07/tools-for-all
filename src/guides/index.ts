import type { Content } from '@/tools/types';
import { guide as contracts } from './freelance-contracts';
import { guide as cv } from './cv-no-experience';
import { guide as gpa } from './raise-your-gpa';
import { guide as invoices } from './invoices-that-get-paid';
import { guide as loans } from './flat-rate-loans';
import { guide as margins } from './margin-and-markup';
import { guide as offers } from './compare-job-offers';
import { guide as pricing } from './price-freelance-work';
import { guide as saving } from './freelance-tax';
import { guide as taxBands } from './tax-bands';
import type { Guide } from './parts';

/** Order here is the order on the site. */
export const guides: Guide[] = [pricing, taxBands, loans, invoices, saving, contracts, margins, offers, gpa, cv];

export const findGuide = (slug: string) => guides.find((g) => g.slug === slug);
export const guidesFor = (id: Content['id']) => guides.filter((g) => g.tools.includes(id));
