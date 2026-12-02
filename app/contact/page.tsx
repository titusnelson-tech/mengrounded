import type { Metadata } from "next";
import ContactPage from "./ContactPage";

export const metadata: Metadata = {
  title: "Contact — Schedule a Phone Call",
  description:
    "Send a message and schedule a phone call or text with Titus. No commitment, no pressure — usually a reply within a day or two. Based in Los Angeles.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Schedule a Phone Call | Mengrounded",
    description:
      "Send a message and schedule a phone call or text with Titus. No commitment, no pressure.",
    url: "/contact",
    images: [
      {
        url: "/og-image.png",
        width: 1600,
        height: 840,
        alt: "Mengrounded — Straight-Talking Coaching for Men in Los Angeles",
      },
    ],
  },
};

export default function Page() {
  return <ContactPage />;
}
