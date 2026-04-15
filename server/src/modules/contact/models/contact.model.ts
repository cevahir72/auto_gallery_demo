export interface ContactSubmissionInput {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactSubmissionResponse {
  success: true;
  message: string;
}