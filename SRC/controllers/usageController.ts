import type { Request,Response } from "express"; 
import { createUsage, getCurrentUsage, getBillingSummary } from "../services/usageService.js";  

export const addUsage = async (
    req : Request,
    res : Response
) => {
    try {
        const { userId, action, usedUnits } = req.body;
        const result = await createUsage(userId, action, usedUnits);
        res.status(201).json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const currentUsage = async (
    req : Request<{ id: string }>,
    res : Response
) => {
    try {
        const userIdParam = req.params.id;
        if (!userIdParam) {
            return res.status(400).json({ error: 'Missing user id parameter' });
        }

        const userId = parseInt(userIdParam, 10);
        if (Number.isNaN(userId)) {
            return res.status(400).json({ error: 'Invalid user id parameter' });
        }

        const usageData = await getCurrentUsage(userId);        if (!usageData) {
            return res.status(404).json({ error: 'No usage data found for this user' });
        }
        const remainingUnits = usageData.monthlyQuota - (usageData.totalUsage ?? 0);
        res.status(200).json({ success: true, totalUsage: usageData.totalUsage, remainingUnits , activePlan: usageData.planName });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export const billingSummary = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const userId = Number(req.params.id);
        if (Number.isNaN(userId)) {
            return res.status(400).json({ error: 'Invalid user id parameter' });
        }
        const billingSummary = await getBillingSummary(userId);
        if (!billingSummary) {
            return res.status(404).json({ error: 'No billing summary found for this user' });
        }

        const totalUsage = billingSummary.totalUsage ?? 0;
        const quota = billingSummary.monthlyQuota;
        let extraUnits =0;
        let extraCharges = 0;
        if (totalUsage > quota) {
            extraUnits = totalUsage - quota;
            extraCharges = extraUnits * billingSummary.extraChargePerUnit;
        }
        res.status(200).json({ success: true, totalUsage,
             monthlyQuota: billingSummary.monthlyQuota,
              quota,extraUnits, extraCharges, activePlan: billingSummary.planName });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}