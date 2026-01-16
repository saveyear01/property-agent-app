// src/validators/agent.validator.ts
import { body } from "express-validator";

export const createAgentValidator = [
  body("firstName")
    .notEmpty().withMessage("firstName is required")
    .isString().withMessage("firstName must be a string"),
  body("lastName")
    .notEmpty().withMessage("lastName is required")
    .isString().withMessage("lastName must be a string"),
  body("email")
    .notEmpty().withMessage("email is required")
    .isEmail().withMessage("email must be a valid email"),
  body("mobileNumber")
    .optional()
    .isString().withMessage("mobileNumber must be a string if provided")
];
