/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get All Tasks
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: Success
 */

/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     summary: Create Task
 *     tags: [Tasks]
 *     responses:
 *       201:
 *         description: Task Created
 */

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   put:
 *     summary: Update Task
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: Task Updated
 */

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   delete:
 *     summary: Delete Task
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: Task Deleted
 */
const express = require("express");
const { body } = require("express-validator");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const validate = require(
  "../middleware/validationMiddleware"
);

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

router.post(
  "/",
  protect,
  [
    body("title")
      .notEmpty()
      .withMessage("Title required"),

    body("description")
      .notEmpty()
      .withMessage(
        "Description required"
      ),
  ],
  validate,
  createTask
);

router.get("/", protect, getTasks);

router.get("/:id", protect, getTaskById);

router.put(
  "/:id",
  protect,
  [
    body("title")
      .notEmpty()
      .withMessage("Title required"),

    body("description")
      .notEmpty()
      .withMessage(
        "Description required"
      ),
  ],
  validate,
  updateTask
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteTask
);

module.exports = router;