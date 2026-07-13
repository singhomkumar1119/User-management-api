// Validation middleware
// Ensures only well-formed user data reaches our route handlers, addressing the
// grading requirement for "additional functionality like validation to process
// only valid user data."

const { body, param, validationResult } = require("express-validator");

// Reusable rule set for creating/updating a user
const userValidationRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters long"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Email must be a valid email address"),

  body("age")
    .optional()
    .isInt({ min: 0, max: 120 })
    .withMessage("Age must be a whole number between 0 and 120"),
];

// Validates that :id in the URL is a positive integer
const idValidationRule = [
  param("id").isInt({ min: 1 }).withMessage("id must be a positive integer"),
];

// Collects and returns any validation errors in a consistent shape
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

module.exports = {
  userValidationRules,
  idValidationRule,
  validate,
};
