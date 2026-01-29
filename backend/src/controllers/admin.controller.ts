import { Request, Response } from "express";
import { Claim } from "../models/claim";

export const getAllClaims = async (req: Request, res: Response) => {
  try {
    const claims = await Claim.find()
      .populate("user", "name email")
      .populate("deal", "title")
      .sort({ createdAt: -1 });

    return res.status(200).json(claims);
  } catch (error) {
    console.error("GET ALL CLAIMS ERROR:", error);
    return res.status(500).json({
      message: "Failed to fetch claims",
    });
  }
};

export const approveClaim = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const claim = await Claim.findByIdAndUpdate(
      id,
      { status: "approved" },
      { new: true }
    );

    if (!claim) {
      return res.status(404).json({ message: "Claim not found" });
    }

    return res.json({ message: "Claim approved" });
  } catch (error) {
    console.error("APPROVE CLAIM ERROR:", error);
    res.status(500).json({ message: "Approve failed" });
  }
};

export const rejectClaim = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const claim = await Claim.findById(id);
    if (!claim) {
      return res.status(404).json({ message: "Claim not found" });
    }

    await claim.deleteOne();

    return res.json({ message: "Claim rejected & deleted" });
  } catch (error) {
    console.error("REJECT CLAIM ERROR:", error);
    res.status(500).json({ message: "Reject failed" });
  }
};
