import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What frpboy.in records, why it records it, who processes it, how long it is kept, and how to have it removed.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: "https://frpboy.in/privacy",
    title: "Privacy | Rahul Muraleedharan",
    description:
      "What frpboy.in records, why it records it, who processes it, how long it is kept, and how to have it removed.",
  },
};

const EMAIL = "frpboy12@gmail.com";

const sections: { heading: string; paragraphs: string[] }[] = [
  {
    heading: "About this notice",
    paragraphs: [
      "This site is a personal portfolio maintained by Rahul Muraleedharan, Kerala, India. It collects the minimum it needs to see which pages get read and to answer questions you ask it. There is no advertising, no third-party tracking script, and nothing about you is sold.",
      "This notice covers frpboy.in. The project sites it links to have their own pages and their own notices.",
    ],
  },
  {
    heading: "Page views",
    paragraphs: [
      "When you open a page, this site records that a visit happened. Your browser sends a random identifier that this site created and stored in your browser, the page address, the hostname of the site that referred you, and the time.",
      "That identifier is not your name, your account, your IP address or a device fingerprint. It is not linked to anything that identifies you, and it is only used to count visits and see which pages are read.",
    ],
  },
  {
    heading: "The assistant",
    paragraphs: [
      "If you ask the portfolio assistant a question, your question is sent to this site's server, checked for abuse, used to search the published material on this site, and passed to a language model to write an answer. Conversations are not stored.",
      "To stop automated abuse, a one-way hash of your IP address is kept for rate limiting. The raw address is not stored, and the hash cannot be turned back into an address.",
    ],
  },
  {
    heading: "Booking a call",
    paragraphs: [
      "The booking page embeds Cal.com. When you book, the name, email address, chosen time and any notes you enter are collected by Cal.com and handled under Cal.com's privacy policy. This site only receives the confirmation Cal.com sends to arrange the call.",
    ],
  },
  {
    heading: "Email",
    paragraphs: [
      "If you write to the address on this site, the message sits in that mailbox and is kept so the conversation can continue. Nothing else is done with it.",
    ],
  },
  {
    heading: "Where it is processed",
    paragraphs: [
      "Page views are stored in a Postgres database hosted by Neon. The site is served by Vercel. Assistant questions are processed with Google AI and the Neon AI gateway, with retrieval over published material from Pinecone. Bookings are handled by Cal.com. Each of those providers processes data on its own infrastructure under its own terms.",
    ],
  },
  {
    heading: "Cookies and browser storage",
    paragraphs: [
      "This site sets no cookies. The only thing it stores in your browser is the random visitor identifier described above, kept in local storage. Clearing site data for frpboy.in removes it, and the next visit starts as a new, unconnected visitor.",
    ],
  },
  {
    heading: "How long it is kept",
    paragraphs: [
      "Page views, including the visitor identifier, are kept for 12 months and then removed. Rate-limit hashes are kept for 24 hours. Booking records are held by Cal.com under its own retention terms. Emails are kept for as long as they are useful for the conversation.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You can clear this site's data in your browser at any time, which resets the visitor identifier. If you want a page view, an assistant rate-limit record or a booking removed, email frpboy12@gmail.com and it will be deleted.",
    ],
  },
  {
    heading: "Changes to this notice",
    paragraphs: [
      "If what the site records or who processes it changes, this page is updated and the date below changes with it. Material changes will be reflected here rather than announced elsewhere.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl flex-1 px-6 pb-32 pt-16 sm:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-system-green">LEGAL // FRPBOY.IN</p>
      <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">Privacy</h1>
      <p className="mt-4 text-base text-white/60">Last updated 16 December 2026.</p>
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="mt-12 text-2xl font-bold text-white">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-base leading-8 text-white/70">
              {paragraph.split(EMAIL).flatMap((part, index, parts) =>
                index < parts.length - 1
                  ? [
                      part,
                      <a key={index} href={"mailto:" + EMAIL} className="text-system-green underline">
                        {EMAIL}
                      </a>,
                    ]
                  : [part],
              )}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
