import { ReactNode } from "react";

const Command = ({ children }: { children: ReactNode }) => (
  <span className="rounded bg-[#182234] px-1.5 py-0.5 font-mono text-sm font-medium text-[#79d2bb]">
    {children}
  </span>
);

export default Command;
