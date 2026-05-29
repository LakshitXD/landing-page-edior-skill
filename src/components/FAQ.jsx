import { useState } from "react";

const faqs = [
  {
    question: "How does the 14-day free trial work?",
    answer:
      "You get full access to all Pro features for 14 days. No credit card required. At the end of your trial, you can choose to subscribe or downgrade to our free Starter plan.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any differences.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. We're SOC 2 Type II certified and use AES-256 encryption for data at rest and TLS 1.3 for data in transit. We also offer SSO and 2FA on all plans.",
  },
  {
    question: "Do you offer discounts for nonprofits?",
    answer:
      "Yes! We offer 50% off all plans for registered nonprofits and educational institutions. Contact our sales team to get started.",
  },
  {
    question: "What integrations do you support?",
    answer:
      "FlowBoard integrates with Slack, GitHub, GitLab, Figma, Google Workspace, Microsoft Teams, and 50+ other tools. We also have a REST API for custom integrations.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-3">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Can&apos;t find what you&apos;re looking for? Reach out to our
            support team.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <button
                className="w-full px-6 py-5 text-left flex items-center justify-between"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <span className="font-medium text-gray-900">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
