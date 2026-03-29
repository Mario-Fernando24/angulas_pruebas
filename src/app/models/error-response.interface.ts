export interface ErrorResponse {
  message: string;
  errors: Errors;
}

export interface Errors {
  email?: string[];
  password?: string[];
}