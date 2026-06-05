import type { Metadata } from "next";

import { LegalDoc } from "@/components/marketing/legal-doc";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms governing your use of Gantry's payments platform.",
};

export default function TermsPage() {
  return (
    <LegalDoc
      title="Terms of Service"
      effective="June 1, 2025"
      intro="These Terms of Service form a binding agreement between you (the Customer) and Gantry, Inc. (Gantry, we, us). By creating an account, integrating our SDKs, or processing transactions through Gantry, you agree to these Terms. They cover what we provide, what you owe us, what we owe you, and how we resolve disagreements."
      sections={[
        {
          heading: "The service Gantry provides",
          body: [
            "Gantry is a merchant-of-record payments platform. We process payments on your behalf, act as the seller of record where permitted by law, and provide tooling to manage subscriptions, usage billing, customer portals, tax compliance, and dispute resolution.",
            "We make commercially reasonable efforts to keep the service available 24/7, with the published SLA on your plan governing any specific guarantees.",
          ],
        },
        {
          heading: "Your account",
          body: [
            "You must be at least 18 years old and able to form a binding contract to use Gantry. You are responsible for the accuracy of the information you provide during onboarding (KYC), the security of your API keys and login credentials, and the activity that occurs under your account.",
            "If we believe an account has been compromised, we may suspend access pending investigation.",
          ],
        },
        {
          heading: "Acceptable use",
          body: [
            "You agree not to use Gantry to sell or market any product or service that is illegal in any jurisdiction in which the transaction occurs, that infringes on intellectual property, that contains malicious code, or that falls within our published list of restricted businesses.",
            "We may suspend processing on individual transactions or accounts that violate these rules and notify you within a commercially reasonable timeframe.",
          ],
        },
        {
          heading: "Fees and payouts",
          body: [
            "You agree to pay the fees published on your plan page or otherwise quoted in writing. Fees are deducted from each successful transaction before payout. Payouts occur on a rolling schedule defined in your dashboard, subject to a minimum reserve required by our card-network partners.",
            "We may withhold or reverse payouts to settle chargebacks, refunds, or amounts you owe Gantry. Disputed amounts are clearly itemized in your dashboard.",
          ],
        },
        {
          heading: "Tax",
          body: [
            "Where Gantry acts as merchant of record, we assume responsibility for collecting, filing and remitting consumption taxes (sales tax, VAT, GST) on the underlying transaction. You remain responsible for income taxes and any taxes specific to your business operation outside the transaction.",
          ],
        },
        {
          heading: "Service levels and support",
          body: [
            "Our platform uptime SLA, response-time targets and support channels are defined per plan. Service credits, where applicable, are your sole and exclusive remedy for SLA breaches.",
          ],
        },
        {
          heading: "Confidentiality and data",
          body: [
            "We treat your business data, transaction data, and customer PII as confidential and process them strictly to provide the service, comply with law, prevent fraud, and improve the platform in ways that do not identify your customers. Our Privacy Policy and DPA describe this in more detail.",
          ],
        },
        {
          heading: "Termination",
          body: [
            "Either party may terminate the agreement on 30 days' notice. We may suspend service immediately if your use of Gantry creates material legal or financial risk for us, our processors, or our acquirers — for example, repeated chargebacks above network thresholds, KYC fraud, or breach of acceptable use.",
            "On termination we will return funds owed to you, less amounts owed to us, within the timelines required by our processors and applicable law.",
          ],
        },
        {
          heading: "Disclaimers and liability",
          body: [
            "Except for our payment-processing obligations, the service is provided on an 'as-is' basis to the maximum extent permitted by law. Our aggregate liability under these Terms is capped at the fees you paid Gantry in the trailing 12 months.",
            "Neither party is liable for indirect, incidental, or consequential damages, including loss of profits, revenue, or data.",
          ],
        },
        {
          heading: "Disputes and governing law",
          body: [
            "These Terms are governed by the laws of the State of Delaware, USA, without regard to conflict-of-laws principles. The parties agree to attempt mediation before commencing any legal action; thereafter, disputes shall be heard exclusively in the state and federal courts located in Wilmington, Delaware.",
          ],
        },
        {
          heading: "Updates to these Terms",
          body: [
            "We may update these Terms from time to time. Material changes are notified by email at least 30 days before they take effect; non-material updates take effect when posted on this page. Your continued use of Gantry after the effective date constitutes acceptance.",
          ],
        },
        {
          heading: "Contact",
          body: [
            "Questions about these Terms? Email legal@gantry.com. Gantry, Inc., 548 Market St, San Francisco, CA 94104, USA.",
          ],
        },
      ]}
    />
  );
}
