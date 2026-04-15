import { Customer } from "../../customers/models/customer.model.js";
import { HttpError } from "../../../shared/types/http-error.js";
import { parseRequiredString } from "../../../shared/utils/parse-input.js";
import type {
  ContactSubmissionInput,
  ContactSubmissionResponse,
} from "../models/contact.model.js";
import { ContactNotificationService } from "./contact-notification.service.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+()\d\s-]{7,20}$/;

export class ContactService {
  constructor(
    private readonly contactNotificationService = new ContactNotificationService(),
  ) {}

  async submitContactForm(body: Record<string, unknown>): Promise<ContactSubmissionResponse> {
    const payload = this.parsePayload(body);

    await Customer.create(payload);
    await this.contactNotificationService.sendContactNotification(payload);

    return {
      success: true,
      message: "Contact form submitted successfully.",
    };
  }

  private parsePayload(body: Record<string, unknown>): ContactSubmissionInput {
    const name = parseRequiredString(body.name, "name");
    const email = parseRequiredString(body.email, "email").toLowerCase();
    const phone = parseRequiredString(body.phone, "phone");
    const message = parseRequiredString(body.message, "message");

    if (!EMAIL_PATTERN.test(email)) {
      throw new HttpError(400, "Email must be valid.");
    }

    if (!PHONE_PATTERN.test(phone)) {
      throw new HttpError(400, "Phone number must be valid.");
    }

    if (message.length < 10) {
      throw new HttpError(400, "Message must be at least 10 characters long.");
    }

    return {
      name,
      email,
      phone,
      message,
    };
  }
}