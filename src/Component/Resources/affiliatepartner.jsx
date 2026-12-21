import { PartnerProgramPage } from "./solutionpartner.jsx";

export default function AffiliatePartner() {
  return <PartnerProgramPage
    title="Affiliate Partner Program"
    eyebrow="For creators and publishers"
    description="Share practical ideas with your audience and introduce them to tools that can support the way they work. Build useful recommendations around the topics you know best."
    benefits={[
      ["Recommend with purpose", "Create helpful content that connects your audience with solutions relevant to their goals."],
      ["Get partner resources", "Access program guidance and materials to help you explain products clearly and responsibly."],
      ["Understand your impact", "Use available reporting to review engagement and learn what resonates with your audience."],
    ]}
    fit={[
      "You publish content, teach, review products, or serve a professional community.",
      "Your audience is interested in business software and practical ways to grow.",
      "You make transparent recommendations that earn the trust of your readers or viewers.",
    ]}
    steps={[
      ["Introduce your platform", "Tell us about your content, audience, and the subjects you cover."],
      ["Review the program", "Learn about participation requirements, tracking, and the current program terms."],
      ["Share useful guidance", "Create honest recommendations and use the provided resources to support your audience."],
    ]}
    faqs={[
      ["Who is the program designed for?", "It may suit content publishers, educators, reviewers, and creators whose audience looks for business tools."],
      ["Is there a fee to apply?", "Current participation terms are provided during the application process."],
      ["How are referrals tracked and rewarded?", "Tracking and reward details depend on the current program terms and are shared with applicants."],
    ]}
    art={{ icon: "A", title: "Trusted recommendations", caption: "Useful content · relevant tools" }}
  />;
}
