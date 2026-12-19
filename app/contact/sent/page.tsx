import { Suspense } from "react";
import type { Metadata } from "next";
import SentConfirmation from "@/app/ui/contact/SentConfirmation";

export const metadata: Metadata = {
  title: "Sent · Tebogo Dube",
  description: "Your note is on its way to Tebogo.",
};

const SentPage = () => {
  return (
    <div className="py-3">
      <Suspense
        fallback={
          <p className="text-[15px] text-aqua">C:/tebogo/contact$ sent</p>
        }
      >
        <SentConfirmation />
      </Suspense>
    </div>
  );
};

export default SentPage;
