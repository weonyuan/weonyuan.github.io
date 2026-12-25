import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Weon Yuan.",
  // The form doesn't deliver messages yet and nothing links here, so keep it
  // out of search results until it works.
  robots: { index: false },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
