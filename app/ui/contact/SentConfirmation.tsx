"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";

const DotLottieReact = dynamic(
  () =>
    import("@lottiefiles/dotlottie-react").then((mod) => mod.DotLottieReact),
  { ssr: false },
);

function cleanName(value: string | null) {
  return (value ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
}

const SentConfirmation = () => {
  const params = useSearchParams();
  const reduce = useReducedMotion();
  const name = cleanName(params.get("name"));

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col items-start gap-4 py-6"
      >
        <h1 className="p-0 text-[15px] font-normal text-aqua md:text-[17px]">
          C:/tebogo/contact${" "}
          <span className="text-primary">sent</span>
        </h1>
        <div className="size-44">
          <DotLottieReact
            className="size-full"
            src="/lottie/smiley.lottie"
            autoplay
            loop={!reduce}
            aria-label="Smiling face"
          />
        </div>
        <p className="max-w-none text-[15px] text-accent md:text-[17px]">
          {name ? `Got it, ${name}.` : "Got it."} I&apos;ll read this and write
          back.
        </p>
        <p className="max-w-none text-[12px] text-accent/45">
          Smiley by James Fraley on LottieFiles
        </p>
        <Link
          href="/"
          className="inline-flex bg-primary px-4 py-2 text-[15px] font-bold text-white hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
        >
          back home
        </Link>
      </motion.div>
    </MotionConfig>
  );
};

export default SentConfirmation;
