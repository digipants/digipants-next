import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardList, Monitor, Rows3 } from "lucide-react";

const title = "Websites & Enquiry Automation in Lucknow | DigiPants";
const description =
  "DigiPants helps Lucknow businesses improve their websites, collect clearer quote requests, and follow up on enquiries. Start with one fixed-scope pilot.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/lucknow/" },
  openGraph: {
    title,
    description,
    url: "/lucknow/",
    siteName: "DigiPants",
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

const services = [
  {
    icon: Monitor,
    title: "Websites that make it easy to enquire",
    description:
      "Give people a clear way to ask for a quote or book an appointment from their phones, without rebuilding pages that already work.",
  },
  {
    icon: ClipboardList,
    title: "Quote requests with the details you need",
    description:
      "Collect the right information up front, such as product specifications, gifting quantities, or event dates and guest counts.",
  },
  {
    icon: Rows3,
    title: "A clear place to track follow-up",
    description:
      "Give each enquiry an owner and a next action, so your team knows what needs a reply and which quotes are still open.",
  },
];

const work = [
  {
    title: "NectarKitchen",
    description: "Digital menu and ordering flow for local pickup and delivery.",
    href: "/work/nectarkitchen/",
  },
  {
    title: "Vidyanju",
    description: "Gifting catalogue with a dedicated path for bespoke requests.",
    href: "/work/vidyanju/",
  },
];

const enquiryLinkClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:bg-emerald-300 dark:text-zinc-950 dark:hover:bg-emerald-200";

export default function LucknowPage() {
  return (
    <div className="bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <section className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              DigiPants · Lucknow, India
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Websites and better enquiry follow-up for Lucknow businesses
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-700 sm:text-lg dark:text-zinc-300">
              Help customers tell you what they need, get the details to the right person, and see which enquiries still need a reply.
            </p>
            <Link href="/contact-us/" className={`mt-7 ${enquiryLinkClass}`}>
              Tell us what you need <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 dark:border-emerald-900 dark:bg-emerald-950/40">
            <h2 className="text-2xl font-semibold tracking-tight">Start with one workflow</h2>
            <p className="mt-3 leading-7 text-zinc-700 dark:text-zinc-300">
              Pick one type of enquiry that is hard to handle today. We’ll agree on a fixed scope and quote for a paid pilot before starting. Ongoing support is optional.
            </p>
            <ol className="mt-5 list-decimal space-y-2 pl-5 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              <li>Show us how the enquiry comes in today.</li>
              <li>Agree on what the pilot should change.</li>
              <li>Test the workflow with your team before expanding it.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8" aria-labelledby="lucknow-services">
        <h2 id="lucknow-services" className="text-3xl font-semibold tracking-tight">
          What we can help with
        </h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {services.map(({ icon: Icon, title: name, description: details }) => (
            <article key={name} className="rounded-2xl border border-zinc-200 p-5 sm:p-6 dark:border-zinc-800">
              <Icon className="h-6 w-6 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{details}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60" aria-labelledby="lucknow-work">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 id="lucknow-work" className="text-3xl font-semibold tracking-tight">Examples from our work</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {work.map(({ title: name, description: details, href }) => (
              <Link key={href} href={href} className="rounded-2xl border border-zinc-200 bg-white p-5 hover:border-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-950 dark:hover:border-emerald-400">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  {name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{details}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight">What would you like to make easier?</h2>
        <p className="mt-3 max-w-xl leading-7 text-zinc-700 dark:text-zinc-300">
          Tell us where enquiries come from today and what your team needs to know before it can respond.
        </p>
        <Link href="/contact-us/" className={`mt-6 ${enquiryLinkClass}`}>
          Start an enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
