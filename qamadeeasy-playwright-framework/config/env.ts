import dotenv from 'dotenv';
import path from 'path';

// #region load
dotenv.config({ path: path.resolve('.env'), quiet: true }); // your own overrides (paths are from the project folder)

export const envName = process.env.TEST_ENV ?? 'local'; // local, qa, staging… (from the terminal or .env)

dotenv.config({ path: path.resolve(`env/${envName}.env`), quiet: true }); // the environment's file
// #endregion

// #region required
function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing setting ${name} for the "${envName}" environment. Add it to env/${envName}.env, .env or the CI secrets.`,
    );
  }
  return value;
}
// #endregion

// #region config
export const config = {
  envName,
  baseURL: required('BASE_URL'),
  admin: {
    email: required('ADMIN_EMAIL'),
    password: required('ADMIN_PASSWORD'),
  },
  customerPassword: required('CUSTOMER_PASSWORD'),
} as const;
// #endregion
