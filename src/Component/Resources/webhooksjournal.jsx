import { AutomationDoc, DocCode, DocImage, DocNotice } from "./automationdoclayout.jsx";

const sections = [
  {
    "id": "authentication",
    "label": "Authentication",
    "level": 2
  },
  {
    "id": "required-scopes",
    "label": "Required scopes",
    "level": 3
  },
  {
    "id": "webhooks-journal-api",
    "label": "Webhooks journal API",
    "level": 2
  },
  {
    "id": "get-earliest-journal-entry",
    "label": "Get earliest journal entry",
    "level": 3
  },
  {
    "id": "get-latest-journal-entry",
    "label": "Get latest journal entry",
    "level": 3
  },
  {
    "id": "get-next-journal-entry",
    "label": "Get next journal entry",
    "level": 3
  },
  {
    "id": "subscriptions-v4-api",
    "label": "Subscriptions v4 API",
    "level": 2
  },
  {
    "id": "create-or-update-subscriptions",
    "label": "Create or update subscriptions",
    "level": 3
  },
  {
    "id": "create-an-app-install-or-uninstall-event-subscription",
    "label": "Create an app install or uninstall event subscription",
    "level": 3
  },
  {
    "id": "get-all-subscriptions",
    "label": "Get all subscriptions",
    "level": 3
  },
  {
    "id": "delete-subscription",
    "label": "Delete subscription",
    "level": 3
  },
  {
    "id": "delete-all-subscriptions-for-an-account",
    "label": "Delete all subscriptions for an account",
    "level": 3
  },
  {
    "id": "snapshots-api",
    "label": "Snapshots API",
    "level": 2
  },
  {
    "id": "create-crm-object-snapshots",
    "label": "Create CRM object snapshots",
    "level": 3
  },
  {
    "id": "common-object-type-ids",
    "label": "Common object type IDs",
    "level": 2
  },
  {
    "id": "event-data-format",
    "label": "Event data format",
    "level": 2
  },
  {
    "id": "contact-creation-event-example",
    "label": "Contact creation event example",
    "level": 3
  },
  {
    "id": "contact-update-event-example",
    "label": "Contact update event example",
    "level": 3
  },
  {
    "id": "contact-update-event-example-1",
    "label": "Contact update event example",
    "level": 3
  },
  {
    "id": "association-added-example",
    "label": "Association added example",
    "level": 3
  },
  {
    "id": "app-install-and-uninstall-event-journal-payloads",
    "label": "App install and uninstall event journal payloads",
    "level": 3
  },
  {
    "id": "error-handling",
    "label": "Error handling",
    "level": 2
  },
  {
    "id": "success-codes",
    "label": "Success codes",
    "level": 3
  },
  {
    "id": "error-codes",
    "label": "Error codes",
    "level": 3
  },
  {
    "id": "error-response-format",
    "label": "Error response format",
    "level": 3
  },
  {
    "id": "rate-limits",
    "label": "Rate Limits",
    "level": 2
  },
  {
    "id": "best-practices",
    "label": "Best practices",
    "level": 2
  },
  {
    "id": "journal-processing",
    "label": "Journal processing",
    "level": 3
  },
  {
    "id": "subscription-management",
    "label": "Subscription management",
    "level": 3
  },
  {
    "id": "snapshot-usage",
    "label": "Snapshot usage",
    "level": 3
  },
  {
    "id": "error-handling-1",
    "label": "Error handling",
    "level": 3
  }
];

