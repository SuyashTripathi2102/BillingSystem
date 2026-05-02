import express from 'express';
import { addUsage, billingSummary, currentUsage } from '../controllers/usageController.js';

const router = express.Router();

/**
 * @openapi
 * /usage:
 *   post:
 *     summary: Record a usage entry
 *     tags: [Usage]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AddUsageRequest'
 *     responses:
 *       201:
 *         description: Usage recorded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 affectedRows:
 *                   type: integer
 *                   example: 1
 *                 insertId:
 *                   type: integer
 *                   example: 42
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/usage', addUsage);

/**
 * @openapi
 * /users/{id}/current-usage:
 *   get:
 *     summary: Get current month usage for a user
 *     tags: [Usage]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Usage data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CurrentUsageResponse'
 *       400:
 *         description: Invalid or missing user ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: No usage data found for this user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/users/:id/current-usage', currentUsage);

/**
 * @openapi
 * /users/{id}/billing-summary:
 *   get:
 *     summary: Get billing summary for a user
 *     tags: [Billing]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Billing summary retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BillingSummaryResponse'
 *       400:
 *         description: Invalid user ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: No billing summary found for this user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/users/:id/billing-summary', billingSummary);

export default router;
