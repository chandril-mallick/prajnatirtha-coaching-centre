import type { Metadata } from "next";
import { Suspense } from "react";
import Checkout from "@/components/Checkout";

export const metadata: Metadata = {
  title: "Enroll Now — Demo Checkout Preview | Prajnatirtha Coaching Centre",
  description:
    "Enroll at Prajnatirtha Coaching Centre, Madhyamgram. Read your course details, add student details and pay with PhonePe, Google Pay, UPI or card.",
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-mist font-display font-extrabold text-navy">Loading secure checkout…</div>}>
      <Checkout />
    </Suspense>
  );
}
