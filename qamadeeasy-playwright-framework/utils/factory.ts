import { faker } from '@faker-js/faker';

// #region factory
export interface NewCustomer {
  name: string;
  email: string;
  password: string;
}

/** A brand-new, valid customer every time it's called. */
export function newCustomer(overrides: Partial<NewCustomer> = {}): NewCustomer {
  const first = faker.person.firstName();
  const last = faker.person.lastName();
  return {
    name: `${first} ${last}`,
    email: faker.internet.email({ firstName: first, lastName: last, provider: 'test.qamadeeasy.shop' }).toLowerCase(),
    password: `Qa${faker.string.alphanumeric(6)}9`, // meets the shop's password rule
    ...overrides,
  };
}
// #endregion
