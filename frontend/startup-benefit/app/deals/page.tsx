"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

type Deal = {
  _id: string;
  title: string;
  isLocked: boolean;
};

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/deals")
      .then((res) => res.json())
      .then((data) => setDeals(data))
      .catch((err) => console.error("Fetch deals error:", err));
  }, []);

  return (
    <div style={{ minHeight: "100vh", padding: "40px", background: "#f9fafb" }}>
      <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>
        Available Deals
      </h2>

      <div style={{ display: "grid", gap: "16px", maxWidth: "800px" }}>
        {deals.map((deal) => (
          <motion.div
            key={deal._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: deal.isLocked ? 0.6 : 1,
            }}
          >
            <div>
              <h4 style={{ margin: 0 }}>{deal.title}</h4>

              {deal.isLocked && (
                <p
                  style={{
                    color: "#16a34a",
                    fontSize: "14px",
                    marginTop: "6px",
                  }}
                >
                  Claimed
                </p>
              )}
            </div>

            <Link href={`/deals/${deal._id}`}>
              <button
                style={{
                  padding: "8px 16px",
                  borderRadius: "6px",
                  border: "none",
                  background: "#111827",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                View
              </button>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
