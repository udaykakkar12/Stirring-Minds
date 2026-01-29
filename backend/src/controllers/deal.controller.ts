import { Request, Response } from "express";
import { Deal } from "../models/Deal";

export const getAllDeals = async (_req: Request, res: Response) => {
  try {
    const deals = await Deal.find();
    res.json(deals);
  } catch {
    res.status(500).json({ message: "Failed to fetch deals" });
  }
};


export const getDealById = async (req: Request, res: Response) => {
  try {
    const deal = await Deal.findById(req.params.id);

    if (!deal) {
      return res.status(404).json({ message: "Deal not found" });
    }

    res.json(deal);
  } catch {
    res.status(400).json({ message: "Invalid deal id" });
  }
};
