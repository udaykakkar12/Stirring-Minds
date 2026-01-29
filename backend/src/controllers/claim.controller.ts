import { Request, Response } from "express";
import { Claim } from "../models/claim";
import { Deal } from "../models/Deal";

export const createClaim = async (req: Request, res: Response) => {
  try {
    const dealId = req.body.dealId;
    const currentUserId = (req as any).user.id;

    if (!dealId) {
      return res.status(400).json({
        message: "Deal ID is required",
      });
    }

  
    const deal = await Deal.findById(dealId);
    if (!deal) {
      return res.status(404).json({
        message: "Deal not found",
      });
    }

    if (deal.isLocked) {
      return res.status(400).json({
        message: "Deal already locked",
      });
    }

  
    const existingClaim = await Claim.findOne({
      user: currentUserId,
      deal: dealId,
    });

    if (existingClaim) {
      return res.status(400).json({
        message: "You have already claimed this deal",
      });
    }

    const newClaim = await Claim.create({
      user: currentUserId,
      deal: dealId,
    });

    deal.isLocked = true;
    await deal.save();

    return res.status(201).json({
      success: true,
      message: "Deal claimed successfully",
      data: newClaim,
    });
  } catch (err) {
    console.error("CREATE CLAIM ERROR:", err);
    return res.status(500).json({
      message: "Unable to process claim request",
    });
  }
};


export const fetchUserClaims = async (req: Request, res: Response) => {
  try {
    const currentUserId = (req as any).user.id;

    const claims = await Claim.find({ user: currentUserId })
      .populate("deal", "title isLocked")
      .sort({ createdAt: -1 });

    res.json(claims);
  } catch (err) {
    console.error("FETCH CLAIMS ERROR:", err);
    res.status(500).json({
      message: "Could not fetch claims",
    });
  }
};
