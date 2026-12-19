"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { submitInquiry } from "@/app/contact/actions";
import { inquiryInitialState } from "@/lib/inquiry";
import { cn } from "@/lib/utils";

const fieldClass =
  "w-full bg-secondary px-3 py-2 text-[15px] font-normal text-accent outline-none placeholder:text-accent/35 focus-visible:outline-2 focus-visible:outline-aqua";

const InquiryForm = () => {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    submitInquiry,
    inquiryInitialState,
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (state.status !== "sent") return;
    const params = new URLSearchParams();
    if (state.name) params.set("name", state.name);
    const query = params.toString();
    router.replace(query ? `/contact/sent?${query}` : "/contact/sent");
  }, [router, state.name, state.status]);

  if (state.status === "sent") {
    return (
      <p className="text-[15px] text-aqua md:text-[17px]">
        C:/tebogo/contact${" "}
        <span className="text-primary">sending</span>
      </p>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <form action={formAction} noValidate className="flex flex-col gap-5">
        <header className="flex flex-col gap-2">
          <h1 className="p-0 text-[15px] font-normal text-aqua md:text-[17px]">
            C:/tebogo/contact${" "}
            <span className="text-primary">hello</span>
          </h1>
          <p className="max-w-none text-[15px] text-accent md:text-[17px]">
            Hiring, or know a team that is? Leave a note. I read every one.
          </p>
        </header>

        <Field id="name" label="name" error={state.errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(state.errors.name)}
            aria-describedby={state.errors.name ? "name-error" : undefined}
            className={fieldClass}
          />
        </Field>

        <Field id="email" label="email" error={state.errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(state.errors.email)}
            aria-describedby={state.errors.email ? "email-error" : undefined}
            className={fieldClass}
          />
        </Field>

        <Field id="message" label="note" error={state.errors.message}>
          <textarea
            id="message"
            name="message"
            rows={6}
            placeholder="A role, a team, or a hello."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            aria-invalid={Boolean(state.errors.message)}
            aria-describedby={
              state.errors.message ? "message-error" : undefined
            }
            className={cn(fieldClass, "resize-y")}
          />
        </Field>

        {state.errors.form && !pending && (
          <p role="alert" className="text-[13px] text-primary">
            {state.errors.form}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pending}
            className="bg-primary px-6 py-2 text-white hover:bg-primary/90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
          >
            {pending ? "sending…" : "send"}
          </button>
        </div>
      </form>
    </MotionConfig>
  );
};

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-[13px] text-aqua">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden text-[13px] text-primary"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default InquiryForm;
