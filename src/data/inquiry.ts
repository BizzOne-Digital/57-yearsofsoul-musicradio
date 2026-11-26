export const inquiryTypes = [
  { value: "general", label: "General Inquiry" },
  { value: "artist", label: "Artist Promotion" },
  { value: "advertising", label: "Brand Advertising" },
  { value: "partnership", label: "Media Partnership" },
  { value: "streaming", label: "Radio Streaming Inquiry" },
  { value: "payment", label: "Payment Inquiry" },
  { value: "other", label: "Other" },
] as const;

export type InquiryValue = (typeof inquiryTypes)[number]["value"];
export const inquiryValues = inquiryTypes.map((t) => t.value) as [InquiryValue, ...InquiryValue[]];
