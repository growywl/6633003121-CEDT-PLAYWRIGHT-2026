import { expect, Locator, Page } from '@playwright/test';

export class AppointmentPage {
  readonly page: Page;

  readonly makeAppointmentButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  readonly facilitySelect: Locator;
  readonly hospitalReadmissionCheckbox: Locator;
  readonly medicaidRadio: Locator;
  readonly visitDateInput: Locator;
  readonly commentInput: Locator;
  readonly bookAppointmentButton: Locator;

  readonly confirmationHeading: Locator;
  readonly facilityValue: Locator;
  readonly readmissionValue: Locator;
  readonly programValue: Locator;
  readonly visitDateValue: Locator;
  readonly commentValue: Locator;

  readonly appointmentConfirmationMessage = 'Appointment Confirmation';
  readonly expectedFacility = 'Tokyo CURA Healthcare Center';
  readonly expectedReadmission = 'Yes';
  readonly expectedProgram = 'Medicaid';
  readonly expectedVisitDate = '30/03/2026';
  readonly expectedComment = 'Test appointment by Playwright POM';

  constructor(page: Page) {
    this.page = page;

    this.makeAppointmentButton = page.locator('#btn-make-appointment');
    this.usernameInput = page.locator('#txt-username');
    this.passwordInput = page.locator('#txt-password');
    this.loginButton = page.locator('#btn-login');

    this.facilitySelect = page.locator('#combo_facility');
    this.hospitalReadmissionCheckbox = page.locator('#chk_hospotal_readmission');
    this.medicaidRadio = page.locator('#radio_program_medicaid');
    this.visitDateInput = page.locator('#txt_visit_date');
    this.commentInput = page.locator('#txt_comment');
    this.bookAppointmentButton = page.locator('#btn-book-appointment');

    this.confirmationHeading = page.locator('#summary h2');
    this.facilityValue = page.locator('#facility');
    this.readmissionValue = page.locator('#hospital_readmission');
    this.programValue = page.locator('#program');
    this.visitDateValue = page.locator('#visit_date');
    this.commentValue = page.locator('#comment');
  }

  async gotoHomePage() {
    await this.page.goto('/');
  }

  async clickMakeAppointment() {
    await this.makeAppointmentButton.click();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await expect(this.page).toHaveURL(/#appointment/);
  }

  async fillAppointmentForm() {
    await this.facilitySelect.selectOption({ label: this.expectedFacility });
    await this.hospitalReadmissionCheckbox.check();
    await this.medicaidRadio.check();

    // ใช้วิธี set value ผ่าน JS แทนการ fill ตรง ๆ
    await this.visitDateInput.evaluate((el, value) => {
      (el as HTMLInputElement).value = value;
    }, this.expectedVisitDate);

    await this.commentInput.fill(this.expectedComment);
  }

  async submitAppointment() {
    await this.bookAppointmentButton.click();
  }

  async verifyAppointmentSuccess() {
    await expect(this.page).toHaveURL(/#summary/);
    await expect(this.confirmationHeading).toHaveText(this.appointmentConfirmationMessage);
    await expect(this.facilityValue).toHaveText(this.expectedFacility);
    await expect(this.readmissionValue).toHaveText(this.expectedReadmission);
    await expect(this.programValue).toHaveText(this.expectedProgram);
    await expect(this.visitDateValue).toHaveText(this.expectedVisitDate);
    await expect(this.commentValue).toHaveText(this.expectedComment);
  }
}