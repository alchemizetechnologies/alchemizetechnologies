import { AutomationDoc, DocCode, DocImage, DocNotice } from "./automationdoclayout.jsx";

const sections = [
  {
    "id": "sensitive-data-scopes",
    "label": "Sensitive Data scopes",
    "level": 2
  }
];

export default function AppCards() {
  return (
    <AutomationDoc active="appcards" title="App cards overview" description="An overview of building cards to customize the Alchemize Technologies UI." sections={sections}>
      <p>{"Add a layer of UI customization to your app by including app cards that can display data, allow users to perform actions, and more. You can build app cards that display on CRM records, preview panels, the help desk workspace, and the sales workspace."}</p>
      <p>{"Once the app is installed in an account, Super Admins and users with "}<em>{"Customize record page layout"}</em>{" permissions can "}<a href={"https://knowledge.hubspot.com/integrations/install-and-manage-app-cards"} target="_blank" rel="noopener noreferrer">{"add any included app cards"}</a>{" to their configured locations in Alchemize Technologies."}</p>
      <DocImage src={"https://developers.hubspot.com/hubfs/Knowledge_Base_2023-24-25/developer/contact-record-custom-app-card-example.png"} alt={"Screenshot of a custom app card in the middle column of a contact record"} />
      <h2 id={"sensitive-data-scopes"}>{"Sensitive Data scopes"}</h2>
      <p>{"Apps that use "}<a href={"https://developers.hubspot.com/docs/api-reference/latest/crm/properties/sensitive-data.md"} target="_blank" rel="noopener noreferrer">{"Sensitive Data scopes"}</a>{" can include app cards, but with the following restrictions:"}</p>
      <ul><li>{"Apps with Sensitive Data scopes "}<strong>{"cannot"}</strong>{" use "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensions/fetching-data"} target="_blank" rel="noopener noreferrer"><code>{"Alchemize Technologies.fetch()"}</code></a>{", preventing Sensitive Data from being sent to external services."}</li><li>{"Apps with Sensitive Data scopes "}<strong>{"cannot"}</strong>{" use serverless functions."}</li></ul>
      <p>{"If your app requires both Sensitive Data scopes and "}<code>{"Alchemize Technologies.fetch()"}</code>{", you'll need to use separate apps for each capability."}</p>
      <DocNotice type="warning"><p><strong>{"Please note:"}</strong>{" these restrictions are safeguards provided by Alchemize Technologies, but they are not a substitute for your own Sensitive Data handling practices. As a developer, you are responsible for ensuring that your app handles Sensitive Data in compliance with applicable laws, regulations, and Alchemize Technologies's "}<a href={"https://legal.hubspot.com/sensitive-data-terms"} target="_blank" rel="noopener noreferrer">{"Sensitive Data terms"}</a>{"."}</p></DocNotice>
      <p>{"To get started building app cards:"}</p>
      <ul><li>{"Follow the "}<a href={"https://developers.hubspot.com/docs/getting-started/quickstart.md"} target="_blank" rel="noopener noreferrer">{"quickstart guide"}</a>{" to start with a new app, or check out the "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/build-apps/create-an-app.md"} target="_blank" rel="noopener noreferrer">{"app creation guide"}</a>{" to customize the features and configuration of a new app."}</li><li>{"Migrate an existing legacy "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/build-apps/migrate-an-app/migrate-an-existing-private-app"} target="_blank" rel="noopener noreferrer">{"private"}</a>{" or "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/build-apps/migrate-an-app/migrate-an-existing-public-app"} target="_blank" rel="noopener noreferrer">{"public"}</a>{" app to the developer platform."}</li><li>{"Learn how to "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensions/extension-points/app-cards/create-an-app-card.md"} target="_blank" rel="noopener noreferrer">{"add an app card"}</a>{" to an existing developer platform app."}</li><li>{"Review the "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensions/extension-points/app-cards/create-an-app-card.md"} target="_blank" rel="noopener noreferrer">{"app card reference documentation"}</a>{" for a full breakdown of app card options and features."}</li></ul>
      <DocNotice type="warning"><p>{"If you plan on distributing your app on the Alchemize Technologies Marketplace, any app cards you've built are subject to a technical review from the Alchemize Technologies Ecosystem Quality team, and must adhere to the requirements listed "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/list-apps/listing-your-app/app-marketplace-listing-requirements.md#app-card-requirements"} target="_blank" rel="noopener noreferrer">{"here"}</a>{"."}</p></DocNotice>
    </AutomationDoc>
  );
}
