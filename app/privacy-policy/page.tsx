import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms",
  description:
    "Privacy policy and terms of use for Kingslayer Chess Academy's website and mobile app.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections = [
  {
    title: "1. Information we collect",
    paragraphs: [
      "If you contact us through the website enquiry form, we receive the parent or guardian's name and phone number, and any optional student name, chess level, or message you provide. Please do not include sensitive personal information in the message.",
      "When you use our website or app, the services that host and deliver them may process basic technical information, such as your IP address, device or browser details, and request logs, to operate, maintain, and protect the service. The exact information handled by a mobile app may also depend on the app version and the permissions you choose to grant.",
      "We do not ask children to submit enquiries independently. A parent or guardian should contact us on a child's behalf.",
    ],
  },
  {
    title: "2. How we use information",
    paragraphs: [
      "We use enquiry details to respond to questions, discuss classes or membership, and coordinate a requested follow-up. We use technical information for service delivery, troubleshooting, and security. We do not sell personal information or use enquiry details for unrelated marketing without your permission.",
    ],
  },
  {
    title: "3. How information is shared",
    paragraphs: [
      "Enquiries submitted on the website are sent by email to the academy using an email delivery provider. Our website and app hosting or infrastructure providers may process technical information to provide their services. These providers handle information under their own privacy and security practices.",
      "We may disclose information if required by law, to protect people or the service, or to respond to a valid legal request. Links to third-party tournament results, maps, or other sites are governed by those services' own terms and privacy policies.",
    ],
  },
  {
    title: "4. Retention and security",
    paragraphs: [
      "We keep enquiry information only for as long as reasonably needed to respond, manage the resulting academy relationship, and meet legitimate record-keeping or legal needs. You may ask us to delete an enquiry that is no longer needed. We use reasonable safeguards, but no online service or method of transmission can be guaranteed completely secure.",
    ],
  },
  {
    title: "5. Children and event information",
    paragraphs: [
      "Our chess programs may be attended by children. Parents or guardians should provide contact details and communicate with us for children under their care. We collect a student's name only when a parent or guardian chooses to include it in an enquiry.",
      "Tournament photographs, names, or results may be shared on our website when provided or authorized for event coverage. A parent, guardian, or participant may contact us to ask us to review or remove material about them.",
    ],
  },
  {
    title: "6. Your choices and requests",
    paragraphs: [
      "You may contact us to request access to, correction of, or deletion of personal information you have provided, or to withdraw permission for a follow-up. We may need to retain information where required by law or for a legitimate record-keeping purpose.",
    ],
  },
  {
    title: "7. Changes and contact",
    paragraphs: [
      "We may update this notice when our services or practices change. The latest version will be published on this page with its updated date.",
    ],
  },
];

const terms = [
  {
    title: "1. Accepting these terms",
    text: "By using the Kingslayer Chess Academy website or mobile app, you agree to these terms. If you are under 18, a parent or guardian should review and accept them on your behalf.",
  },
  {
    title: "2. Our services",
    text: "We provide information about chess coaching, classes, membership, practice, and tournaments. Schedules, availability, fees, and event details may change; please confirm important details with the academy before making plans or payments.",
  },
  {
    title: "3. Responsible use",
    text: "Use the website and app lawfully and respectfully. Do not misuse the services, interfere with their operation, submit information you are not entitled to share, or impersonate another person. Parents and guardians are responsible for supervising a child's use where appropriate.",
  },
  {
    title: "4. Content and third-party services",
    text: "Academy names, logos, text, and original materials belong to the academy or their respective owners. You may use the services for personal, non-commercial purposes; do not copy, republish, or commercially exploit our materials without permission. External links are provided for convenience and are not controlled by the academy.",
  },
  {
    title: "5. No guarantee; limits",
    text: "We work to keep information useful and current, but the services are provided on an “as available” basis and may contain errors or interruptions. Coaching, training, or practice does not guarantee a particular result, rating, or tournament outcome. To the extent permitted by applicable law, the academy is not liable for indirect loss arising from use of the services.",
  },
  {
    title: "6. Changes and governing law",
    text: "We may change or discontinue parts of the services or update these terms. Continued use after an update means you accept the revised terms. These terms are governed by the laws of India, subject to applicable consumer protections and the jurisdiction of the competent courts in Satara, Maharashtra.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <article className="light-section px-4 py-16 text-black sm:py-24">
      <div className="mx-auto max-w-4xl">
        <header className="border-b border-black/15 pb-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-800">
            Kingslayer Chess Academy
          </p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">
            Privacy Policy &amp; Terms
          </h1>
          <p className="mt-4 text-sm text-zinc-600">
            Last updated: December 3, 2026
          </p>
          <p className="mt-5 max-w-3xl leading-7 text-zinc-700">
            This page explains how Kingslayer Chess Academy handles
            information and the terms for using our website and mobile app.
          </p>
        </header>

        <section aria-labelledby="privacy-heading" className="py-10">
          <h2 id="privacy-heading" className="text-3xl font-black">
            Privacy Policy
          </h2>
          <div className="mt-6 space-y-7">
            {sections.map((section) => (
              <section key={section.title}>
                <h3 className="text-lg font-black">{section.title}</h3>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-2 leading-7 text-zinc-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="terms-heading"
          className="border-t border-black/15 py-10"
        >
          <h2 id="terms-heading" className="text-3xl font-black">
            Terms and Conditions
          </h2>
          <div className="mt-6 space-y-7">
            {terms.map((section) => (
              <section key={section.title}>
                <h3 className="text-lg font-black">{section.title}</h3>
                <p className="mt-2 leading-7 text-zinc-700">{section.text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="border-t border-black/15 pt-8">
          <h2 className="text-xl font-black">Contact us</h2>
          <p className="mt-2 leading-7 text-zinc-700">
            For privacy requests or questions about these terms, contact
            Kingslayer Chess Academy at{" "}
            <a
              className="font-bold underline decoration-amber-700 underline-offset-4"
              href="mailto:aniketbapat108@gmail.com"
            >
              rsmahat3@gmail.com
            </a>{" "}
            or call{" "}
            <a
              className="font-bold underline decoration-amber-700 underline-offset-4"
              href="tel:+917397941495"
            >
              +91 7397941495
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
