import { Router } from "express";

import { ContactController } from "../controllers/contact.controller.js";
import { ContactService } from "../services/contact.service.js";

const contactRouter = Router();
const contactService = new ContactService();
const contactController = new ContactController(contactService);

contactRouter.post("/contact", contactController.submit.bind(contactController));

export { contactRouter };