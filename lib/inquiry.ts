export const contactInbox = "tebogodube11@outlook.com";

export type InquiryErrors = {
  form?: string;
  name?: string;
  email?: string;
  message?: string;
};

export type InquiryState = {
  status: "idle" | "error" | "sent";
  errors: InquiryErrors;
  name: string;
};

export const inquiryInitialState: InquiryState = {
  status: "idle",
  errors: {},
  name: "",
};
