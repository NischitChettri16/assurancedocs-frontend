import { z } from "zod";

import { UserSchema } from "./user.schema";

/**
 * Login Request
 */
export const LoginSchema =
  z.object({
    email: z
      .string()
      .min(
        5,
        "Please enter a valid email."
      ),

    password: z
      .string()
      .min(
        8,
        "Password must be at least 8 characters"
      ),
  });

/**
 * Company Signup Request
 */
export const CompanySignupSchema =
  z.object({
    company_name: z
      .string()
      .min(
        2,
        "Company name is required"
      ),

    company_email:
      z
        .string()
        .min(
          5,
          "Please enter a valid email."
        ),

    first_name: z
      .string()
      .min(
        2,
        "First name is required"
      ),

    last_name: z
      .string()
      .min(
        2,
        "Last name is required"
      ),

    email:
      z
        .string()
        .min(
          5,
          "Please enter a valid email."
        ),

    password: z
      .string()
      .min(
        8,
        "Password must be at least 8 characters"
      ),
  });

/**
 * Send OTP Request
 */
export const SendOTPSchema =
  z.object({
    email:
      z
        .string()
        .min(
          5,
          "Please enter a valid email."
        ),
  });

/**
 * Verify OTP Request
 */
export const VerifyOTPSchema =
  z.object({
    email:
      z
        .string()
        .min(
          5,
          "Please enter a valid email."
        ),

    otp: z
      .string()
      .length(
        6,
        "OTP must be 6 digits"
      ),
  });

/**
 * Login Response
 */
export const LoginResponseSchema =
  z.object({
    access: z.string(),

    refresh: z.string(),

    user: UserSchema,
  });

/**
 * Types
 */
export type LoginFormData =
  z.infer<
    typeof LoginSchema
  >;

export type CompanySignupFormData =
  z.infer<
    typeof CompanySignupSchema
  >;

export type SendOTPFormData =
  z.infer<
    typeof SendOTPSchema
  >;

export type VerifyOTPFormData =
  z.infer<
    typeof VerifyOTPSchema
  >;

export type LoginResponse =
  z.infer<
    typeof LoginResponseSchema
  >;