export default function WebhooksJournal() {
  return (
    <AutomationDoc active="webhooksjournal" title="Webhooks journal and management APIs (BETA)" description="Learn how to use the new webhooks journal and v4 management APIs." sections={sections}>
      <p>{"This guide provides guidance for the Alchemize Technologies Webhooks Journal system and the latest version (v4) of the webhooks subscription API. The webhooks journal API enables third-party integrators to subscribe to real-time events, retrieve historical event data, and manage snapshots of CRM objects, and the webhooks v4 API builds on the previous version of the webhooks subscription API."}</p>
      <DocNotice type="warning"><p><strong>{"Please note:"}</strong>{" these APIs provide a new subscription model and are not currently compatible with the previous version (v3) of the webhooks API:"}</p><ul><li>{" The webhooks journal and management functionality described in this guide are managed by API only because they are install-specific, and don't work with the feature component functionality described in [this article](https://developers.hubspot.com/docs/apps/developer-platform/add-features/configure-webhooks.md)."}</li><li>{" The webhooks v4 endpoints do not include a `targetUrl` field, as the subscriptions are written to the journal that's polled by the app."}</li></ul></DocNotice>
      <h2 id={"authentication"}>{"Authentication"}</h2>
      <p>{"All API endpoints require OAuth 2.0 authentication. The webhooks journal API uses a client credentials token to authorize actions on behalf of your app. Instructions for setting up this token can be found in the "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/overview.md#client-credentials"} target="_blank" rel="noopener noreferrer">{"authentication overview"}</a>{"."}</p>
      <p>{"A successful request to the "}<code>{"https://api.hubapi.com/oauth/v1/token"}</code>{" endpoint will then return an access token you can include in the "}<code>{"Authorization"}</code>{" header of your requests:"}</p>
      <DocCode language="http" code={"Authorization: Bearer YOUR_ACCESS_TOKEN"} />
      <h3 id={"required-scopes"}>{"Required scopes"}</h3>
      <p>{"You'll need to authorize the following scopes based on the webhook management and journal endpoints you're planning on using:"}</p>
      <ul><li><code>{"developer.webhooks_journal.read"}</code>{": access journal data."}</li><li><code>{"developer.webhooks_journal.subscriptions.read"}</code>{": retrieve subscription information."}</li><li><code>{"developer.webhooks_journal.subscriptions.write"}</code>{": create, update, and delete subscriptions."}</li><li><code>{"developer.webhooks_journal.snapshots.read"}</code>{": retrieve snapshot information."}</li><li><code>{"developer.webhooks_journal.snapshots.write"}</code>{": create and manage object snapshots."}</li></ul>
      <p>{"In addition to the management scopes above, you'll also need to authorize any scopes that correspond to the object types you're planning on subscribing to. For example, if you plan on subscribing to contact change events, you'll need to authorize the "}<code>{"crm.contacts.read"}</code>{" scope."}</p>
      <p>{"A full list of available scopes in "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/scopes.md"} target="_blank" rel="noopener noreferrer">{"this reference article"}</a>{"."}</p>
      <h2 id={"webhooks-journal-api"}>{"Webhooks journal API"}</h2>
      <p>{"The Journal API provides access to historical event data stored in chronological order. This API allows you to query for changes that occurred for your subscriptions for the past 3 days. These endpoints are optimized to provide a performant response to check the corresponding data that changed for an object or property that you're subscribed to, especially compared to the alternative of using the "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/search-the-crm.md"} target="_blank" rel="noopener noreferrer">{"CRM search API"}</a>{"."}</p>
      <h3 id={"get-earliest-journal-entry"}>{"Get earliest journal entry"}</h3>
      <p>{"To retrieve the earliest available journal entry for your app, ensure your app has the "}<code>{"developer.webhooks_journal.read"}</code>{" scope, then make a "}<code>{"GET"}</code>{" request to "}<code>{"/webhooks-journal/journal/v4/earliest"}</code>{"."}</p>
      <p>{"The response will resemble the following:"}</p>
      <DocCode language="json" code={"{\n  \"url\": \"https://s3.amazonaws.com/bucket/path/to/journal/file.json\",\n  \"expiresAt\": \"2024-01-01T12:00:00Z\",\n  \"currentOffset\": \"550e8400-e29b-41d4-a716-446655440000\"\n}"} />
      <p>{"You can then retrieve the file at the specified "}<code>{"url"}</code>{" in the response for the associated journal data."}</p>
      <h3 id={"get-latest-journal-entry"}>{"Get latest journal entry"}</h3>
      <p>{"To retrieve the latest available journal entry for your app, ensure your app has the "}<code>{"developer.webhooks_journal.read"}</code>{" scope, then make a "}<code>{"GET"}</code>{" request to "}<code>{"/webhooks-journal/journal/v4/latest"}</code>{"."}</p>
      <p>{"The response will resemble the following:"}</p>
      <DocCode language="json" code={"{\n  \"url\": \"https://s3.amazonaws.com/bucket/path/to/journal/file.json\",\n  \"expiresAt\": \"2024-01-01T12:00:00Z\",\n  \"currentOffset\": \"550e8400-e29b-41d4-a716-446655440000\"\n}"} />
      <p>{"You can then retrieve the file at the specified "}<code>{"url"}</code>{" in the response for the associated journal data."}</p>
      <h3 id={"get-next-journal-entry"}>{"Get next journal entry"}</h3>
      <p>{"To retrieve the next journal entry after a specific offset, authorize the "}<code>{"developer.webhooks_journal.read"}</code>{" scope for your app, then make a "}<code>{"GET"}</code>{" request to "}<code>{"/webhooks-journal/journal/v4/offset/{offset}/next"}</code>{". The "}<code>{"offset"}</code>{" path parameter is the UUID offset from the previous journal entry."}</p>
      <p>{"For example, using the response from the previous sections, you'd then make a "}<code>{"GET"}</code>{" request to "}<code>{"/webhooks-journal/journal/v4/offset/550e8400-e29b-41d4-a716-446655440000/next"}</code>{"."}</p>
      <p>{"The code block below demonstrates an example response."}</p>
      <DocCode language="json" code={"{\n  \"url\": \"https://s3.amazonaws.com/bucket/path/to/journal/file.json\",\n  \"expiresAt\": \"2024-01-01T12:00:00Z\",\n  \"currentOffset\": \"550e8400-e29b-41d4-a716-446655440000\"\n}"} />
      <p>{"You can then retrieve the file at the specified "}<code>{"url"}</code>{" in the response for the associated journal data."}</p>
      <h2 id={"subscriptions-v4-api"}>{"Subscriptions v4 API"}</h2>
      <p>{"The subscriptions API allows you to manage event subscriptions for your app."}</p>
      <h3 id={"create-or-update-subscriptions"}>{"Create or update subscriptions"}</h3>
      <p>{"To create a new subscription, authorize the "}<code>{"developer.webhooks_journal.subscriptions.write"}</code>{" scope for your app, then make a "}<code>{"POST"}</code>{" request to "}<code>{"/webhooks-journal/subscriptions/v4"}</code>{". In the body of your request, include the properties for the subscription you want to create, detailed in the table below."}</p>
      <p>{"Fields marked with * are required."}</p>
      <div className="ad-table-scroll"><table><thead><tr><th>{"Field"}</th><th>{"Type"}</th><th>{"Description"}</th></tr></thead><tbody><tr><td><code>{"objectTypeId"}</code>{" *"}</td><td>{"String"}</td><td>{"The object type identifier (e.g., "}<code>{"\"0-1\""}</code>{" for contacts)."}</td></tr><tr><td><code>{"subscriptionType"}</code>{" *"}</td><td>{"String"}</td><td>{"Type of subscription: "}<code>{"\"OBJECT\""}</code>{" or "}<code>{"\"ASSOCIATION\""}</code>{"."}</td></tr><tr><td><code>{"portalId"}</code>{" *"}</td><td>{"Number"}</td><td>{"The ID of the Alchemize Technologies account to subscribe to events for."}</td></tr><tr><td><code>{"actions"}</code>{" *"}</td><td>{"Array"}</td><td>{"A list of actions to subscribe to. The following actions are available: "}<ul><li><code>{"CREATE"}</code>{": Object creation events."}</li><li><code>{"UPDATE"}</code>{": Object modification events."}</li><li><code>{"DELETE"}</code>{": Object deletion events."}</li><li><code>{"MERGE"}</code>{": Object merge events."}</li><li><code>{"RESTORE"}</code>{": Object restoration events."}</li><li><code>{"ASSOCIATION_ADDED"}</code>{": association creation events."}</li><li><code>{"ASSOCIATION_REMOVED"}</code>{": association removal events."}</li><li><code>{"SNAPSHOT"}</code>{": snapshot generation."}</li></ul></td></tr><tr><td><code>{"properties"}</code></td><td>{"Array"}</td><td>{"Specific properties to include in events."}</td></tr><tr><td><code>{"objectIds"}</code></td><td>{"Array"}</td><td>{"Specific object IDs to subscribe to."}</td></tr><tr><td><code>{"associatedObjectTypeIds"}</code></td><td>{"Array"}</td><td>{"Associated object types to include."}</td></tr></tbody></table></div>
      <p>{"The following code example provides an example of creating a subscription with a "}<code>{"subscriptionType"}</code>{" of "}<code>{"OBJECT"}</code>{" to subscribe to creation and deletion events for a set of specific contacts, as well as any updates to the email, first name, or last name properties of those contacts. Note that the "}<code>{"portalId"}</code>{" property specifies the ID of the Alchemize Technologies account to subscribe to the corresponding subscription type."}</p>
      <DocCode language="json" code={"{\n  \"objectTypeId\": \"0-1\",\n  \"subscriptionType\": \"OBJECT\",\n  \"portalId\": 12345,\n  \"actions\": [\"CREATE\", \"UPDATE\", \"DELETE\"],\n  \"properties\": [\"email\", \"firstname\", \"lastname\"],\n  \"objectIds\": [1001, 1002, 1003]\n}"} />
      <DocCode language="bash" code={"curl -X POST \\\n  https://api.hubapi.com/webhooks-journal/subscriptions/v4 \\\n  -H \"Authorization: Bearer YOUR_ACCESS_TOKEN\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"objectTypeId\": \"0-1\",\n    \"subscriptionType\": \"OBJECT\",\n    \"portalId\": 12345,\n    \"actions\": [\"CREATE\", \"UPDATE\"],\n    \"properties\": [\"email\", \"firstname\", \"lastname\"]\n  }'"} />
      <p>{"The resulting response would be:"}</p>
      <DocCode language="json" code={"{\n  \"id\": 789,\n  \"appId\": 456,\n  \"subscriptionType\": \"OBJECT\",\n  \"objectTypeId\": \"0-1\",\n  \"portalId\": 12345,\n  \"actions\": [\"CREATE\", \"UPDATE\", \"DELETE\"],\n  \"properties\": [\"email\", \"firstname\", \"lastname\"],\n  \"objectIds\": [1001, 1002, 1003],\n  \"createdBy\": 999,\n  \"createdAt\": \"2024-01-01T10:00:00Z\",\n  \"updatedAt\": \"2024-01-01T10:00:00Z\",\n  \"deletedAt\": null\n}"} />
      <p>{"The following code snippet demonstrates how to create a subscription with a "}<code>{"subscriptionType"}</code>{" of "}<code>{"ASSOCIATION"}</code>{", which will trigger any time a set of specific contacts (provided via the "}<code>{"objectIds"}</code>{" field) are associated with a company, or if any existing associations are removed:"}</p>
      <DocCode language="json" code={"{\n  \"objectTypeId\": \"0-1\",\n  \"subscriptionType\": \"ASSOCIATION\",\n  \"portalId\": 12345,\n  \"actions\": [\"ASSOCIATION_ADDED\", \"ASSOCIATION_REMOVED\"],\n  \"objectIds\": [1001, 1002, 1003],\n  \"associatedObjectTypeIds\": [\"0-2\"]\n}"} />
      <p>{"The corresponding response would be:"}</p>
      <DocCode language="json" code={"{\n  \"id\": 60001005,\n  \"appId\": 936515,\n  \"subscriptionType\": \"ASSOCIATION\",\n  \"objectTypeId\": \"0-1\",\n  \"portalId\": 12345,\n  \"actions\": [\"ASSOCIATION_REMOVED\", \"ASSOCIATION_ADDED\"],\n  \"objectIds\": [1001, 1002, 1003],\n  \"createdAt\": \"2025-07-10T18:30:38.062Z\",\n  \"updatedAt\": \"2025-07-10T18:30:38.062Z\"\n}"} />
      <h3 id={"create-an-app-install-or-uninstall-event-subscription"}>{"Create an app install or uninstall event subscription"}</h3>
      <p>{"To subscribe to app install or app uninstall events, use your "}<a href={"https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/overview.md#client-credentials"} target="_blank" rel="noopener noreferrer">{"client credentials token"}</a>{" to make a "}<code>{"POST"}</code>{" request to "}<code>{"/webhooks-journal/subscriptions/v4"}</code>{" with the following request body:"}</p>
      <DocCode language="json" code={"{\n  \"subscriptionType\": \"APP_LIFECYCLE_EVENT\",\n  \"eventTypeId\": \"4-1909196\",\n  \"properties\": [\"string\"]\n}"} />
      <p>{"You can then "}<a href={"#webhooks-journal-api"}>{"retrieve journal events"}</a>{" and any app install or uninstall events will be returned in the "}<a href={"#app-install-and-uninstall-event-journal-payloads"}>{"response"}</a>{"."}</p>
      <p>{"Note that the following event type IDs ("}<code>{"eventTypeId"}</code>{") are available based on the event you want to subscribe to:"}</p>
      <ul><li><code>{"4-1909196"}</code>{": App install event"}</li><li><code>{"4-1916193"}</code>{": App uninstall event"}</li></ul>
      <h3 id={"get-all-subscriptions"}>{"Get all subscriptions"}</h3>
      <p>{"To retrieve all subscriptions, authorize the "}<code>{"developer.webhooks_journal.subscriptions.read"}</code>{" scope for your app, then make a "}<code>{"GET"}</code>{" request to "}<code>{"/webhooks-journal/subscriptions/v4"}</code>{"."}</p>
      <p>{"The response will resemble the following:"}</p>
      <DocCode language="json" code={"{\n  \"results\": [\n    {\n      \"id\": 789,\n      \"appId\": 456,\n      \"subscriptionType\": \"OBJECT\",\n      \"objectTypeId\": \"0-1\",\n      \"portalId\": 12345,\n      \"actions\": [\"CREATE\", \"UPDATE\"],\n      \"properties\": [\"email\", \"firstname\", \"lastname\"],\n      \"objectIds\": [],\n      \"associatedObjectTypeIds\": [],\n      \"createdBy\": 999,\n      \"createdAt\": \"2024-01-01T10:00:00Z\",\n      \"updatedAt\": \"2024-01-01T10:00:00Z\",\n      \"deletedAt\": null\n    }\n  ]\n}"} />
      <h3 id={"delete-subscription"}>{"Delete subscription"}</h3>
      <p>{"To delete a specific subscription by its ID, authorize the "}<code>{"developer.webhooks_journal.subscriptions.write"}</code>{" scope for your app, then make a "}<code>{"DELETE"}</code>{" request to "}<code>{"/webhooks-journal/subscriptions/v4/{subscriptionId}"}</code>{". You can retrieve a list of subscriptions by following the steps in the sections above, then use the ID for one of the entries in the response to delete it using this endpoint."}</p>
      <p>{"For example, if the ID of the subscriptions you want to delete is "}<code>{"789"}</code>{", you'd make a "}<code>{"DELETE"}</code>{" request to "}<code>{"https://api.hubapi.com/webhooks-journal/subscriptions/v4/789"}</code>{"."}</p>
      <p>{"A successful request will result in a response of "}<code>{"204 No Content"}</code>{"."}</p>
      <h3 id={"delete-all-subscriptions-for-an-account"}>{"Delete all subscriptions for an account"}</h3>
      <p>{"To delete all subscriptions for a specific Alchemize Technologies account, authorize the "}<code>{"developer.webhooks_journal.subscriptions.write"}</code>{" scope for your app, then make a "}<code>{"DELETE"}</code>{" request to "}<code>{"/webhooks-journal/subscriptions/v4/portals/{portalId}"}</code>{", using the ID of the Alchemize Technologies account as the "}<code>{"portalId"}</code>{" path parameter."}</p>
      <p>{"A successful deletion request will return a response of "}<code>{"204 No Content"}</code>{"."}</p>
      <h2 id={"snapshots-api"}>{"Snapshots API"}</h2>
      <p>{"The Snapshots API allows you to trigger snapshots of CRM objects for specific points in time."}</p>
      <h3 id={"create-crm-object-snapshots"}>{"Create CRM object snapshots"}</h3>
      <p>{"To create snapshots for multiple CRM objects in a single batch request, ensure you've authorized the "}<code>{"developer.webhooks_journal.snapshots.write"}</code>{" scope, then make a "}<code>{"POST"}</code>{" request to "}<code>{"/webhooks-journal/snapshots/v4/crm"}</code>{". In the request body, include the "}<code>{"snapshotRequests"}</code>{" property, which should include the snapshots for the objects you want to update."}</p>
      <p>{"For example, your request body might resemble the following if you wanted to trigger snapshots for two contacts with two different sets of properties."}</p>
      <DocCode language="json" code={"{\n  \"snapshotRequests\": [\n    {\n      \"portalId\": 12345,\n      \"objectId\": 1001,\n      \"objectTypeId\": \"0-1\",\n      \"properties\": [\"email\", \"firstname\", \"lastname\", \"phone\"]\n    },\n    {\n      \"portalId\": 12345,\n      \"objectId\": 1002,\n      \"objectTypeId\": \"0-1\",\n      \"properties\": [\"email\", \"company\"]\n    }\n  ]\n}"} />
      <DocCode language="bash" code={"curl -X POST \\\n  https://api.hubapi.com/webhooks-journal/snapshots/v4/crm \\\n  -H \"Authorization: Bearer YOUR_ACCESS_TOKEN\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"snapshotRequests\": [\n      {\n        \"portalId\": 12345,\n        \"objectId\": 1001,\n        \"objectTypeId\": \"0-1\",\n        \"properties\": [\"email\", \"firstname\", \"lastname\", \"phone\"]\n      },\n      {\n        \"portalId\": 12345,\n        \"objectId\": 1002,\n        \"objectTypeId\": \"0-1\",\n        \"properties\": [\"email\", \"company\"]\n      }\n    ]\n  }'"} />
      <p>{"The available properties for this endpoint are listed in the table below. All fields are required."}</p>
      <div className="ad-table-scroll"><table><thead><tr><th>{"Field"}</th><th>{"Type"}</th><th>{"Description"}</th></tr></thead><tbody><tr><td><code>{"snapshotRequests"}</code></td><td>{"Array"}</td><td>{"A list of snapshot request objects."}</td></tr><tr><td><code>{"portalId"}</code></td><td>{"Number"}</td><td>{"The ID of the Alchemize Technologies account where the object exists."}</td></tr><tr><td><code>{"objectId"}</code></td><td>{"Number"}</td><td>{"The ID of the CRM object to snapshot."}</td></tr><tr><td><code>{"objectTypeId"}</code></td><td>{"String"}</td><td>{"Object type identifier (e.g., \"0-1\" for contacts)."}</td></tr><tr><td><code>{"properties"}</code></td><td>{"Array"}</td><td>{"Array of property names to include in the snapshot."}</td></tr></tbody></table></div>
      <p>{"A successful request will return a response of "}<code>{"204 No Content"}</code>{"."}</p>
      <h2 id={"common-object-type-ids"}>{"Common object type IDs"}</h2>
      <p>{"Here are the standard Alchemize Technologies object type IDs you'll use in API requests:"}</p>
      <div className="ad-table-scroll"><table><thead><tr><th><code>{"objectTypeId"}</code></th><th>{"Object type"}</th></tr></thead><tbody><tr><td><code>{"0-1"}</code></td><td>{"Contacts"}</td></tr><tr><td><code>{"0-2"}</code></td><td>{"Companies"}</td></tr><tr><td><code>{"0-3"}</code></td><td>{"Deals"}</td></tr><tr><td><code>{"0-4"}</code></td><td>{"Engagements"}</td></tr><tr><td><code>{"0-5"}</code></td><td>{"Tickets"}</td></tr><tr><td><code>{"0-7"}</code></td><td>{"Products"}</td></tr><tr><td><code>{"0-8"}</code></td><td>{"Line Items"}</td></tr><tr><td><code>{"0-11"}</code></td><td>{"Conversations"}</td></tr><tr><td><code>{"0-14"}</code></td><td>{"Quotes"}</td></tr><tr><td><code>{"0-15"}</code></td><td>{"Form Submissions"}</td></tr><tr><td><code>{"0-19"}</code></td><td>{"Feedback Submissions"}</td></tr><tr><td><code>{"0-20"}</code></td><td>{"Attributions"}</td></tr><tr><td><code>{"0-27"}</code></td><td>{"Tasks"}</td></tr><tr><td><code>{"0-28"}</code></td><td>{"Forms"}</td></tr><tr><td><code>{"0-45"}</code></td><td>{"Object Lists"}</td></tr></tbody></table></div>
      <DocNotice type="tip"><p><strong>{"Please note:"}</strong>{" object type IDs follow the format "}<code>{"{metaTypeId}-{innerId}"}</code>{". Standard Alchemize Technologies objects use metaTypeId "}<code>{"0"}</code>{", while custom objects use metaTypeId "}<code>{"2"}</code>{"."}</p></DocNotice>
      <h2 id={"event-data-format"}>{"Event data format"}</h2>
      <p>{"When you retrieve journal files from the URLs provided by the webhooks journal API, the files contain JSON events in the following format:"}</p>
      <h3 id={"contact-creation-event-example"}>{"Contact creation event example"}</h3>
      <DocCode language="json" code={"{\n  \"offset\": \"0197f5c0-4d9b-7932-83ec-06d56430c359\",\n  \"journalEvents\": [\n    {\n      \"type\": \"crmObject\",\n      \"portalId\": 123456,\n      \"occurredAt\": \"2025-07-10T19:11:49.524Z\",\n      \"action\": \"CREATE\",\n      \"objectTypeId\": \"0-1\",\n      \"objectId\": 125119015226,\n      \"propertyChanges\": {\n        \"email\": \"jane@example.com\",\n        \"firstname\": \"Jane\"\n      }\n    }\n  ],\n  \"publishedAt\": \"2025-07-10T19:11:50.172Z\"\n}"} />
      <p>{"The "}<code>{"propertyChanges"}</code>{" field of a "}<code>{"CREATE"}</code>{" event only contains the property values set when the object was created. If the subscription's "}<a href={"#create-or-update-subscriptions"}><code>{"properties"}</code></a>{" field lists specific properties, only those properties are included."}</p>
      <h3 id={"contact-update-event-example"}>{"Contact update event example"}</h3>
      <DocCode language="json" code={"{\n  \"offset\": \"0198197a-f0ac-7906-8bfe-a569398704ac\",\n  \"journalEvents\": [\n    {\n      \"type\": \"crmObject\",\n      \"portalId\": 145534986,\n      \"occurredAt\": \"2025-07-17T17:42:23.540Z\",\n      \"action\": \"UPDATE\",\n      \"objectTypeId\": \"2-134027637\",\n      \"objectId\": 11073740016,\n      \"propertyChanges\": {\n        \"pet_name\": \"Scrappy 4\"\n      }\n    }\n  ],\n  \"publishedAt\": \"2025-07-17T17:42:24.173Z\"\n}"} />
      <h3 id={"contact-update-event-example-1"}>{"Contact update event example"}</h3>
      <DocCode language="json" code={"{\n  \"offset\": \"0197f5c0-4d9b-7932-83ec-06d56430c359\",\n  \"journalEvents\": [\n    {\n      \"type\": \"crmObject\",\n      \"portalId\": 123456,\n      \"occurredAt\": \"2025-07-10T19:11:49.524Z\",\n      \"action\": \"UPDATE\",\n      \"objectTypeId\": \"0-1\",\n      \"objectId\": 125119015226,\n      \"propertyChanges\": {\n        \"lastname\": \"smith\"\n      }\n    }\n  ],\n  \"publishedAt\": \"2025-07-10T19:11:50.172Z\"\n}"} />
      <p>{"The "}<code>{"propertyChanges"}</code>{" field of an "}<code>{"UPDATE"}</code>{" event only contains the properties changed in that update, rather than the full record. If the subscription's "}<a href={"#create-or-update-subscriptions"}><code>{"properties"}</code></a>{" field lists specific properties, only those properties are included. Sensitive properties are never included in the "}<code>{"propertyChanges"}</code>{" field, so an update that only changes sensitive properties can arrive with an empty "}<code>{"propertyChanges"}</code>{" object."}</p>
      <h3 id={"association-added-example"}>{"Association added example"}</h3>
      <DocCode language="json" code={"{\n  \"offset\": \"0198199f-f454-7ee4-9766-779433c4864d\",\n  \"journalEvents\": [\n    {\n      \"type\": \"association\",\n      \"portalId\": 145534986,\n      \"occurredAt\": \"2025-07-17T18:22:49.134Z\",\n      \"action\": \"ASSOCIATION_ADDED\",\n      \"fromObjectId\": 11073740013,\n      \"toObjectId\": 11073740016,\n      \"fromObjectTypeId\": \"2-134027637\",\n      \"toObjectTypeId\": \"2-134027637\",\n      \"associationTypeId\": 17,\n      \"associationCategory\": \"USER_DEFINED\",\n      \"isPrimary\": false\n    }\n  ]\n}"} />
      <h3 id={"app-install-and-uninstall-event-journal-payloads"}>{"App install and uninstall event journal payloads"}</h3>
      <p>{"If you "}<a href={"#create-an-app-install-or-uninstall-event-subscription"}>{"subscribe to app install and uninstall events"}</a>{", the corresponding journal events will resemble the following:"}</p>
      <DocCode language="json" code={"{\n  \"offset\": \"01983883-ee94-71df-8c20-9f3cbf039015\",\n  \"journalEvents\": [\n    {\n      \"type\": \"app_lifecycle_event\",\n      \"occurredAt\": \"2025-07-23T18:20:23.719Z\",\n      \"action\": \"APP_INSTALL\",\n      \"portalId\": 123456,\n      \"eventTypeId\": \"4-1909196\",\n      \"properties\": {\n        \"hs_app_id\": 1234567,\n        \"hs_app_install_level\": \"PORTAL\",\n        \"hs_initiating_user_id\": 987654321,\n        \"hs_user_id\": 12345\n      }\n    }\n  ],\n  \"publishedAt\": \"2025-07-23T18:20:27.156Z\"\n}"} />
      <p>{"Note that the following event type IDs ("}<code>{"eventTypeId"}</code>{") are available based on the triggered event:"}</p>
      <ul><li><code>{"4-1909196"}</code>{": App install event"}</li><li><code>{"4-1916193"}</code>{": App uninstall event"}</li></ul>
      <h2 id={"error-handling"}>{"Error handling"}</h2>
      <p>{"The API uses standard HTTP status codes to indicate success or failure:"}</p>
      <h3 id={"success-codes"}>{"Success codes"}</h3>
      <ul><li><code>{"200 OK"}</code>{": request successful"}</li><li><code>{"204 No Content"}</code>{": request successful with no response body"}</li></ul>
      <h3 id={"error-codes"}>{"Error codes"}</h3>
      <ul><li><code>{"400 Bad Request"}</code>{": invalid request parameters"}</li><li><code>{"401 Unauthorized"}</code>{": missing or invalid authentication token"}</li><li><code>{"403 Forbidden"}</code>{": insufficient permissions for the requested operation"}</li><li><code>{"404 Not Found"}</code>{": requested resource not found"}</li><li><code>{"429 Too Many Requests"}</code>{": rate limit exceeded"}</li><li><code>{"500 Internal Server Error"}</code>{": server error, possibly due to an backend issue from Alchemize Technologies"}</li></ul>
      <h3 id={"error-response-format"}>{"Error response format"}</h3>
      <p>{"Error responses include details in the following format:"}</p>
      <DocCode language="json" code={"{\n  \"status\": \"error\",\n  \"message\": \"Invalid subscription type provided\",\n  \"correlationId\": \"550e8400-e29b-41d4-a716-446655440000\",\n  \"category\": \"VALIDATION_ERROR\"\n}"} />
      <h2 id={"rate-limits"}>{"Rate Limits"}</h2>
      <p>{"The following rate limits apply to the webhook journal and v4 management APIs:"}</p>
      <ul><li><strong>{"Journal API:"}</strong>{" 100 requests per second per app"}</li><li><strong>{"Subscriptions API:"}</strong>{" 50 requests per second per app"}</li><li><strong>{"Snapshots API:"}</strong>{" 10 requests per second per app"}</li></ul>
      <p>{"When you exceed rate limits, you'll receive a "}<code>{"429 Too Many Requests"}</code>{" response with a "}<code>{"Retry-After"}</code>{" header indicating when you can retry."}</p>
      <DocNotice type="warning"><p><strong>{"Please note:"}</strong>{" the limits above are subject to change during the current beta period. These rate limits are distinct from the rest of Alchemize Technologies's rate limits outlined "}<a href={"https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines.md"} target="_blank" rel="noopener noreferrer">{"here"}</a>{"."}</p></DocNotice>
      <h2 id={"best-practices"}>{"Best practices"}</h2>
      <p>{"Keep the following best practices when using the webhooks journal API:"}</p>
      <h3 id={"journal-processing"}>{"Journal processing"}</h3>
      <ul><li><strong>{"Sequential Processing:"}</strong>{" Process journal files in chronological order using the offset system"}</li><li><strong>{"Offset Management:"}</strong>{" Always store and use the "}<code>{"currentOffset"}</code>{" from responses for pagination"}</li><li><strong>{"URL Expiration:"}</strong>{" Journal URLs expire after a set time - download files promptly"}</li><li><strong>{"Error Handling:"}</strong>{" Implement exponential backoff for transient errors"}</li></ul>
      <h3 id={"subscription-management"}>{"Subscription management"}</h3>
      <ul><li><strong>{"Specific Filters:"}</strong>{" Use object type and action filters to reduce unnecessary events"}</li><li><strong>{"Property Selection:"}</strong>{" Only subscribe to properties you need to minimize data transfer"}</li><li><strong>{"Batch Operations:"}</strong>{" Group subscription changes when possible"}</li><li><strong>{"Regular Cleanup:"}</strong>{" Remove unused subscriptions to maintain performance"}</li></ul>
      <h3 id={"snapshot-usage"}>{"Snapshot usage"}</h3>
      <ul><li><strong>{"Batch Requests:"}</strong>{" Group multiple snapshot requests into single API calls"}</li><li><strong>{"Property Optimization:"}</strong>{" Only request properties you need for each object"}</li><li><strong>{"Portal Awareness:"}</strong>{" Ensure objects exist in the specified portal before requesting snapshots"}</li><li><strong>{"Timing Considerations:"}</strong>{" Snapshots reflect object state at request time"}</li></ul>
      <h3 id={"error-handling-1"}>{"Error handling"}</h3>
      <ul><li><strong>{"Retry Logic:"}</strong>{" Implement exponential backoff for rate limits and temporary errors"}</li><li><strong>{"Correlation IDs:"}</strong>{" Use correlation IDs from error responses when contacting support"}</li><li><strong>{"Validation:"}</strong>{" Validate request data before sending to reduce error rates"}</li><li><strong>{"Monitoring:"}</strong>{" Monitor API usage and error rates to detect issues early"}</li></ul>
    </AutomationDoc>
  );
}
