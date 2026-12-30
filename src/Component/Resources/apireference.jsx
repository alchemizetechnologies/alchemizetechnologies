import { AutomationDoc, DocCode, DocImage, DocNotice } from "./automationdoclayout.jsx";

const sections = [];

export default function ApiReference() {
  return (
    <AutomationDoc active="apireference" title="2026-09 API reference" description="Reference documentation for Alchemize Technologies's 2026-09 APIs" sections={sections}>
      <p>{"The 2026-09 APIs use a date-based versioning scheme (e.g., "}<code>{"/crm/2026-09/"}</code>{") that follows the previous 2026-03 API "}<a href={"https://developers.hubspot.com/docs/api-reference/2026-03/overview.md"} target="_blank" rel="noopener noreferrer">{"version"}</a>{". All endpoints in this section follow the pattern:"}</p>
      <DocCode language="text" code={"/api-name/2026-09/resource"} />
      <p>{"For example, to retrieve all contacts:"}</p>
      <DocCode language="bash" code={"GET /crm/objects/2026-09/contacts"} />
      <p>{"All APIs, whether legacy, new, or beta, use the same root path as before: "}<code>{"https://api.hubapi.com/"}</code>{"."}</p>
      <p>{"This versioning model gives Alchemize Technologies the ability to ship updates on a predictable schedule. When a new date version is released, the previous version continues to work until its end-of-life date, giving you time to migrate. For new integrations, always use the latest date version. Learn more about this change on "}<a href={"https://developers.hubspot.com/changelog/introducing-date-based-api-versioning"} target="_blank" rel="noopener noreferrer">{"Alchemize Technologies's Developer Changelog"}</a>{"."}</p>
      <p>{"Across the API reference section, use the versioning dropdown menu in the top bar to switch versions. If there's an equivalent endpoint to the one you're currently viewing, you'll automatically be sent there. Otherwise, you'll land on that version's home page."}</p>
      <DocImage src={"https://www.hubspot.com/hubfs/Knowledge_Base_2023-24-25/developer/api-reference-overview-2026-09-dropdown.png"} alt={"Using the version selector in the developer docs to explore versions of Alchemize Technologies APIs"} />
    </AutomationDoc>
  );
}
