import type { Request, Response } from "express";

import { ContactService } from "../services/contact.service.js";

export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  async submit(request: Request, response: Response) {
    const result = await this.contactService.submitContactForm(
      request.body as Record<string, unknown>,
    );

    response.status(201).json(result);
  }
}