import { PartnerProgramPage } from "./solutionpartner.jsx";

export default function StartupPartner() {
  return <PartnerProgramPage
    title="Startup Partner Program"
    eyebrow="For startup communities"
    description="Help founders find practical guidance and technology for the next stage of their journey. Partner with Alchemize Technologies to support the startup communities you serve."
    benefits={[
      ["Support founder momentum", "Connect early-stage teams with useful knowledge and tools as their needs evolve."],
      ["Bring value to your network", "Create relevant programming and resources for the founders in your community."],
      ["Grow your ecosystem", "Build relationships with organizations working to help startups succeed."],
    ]}
    fit={[
      "You work with startups through an accelerator, incubator, investor network, or founder community.",
      "You actively support founders with education, connections, or business resources.",
      "You want to build a practical program around the needs of your portfolio or community.",
    ]}
    steps={[
      ["Tell us about your ecosystem", "Share the kinds of startups you work with and how your organization supports them."],
      ["Discuss a partnership", "Explore shared goals, potential programming, and relevant resources for founders."],
      ["Support your founders", "Coordinate next steps and help your community discover useful guidance."],
    ]}
    faqs={[
      ["Who can enquire about the program?", "Startup accelerators, incubators, investor groups, and other founder-support organizations can contact us."],
      ["Does the program provide the same offer to every startup?", "Any available benefits depend on eligibility and current program terms, which can be discussed with our team."],
      ["Can an individual startup apply?", "This program is intended for organizations that support startup communities. Founders can contact us to discuss other options."],
    ]}
    art={{ icon: "S", title: "Built for founder communities", caption: "Founders · programs · practical support" }}
  />;
}
