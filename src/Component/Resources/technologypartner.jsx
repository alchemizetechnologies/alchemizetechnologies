import { PartnerProgramPage } from "./solutionpartner.jsx";

export default function TechnologyPartner() {
  return <PartnerProgramPage
    title="Technology Partner Program"
    eyebrow="For product and platform teams"
    description="Connect your technology with Alchemize Technologies and help customers bring the tools they rely on into a more connected way of working."
    benefits={[
      ["Create useful connections", "Explore integration opportunities that make everyday customer workflows simpler."],
      ["Collaborate on product fit", "Share technical context and customer needs to shape a clear, dependable connection."],
      ["Help customers discover you", "Build awareness of your solution among teams looking for compatible technology."],
    ]}
    fit={[
      "You build software, apps, or technology services for business teams.",
      "Your product can solve a customer need alongside Alchemize Technologies.",
      "Your team is prepared to support a reliable technical and customer experience.",
    ]}
    steps={[
      ["Share your product", "Describe the customers you serve, the problem you solve, and how your product works."],
      ["Explore the connection", "Discuss technical fit, integration needs, and the right collaboration model."],
      ["Prepare for customers", "Coordinate documentation, support expectations, and a clear path for users."],
    ]}
    faqs={[
      ["What kinds of technology teams can apply?", "Software companies and technology providers with a clear customer use case can start a conversation."],
      ["Does every partnership require an integration?", "The best collaboration depends on the customer need. Our team can discuss possible approaches with you."],
      ["What should we prepare?", "Bring an overview of your product, ideal users, technical capabilities, and the outcomes you want to support."],
    ]}
    art={{ icon: "T", title: "Connected technology", caption: "Useful integrations · better workflows" }}
  />;
}
