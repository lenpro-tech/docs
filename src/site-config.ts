// Operator-provided values. scripts/check-live.mjs blocks deploy while any placeholder remains.
export const FORMS = {
  schools: 'https://forms.yandex.ru/u/REPLACE_ME_SCHOOLS/?iframe=1',
  waitlist: 'https://forms.yandex.ru/u/REPLACE_ME_WAITLIST/?iframe=1',
} as const;

export const PD_OPERATOR = {
  name: 'REPLACE_ME_OPERATOR_NAME',
  inn: 'REPLACE_ME_INN',
  address: 'REPLACE_ME_POSTAL_ADDRESS',
  email: 'REPLACE_ME_EMAIL',
  revision: '2026-10-19',
} as const;

// The public landing can ship before the operator configures data collection.
export const LANDING_ONLY = import.meta.env.LOGIGRA_LANDING_ONLY === '1';
