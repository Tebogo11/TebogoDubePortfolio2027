import React from "react";

const CloseButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
      onClick={onClick}
    >
      <path d="M19.5 4.5 L4.5 19.5" />
      <path d="M3 3 L21 21" />
    </svg>
  );
};

export default CloseButton;
