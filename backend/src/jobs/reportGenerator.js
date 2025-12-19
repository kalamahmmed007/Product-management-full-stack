import Order from "../models/Order.js";
import { generateReportPDF } from "../services/reportService.js";

export const generateDailyReport = async () => {
    try {
        const orders = await Order.find({ createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) } });
        await generateReportPDF(orders, "daily-report.pdf");
        console.log("Daily report generated");
    } catch (err) {
        console.error("Report generation failed", err);
    }
};
