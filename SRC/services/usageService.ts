import type { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db.js";

type CurrentUsageRow = {
    totalUsage: number | null;
    monthlyQuota: number;
    planName: string;
};

type BillingSummaryRow = CurrentUsageRow & {
    extraChargePerUnit: number;
};

export const createUsage = async (
    userId: number,
    action: string,
    usedUnits: number
) => {
    const query = "INSERT INTO usage_records (userId, action, usedUnits) VALUES (?, ?, ?)";

    const [result] = await pool.execute<ResultSetHeader>(query, [userId, action, usedUnits]);

    return result;
};

export const getCurrentUsage = async (userId: number): Promise<CurrentUsageRow | undefined> => {
    const query = `SELECT SUM(ur.usedUnits) AS totalUsage , p.monthlyQuota, p.name as planName 
                FROM usage_records ur JOIN subscription s ON ur.userId = s.userId 
                JOIN plans p ON s.planId = p.id WHERE ur.userId = ? 
                AND s.isActive = true AND MONTH(ur.createdAt) = MONTH(CURRENT_DATE())
                 AND YEAR(ur.createdAt) = YEAR(CURRENT_DATE()) GROUP BY p.monthlyQuota, p.name`;
    const [rows] = await pool.execute<RowDataPacket[] & CurrentUsageRow[]>(query, [userId]);
    return rows[0];
};

export const getBillingSummary = async (userId: number): Promise<BillingSummaryRow | undefined> => {
    const query = `SELECT SUM(ur.usedUnits) AS totalUsage, p.monthlyQuota, p.extraChargePerUnit, p.name as planName
                FROM usage_records ur JOIN subscription s ON ur.userId = s.userId 
                JOIN plans p ON s.planId = p.id WHERE ur.userId = ? 
                AND s.isActive = true AND MONTH(ur.createdAt) = MONTH(CURRENT_DATE())
                 AND YEAR(ur.createdAt) = YEAR(CURRENT_DATE()) GROUP BY p.monthlyQuota, p.extraChargePerUnit, p.name`;
    const [rows] = await pool.execute<RowDataPacket[] & BillingSummaryRow[]>(query, [userId]);
    return rows[0];
};