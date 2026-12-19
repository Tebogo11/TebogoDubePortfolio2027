import React from "react";

type ContainerProps = {
  children: React.ReactNode;
  className?: string | undefined;
};
const Container = ({ children, className }: ContainerProps) => {
  return (
    <div className={`bg-[#131327] px-4 py-2 ${className ?? ""}`}>
      {children}
    </div>
  );
};

export default Container;
