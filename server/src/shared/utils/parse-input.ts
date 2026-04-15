import { HttpError } from "../types/http-error.js";

export const parseBoolean = (value: unknown, fallback?: boolean) => {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "string") {
    const normalizedValue = value.trim().toLowerCase();

    if (["true", "1", "yes", "on"].includes(normalizedValue)) {
      return true;
    }

    if (["false", "0", "no", "off"].includes(normalizedValue)) {
      return false;
    }
  }

  if (fallback !== undefined) {
    return fallback;
  }

  throw new HttpError(400, "Invalid boolean value.");
};

export const parseInteger = (value: unknown, fieldName: string) => {
  const normalizedValue = typeof value === "number" ? value : Number.parseInt(String(value), 10);

  if (!Number.isInteger(normalizedValue) || normalizedValue <= 0) {
    throw new HttpError(400, `${fieldName} must be a positive integer.`);
  }

  return normalizedValue;
};

export const parseDecimal = (value: unknown, fieldName: string) => {
  const normalizedValue = typeof value === "number" ? value.toString() : String(value).trim();

  if (!normalizedValue || Number.isNaN(Number(normalizedValue))) {
    throw new HttpError(400, `${fieldName} must be a valid number.`);
  }

  return normalizedValue;
};

export const parseOptionalInteger = (value: unknown) => {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  return parseInteger(value, "Value");
};

export const parseOptionalDecimal = (value: unknown) => {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  return parseDecimal(value, "Value");
};

export const parseOptionalString = (value: unknown) => {
  if (value === undefined || value === null) {
    return null;
  }

  const normalizedValue = String(value).trim();

  return normalizedValue.length > 0 ? normalizedValue : null;
};

export const parseRequiredString = (value: unknown, fieldName: string) => {
  const normalizedValue = String(value ?? "").trim();

  if (!normalizedValue) {
    throw new HttpError(400, `${fieldName} is required.`);
  }

  return normalizedValue;
};

export const parseJsonField = <T>(value: unknown): T => {
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T;
    } catch {
      throw new HttpError(400, "Invalid JSON payload.");
    }
  }

  return value as T;
};