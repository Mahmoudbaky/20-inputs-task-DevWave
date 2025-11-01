// Type definitions for better type safety
export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "number"
  | "date"
  | "url"
  | "textarea";

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  min?: number;
  max?: number;
}

export interface FormData {
  [key: string]: string;
}

export interface FormErrors {
  [key: string]: string | null;
}

export interface TouchedFields {
  [key: string]: boolean;
}
