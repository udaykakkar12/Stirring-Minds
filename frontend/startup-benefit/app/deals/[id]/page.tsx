"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Deal = {
  _id: string;
  title: string;
  isLocked: boolean;
};

export default function DealDetailsPage() {
  const { id } = useParams();
  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/api/deals/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setDeal(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const claimDeal = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      return;
    }

    setClaiming(true);

    try {
      const res = await fetch("http://localhost:5000/api/claims", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ dealId: id }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Claim failed");
      } else {
        setMessage("Claim submitted. Waiting for admin approval.");
        setDeal((prev) => prev && { ...prev, isLocked: true });
      }
    } catch {
      setMessage("Server error");
    } finally {
      setClaiming(false);
    }
  };

  if (loading) return <p style={{ padding: "40px" }}>Loading...</p>;
  if (!deal) return <p style={{ padding: "40px" }}>Deal not found</p>;

  return (
    <div style={{ padding: "40px", maxWidth: "700px" }}>
      <h1>{deal.title}</h1>

      {deal.isLocked && (
        <p style={{ color: "#16a34a" }}>
          This deal has already been claimed
        </p>
      )}

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}

      <button
        onClick={claimDeal}
        disabled={deal.isLocked || claiming}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          border: "none",
          borderRadius: "6px",
          background: deal.isLocked ? "#d1d5db" : "#111827",
          color: "white",
          cursor: deal.isLocked ? "not-allowed" : "pointer",
        }}
      >
        {claiming ? "Claiming..." : "Claim Deal"}
      </button>
    </div>
  );
}
