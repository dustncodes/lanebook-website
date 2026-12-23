import release from './release.json';

export type Language = 'en' | 'de';
export type Page = '' | 'support' | 'privacy' | 'terms' | 'imprint';

type Operator = {
  name: string;
  address: string[];
  supportEmail: string;
  privacyEmail: string;
  phone?: string;
  disclosures?: Record<Language, string[]>;
};

type Release = {
  operator: Operator | null;
  effectiveDate: string | null;
  privacyApproved: boolean;
  appStoreUrl: string | null;
};

export const publication = release as Release;
export const publishable = Boolean(
  publication.operator && publication.effectiveDate && publication.privacyApproved,
);

export const labels = {
  en: {
    '': 'Overview',
    support: 'Support',
    privacy: 'Privacy',
    terms: 'Terms',
    imprint: 'Legal notice',
  },
  de: {
    '': 'Übersicht',
    support: 'Support',
    privacy: 'Datenschutz',
    terms: 'Bedingungen',
    imprint: 'Impressum',
  },
};

export function asset(path: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}

export function link(language: Language, page: Page = '') {
  return asset([language === 'de' ? 'de' : '', page].filter(Boolean).map(part => part + '/').join(''));
}
