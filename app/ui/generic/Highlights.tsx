import { ReactNode } from "react";

const Highlight = ({ children }: { children: ReactNode }) => (
  <span className="font-semibold text-[#f47742]">{children}</span>
);

export default Highlight;
