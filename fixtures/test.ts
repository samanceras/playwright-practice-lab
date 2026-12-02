import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SecureAreaPage } from '../pages/SecureAreaPage';
import { CheckboxesPage } from '../pages/CheckboxesPage';
import { DropdownPage } from '../pages/DropdownPage';
import { DynamicLoadingPage } from '../pages/DynamicLoadingPage';
import { JavaScriptAlertsPage } from '../pages/JavaScriptAlertsPage';
import { BookingClient } from '../api/BookingClient';

type Fixtures = {
  loginPage: LoginPage;
  secureAreaPage: SecureAreaPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  dynamicLoadingPage: DynamicLoadingPage;
  alertsPage: JavaScriptAlertsPage;
  bookingClient: BookingClient;
};

/** Page objects and API clients are injected as fixtures instead of being created in every test. */
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  secureAreaPage: async ({ page }, use) => use(new SecureAreaPage(page)),
  checkboxesPage: async ({ page }, use) => use(new CheckboxesPage(page)),
  dropdownPage: async ({ page }, use) => use(new DropdownPage(page)),
  dynamicLoadingPage: async ({ page }, use) => use(new DynamicLoadingPage(page)),
  alertsPage: async ({ page }, use) => use(new JavaScriptAlertsPage(page)),
  bookingClient: async ({ request }, use) => use(new BookingClient(request)),
});

export { expect };
