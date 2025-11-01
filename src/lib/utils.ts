import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { FormField } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ONE generic validation function for ALL fields - this is the key!
export const validateField = (
  field: FormField,
  value: string
): string | null => {
  if (field.required && !value) {
    return `${field.label} is required`;
  }

  if (value) {
    if (field.minLength && value.length < field.minLength) {
      return `${field.label} must be at least ${field.minLength} characters`;
    }

    if (field.maxLength && value.length > field.maxLength) {
      return `${field.label} must not exceed ${field.maxLength} characters`;
    }

    if (field.pattern && !field.pattern.test(value)) {
      return `${field.label} format is invalid`;
    }

    if (field.min !== undefined && Number(value) < field.min) {
      return `${field.label} must be at least ${field.min}`;
    }

    if (field.max !== undefined && Number(value) > field.max) {
      return `${field.label} must not exceed ${field.max}`;
    }
  }

  return null;
};
