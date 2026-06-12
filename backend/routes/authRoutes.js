/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register User
 *     tags: [Authentication]
 *     responses:
 *       201:
 *         description: User Registered
 */

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login User
 *     tags: [Authentication]
 *     responses:
 *       200:
 *         description: Login Successful
 */
const express = require("express");
const { body } = require("express-validator");

const {
  register,
  login,
} = require("../controllers/authController");

const validate = require(
  "../middleware/validationMiddleware"
);

const router = express.Router();

router.post(
  "/register",
  [
    body("name")
      .notEmpty()
      .withMessage("Name is required"),

    body("email")
      .isEmail()
      .withMessage("Valid email required"),

    body("password")
      .isLength({ min: 6 })
      .withMessage(
        "Password must be at least 6 characters"
      ),
  ],
  validate,
  register
);

router.post(
  "/login",
  [
    body("email")
      .isEmail()
      .withMessage("Valid email required"),

    body("password")
      .notEmpty()
      .withMessage("Password required"),
  ],
  validate,
  login
);

module.exports = router;