import { AutomationDoc, DocCode, DocImage, DocNotice } from "./automationdoclayout.jsx";

const sections = [
  {
    "id": "key-considerations-for-agent-tools",
    "label": "Key considerations for agent tools",
    "level": 2
  },
  {
    "id": "building-tools",
    "label": "Building tools",
    "level": 2
  },
  {
    "id": "testing-your-agent-tools",
    "label": "Testing your agent tools",
    "level": 2
  }
];

export default function AgentTools() {
  return (
    <AutomationDoc active="agenttools" title="Agents and tools overview (BETA)" description="Learn how you can build agent tools to customize the Alchemize Technologies agent experience." sections={sections}>
      <p>{"In Alchemize Technologies, you can create an AI agent that will perform various actions based on your instructions. For example, you can create an agent to send an email to you every morning with notes about the day’s upcoming meetings."}</p>
      <p>{"To perform tasks, agents rely on agent tools. Tools are like functions in a programming language: they have parameters you pass into the tool, and the tool returns an output. Tools in Alchemize Technologies are similar to the concept of tools in MCP (Model Context Protocol). An agent tool will package API calls, LLM steps, and other supporting context to enable the AI to do the job. Tools are designed to perform specific, well-defined tasks, such as querying a database, performing CRUD (Create, Read, Update, Delete) operations, or using generative AI to summarize content."}</p>
      <p>{"In implementation terms, an agent tool is an enhanced version of a custom workflow action, which you’ll build using Alchemize Technologies’s developer project framework."}</p>
      <h2 id={"key-considerations-for-agent-tools"}>{"Key considerations for agent tools"}</h2>
      <p>{"When building agent tools, keep in mind that they serve two audiences:"}</p>
      <ul><li><strong>{"AI agents"}</strong>{" that need clear, unambiguous descriptions to understand when and how to use the tool"}</li><li><strong>{"Human users"}</strong>{" (when the tool is also supported in workflows, and also in the \"add tool\" interface when configuring an agent) who need intuitive labels and descriptions for manual configuration."}</li></ul>
      <p>{"If your agent tool is also supported in workflows, human users will interact directly with your tool's labels and field descriptions when setting up workflow actions. Ensure these are clear and user-friendly for manual configuration."}</p>
      <DocNotice type="warning"><p>{"Note the following limits at this time of the beta:"}</p><ul><li>{"The agent does not have access to CRM data unless explicitly given tools to get that data."}</li><li>{"The agent can't request information from the user after it's invoked if given insufficient information to complete the task."}</li></ul></DocNotice>
      <h2 id={"building-tools"}>{"Building tools"}</h2>
      <p>{"To build a tool, check out the "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/add-features/agent-tools/create-an-agent-tool.md"} target="_blank" rel="noopener noreferrer">{"Create an agent tool guide"}</a>{" along with the "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/add-features/agent-tools/reference.md"} target="_blank" rel="noopener noreferrer">{"reference documentation"}</a>{", which includes information about configuration options, best practices, and request validation."}</p>
      <h2 id={"testing-your-agent-tools"}>{"Testing your agent tools"}</h2>
      <p>{"Agent tools should be tested in two phases:"}</p>
      <ol><li><strong>{"Core logic testing"}</strong>{" using Alchemize Technologies workflows to validate the tool's functionality with correct and incorrect inputs"}</li><li><strong>{"LLM integration testing"}</strong>{" using the Developer Tool Testing Agent to verify that the agent correctly understands when and how to use your tool"}</li></ol>
      <p>{"Learn more about testing strategies in the "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/add-features/agent-tools/create-an-agent-tool.md#testing-your-agent-tool"} target="_blank" rel="noopener noreferrer">{"Create an agent tool guide"}</a>{"."}</p>
    </AutomationDoc>
  );
}
