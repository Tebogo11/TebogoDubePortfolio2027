import type { InquiryState } from "@/lib/inquiry";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: InquiryState["errors"] = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = "Add your name.";
  }

  if (!emailPattern.test(email) || email.length > 120) {
    errors.email = "That email doesn't look right.";
  }

  if (message.length < 12 || message.length > 2000) {
    errors.message = "Write a sentence. A role, a team, or a hello.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, name: "" };
  }

  try {
    const response = await fetch("/forms.html", {
      method: "POST",
      body: new URLSearchParams({
        "form-name": "contact",
        name,
        email,
        message,
      }),
    });

    if (!response.ok) throw new Error(`Netlify Forms: ${response.status}`);
  } catch {
    return {
      status: "error",
      errors: { form: "Couldn't send your message. Please try again." },
      name: "",
    };
  }

  return { status: "sent", errors: {}, name };
}
