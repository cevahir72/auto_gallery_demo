import type { ContactSubmissionInput } from "../models/contact.model.js";

export class ContactNotificationService {
  async sendContactNotification(_submission: ContactSubmissionInput) {
    // Placeholder for future nodemailer integration.
    return Promise.resolve();
  }
}