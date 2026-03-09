import { test } from '@playwright/test';
import { AppointmentPage } from '../pages/appointment.page';
import user from '../fixtures/user.json';

test('make appointment success using POM', async ({ page }) => {
  const appointmentPage = new AppointmentPage(page);

  await appointmentPage.gotoHomePage();
  await appointmentPage.clickMakeAppointment();
  await appointmentPage.login(user.username, user.password);
  await appointmentPage.fillAppointmentForm();
  await appointmentPage.submitAppointment();
  await appointmentPage.verifyAppointmentSuccess();
});