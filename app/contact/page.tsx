import type { Metadata } from "next";
import InquiryForm from "@/app/ui/contact/InquiryForm";

export const metadata: Metadata = {
  title: "Contact · Tebogo Dube",
  description: "Leave Tebogo a note about a role or a team.",
};

const ContactPage = () => {
  return (
    <div className="py-3">
      <InquiryForm />
    </div>
  );
};

export default ContactPage;
