import { PartnerProgramPage } from "./solutionpartner.jsx";

export default function EducationPartner() {
  return <PartnerProgramPage
    title="Education Partner Program"
    eyebrow="For educators and learning organizations"
    description="Help learners build practical confidence with modern business tools. Bring real-world workflows into your teaching and prepare students for the work ahead."
    benefits={[
      ["Teach through practice", "Connect concepts to realistic workflows learners can explore and discuss."],
      ["Support your curriculum", "Use learning materials and program guidance to complement your existing courses."],
      ["Prepare learners for work", "Help students build familiarity with tools and collaborative ways of working."],
    ]}
    fit={[
      "You teach or support learners in higher education, workforce training, or professional development.",
      "Your curriculum includes business, marketing, sales, service, or technology skills.",
      "You want learners to practice applying ideas, not only study them.",
    ]}
    steps={[
      ["Share your learning goals", "Tell us about your organization, learners, and the subjects you teach."],
      ["Explore learning resources", "Discuss curriculum fit, educator materials, and options for hands-on practice."],
      ["Bring it into the classroom", "Plan how the program can support instruction and learner outcomes."],
    ]}
    faqs={[
      ["Who can take part?", "Educators and learning organizations interested in practical business technology education can enquire."],
      ["Can the program be used in an existing course?", "The available resources can be discussed in the context of your curriculum and learning objectives."],
      ["How do we enquire?", "Contact our team with your institution details and a brief outline of your program."],
    ]}
    art={{ icon: "E", title: "Learning by doing", caption: "Educators · learners · real workflows" }}
  />;
}
