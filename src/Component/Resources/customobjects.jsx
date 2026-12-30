import { AutomationDoc, DocCode, DocImage, DocNotice } from "./automationdoclayout.jsx";

const sections = [
  {
    "id": "retrieve-custom-object-records",
    "label": "Retrieve custom object records",
    "level": 2
  },
  {
    "id": "retrieve-all-custom-object-records-or-specific-records-by-id",
    "label": "Retrieve all custom object records or specific records by ID",
    "level": 3
  },
  {
    "id": "retrieve-custom-object-records-based-on-criteria",
    "label": "Retrieve custom object records based on criteria",
    "level": 3
  },
  {
    "id": "create-custom-object-records",
    "label": "Create custom object records",
    "level": 2
  },
  {
    "id": "properties",
    "label": "Properties",
    "level": 3
  },
  {
    "id": "associations",
    "label": "Associations",
    "level": 3
  },
  {
    "id": "update-custom-object-records",
    "label": "Update custom object records",
    "level": 2
  },
  {
    "id": "upsert-records",
    "label": "Upsert records",
    "level": 2
  },
  {
    "id": "merge-custom-object-records",
    "label": "Merge custom object records",
    "level": 2
  },
  {
    "id": "update-custom-object-record-associations",
    "label": "Update custom object record associations",
    "level": 2
  },
  {
    "id": "pin-an-activity-on-a-custom-object-record",
    "label": "Pin an activity on a custom object record",
    "level": 2
  },
  {
    "id": "delete-custom-object-records",
    "label": "Delete custom object records",
    "level": 2
  },
  {
    "id": "limits",
    "label": "Limits",
    "level": 2
  }
];

export default function CustomObjects() {
  return (
    <AutomationDoc active="customobjects" title="Custom object records API guide" description="Alchemize Technologies custom objects allow organizations to represent and organize data based on unique business requirements. Create and update custom object records with the custom objects API." sections={sections}>
      <blockquote><details className="ad-accordion"><summary>{"Supported products"}</summary><p>The supplied reference contains this section label, but not its expanded contents. Consult the original documentation.</p></details></blockquote>
      <blockquote><details className="ad-accordion"><summary>{"Required Scopes"}</summary><p>The supplied reference contains this section label, but not its expanded contents. Consult the original documentation.</p></details></blockquote>
      <p>{"Once you've defined a custom object, use the objects API to create and manage the custom object's records."}</p>
      <p>{"Learn how to define custom objects with the "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/schemas/guide"} target="_blank" rel="noopener noreferrer">{"schemas API"}</a>{" or "}<a href={"https://knowledge.hubspot.com/object-settings/create-custom-objects#create-a-custom-object"} target="_blank" rel="noopener noreferrer">{"within Alchemize Technologies"}</a>{"."}</p>
      <h2 id={"retrieve-custom-object-records"}>{"Retrieve custom object records"}</h2>
      <p>{"You can retrieve custom object records individually or in batches. Use the objects API to "}<a href={"#retrieve-all-custom-object-records-or-specific-records-by-id"}>{"retrieve all custom object records"}</a>{" or retrieve "}<a href={"#retrieve-all-custom-object-records-or-specific-records-by-id"}>{"specific custom object records by unique identifier values"}</a>{". To "}<a href={"#retrieve-custom-object-records-based-on-criteria"}>{"retrieve custom object records based on specific criteria"}</a>{", use the CRM search API."}</p>
      <h3 id={"retrieve-all-custom-object-records-or-specific-records-by-id"}>{"Retrieve all custom object records or specific records by ID"}</h3>
      <ul><li>{"To retrieve an individual custom object record, make a "}<code>{"GET"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/{recordId}"}</code>{"."}</li><li>{"To request a list of all a custom object's records, make a "}<code>{"GET"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}"}</code>{"."}</li><li>{"To retrieve a batch of specific custom object records by record ID or a "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/properties/guide.md#create-unique-identifier-properties"} target="_blank" rel="noopener noreferrer">{"custom unique identifier property"}</a>{", make a "}<code>{"POST"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/batch/read"}</code>{" and include the "}<code>{"id"}</code>{" values of records in the request body."}</li></ul>
      <p>{"For these endpoints, you can include the following query parameters in the request URL:"}</p>
      <div className="ad-table-scroll"><table><thead><tr><th>{"Parameter"}</th><th>{"Description"}</th></tr></thead><tbody><tr><td><code>{"properties"}</code></td><td>{"A comma-separated list of the properties to be returned in the response. If the requested record doesn't have a value for a property, it will not appear in the response."}</td></tr><tr><td><code>{"propertiesWithHistory"}</code></td><td>{"A comma separated list of the current and historical properties to be returned in the response. If the requested record doesn't have a value for a property, it will not appear in the response."}</td></tr><tr><td><code>{"associations"}</code></td><td>{"A comma-separated list of objects to retrieve associated IDs for. Any specified associations that don't exist will not be returned in the response. Learn more about the "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/associations/associate-records/guide.md"} target="_blank" rel="noopener noreferrer">{"associations API"}</a>{" and "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/schemas/guide"} target="_blank" rel="noopener noreferrer">{"defining associations for custom objects with the schemas API."}</a>{" "}<strong>{"Note"}</strong>{": this parameter is not supported in the batch read endpoint. Learn more about "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/associations/associate-records/guide.md"} target="_blank" rel="noopener noreferrer">{"batch reading associations with the associations API"}</a>{"."}</td></tr><tr><td><code>{"idProperty"}</code></td><td>{"Indicates the unique identifier property used to identify records. You only need to use this parameter if retrieving by a "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/properties/guide.md#create-unique-identifier-properties"} target="_blank" rel="noopener noreferrer">{"custom unique identifier property"}</a>{"."}</td></tr></tbody></table></div>
      <p>{"For example, for a custom object Cars ("}<code>{"objectTypeId"}</code>{"= "}<code>{"2-3465404"}</code>{"), to retrieve a car record with the owner's name, make a "}<code>{"GET"}</code>{" request to "}<code>{"/crm/v3/objects/2-3465404/{carId}?properties=owner"}</code>{" and your response would look similar to the following:"}</p>
      <DocCode language="json" code={"{\n  \"id\": \"65059681027\",\n  \"properties\": {\n    \"hs_createdate\": \"2024-11-20T20:12:09.236Z\",\n    \"hs_lastmodifieddate\": \"2024-11-20T20:12:10.610Z\",\n    \"owner\": \"John Smith\",\n    \"hs_object_id\": \"65059681027\"\n  },\n  \"createdAt\": \"2024-11-20T20:12:09.236Z\",\n  \"updatedAt\": \"2024-11-20T20:12:10.610Z\",\n  \"archived\": false\n}"} />
      <p>{"To retrieve a batch of car records, your request could look like either of the following:"}</p>
      <DocCode language="json" code={"{\n  \"properties\": [\"owner\", \"model\"],\n  \"inputs\": [\n    {\n      \"id\": \"7891023\"\n    },\n    {\n      \"id\": \"987654\"\n    }\n  ]\n}"} />
      <DocCode language="json" code={"{\n  \"properties\": [\"owner\", \"model\"],\n  \"idProperty\": \"VIN\",\n  \"inputs\": [\n    {\n      \"id\": \"3GTU2MEH7JG290400\"\n    },\n    {\n      \"id\": \"1FDYF7TX8MD923255\"\n    }\n  ]\n}"} />
      <p>{"You can retrieve up to 100 custom object records in a batch request."}</p>
      <ul><li>{"To retrieve a specific number of records under 100, add a value to the "}<code>{"limit"}</code>{" parameter. For example, you would use "}<code>{"?limit=50"}</code>{" to retrieve 50 records."}</li><li>{"To retrieve additional records in subsequent requests (i.e., the records after the limit was reached in your request), include the "}<code>{"after"}</code>{" parameter with the "}<code>{"after"}</code>{" value returned from the previous request. This value is the Record ID of the next record. For example, "}<code>{"?after=123456"}</code>{"."}</li></ul>
      <p>{"For example, to retrieve 50 car records, your request URL would be "}<code>{"GET"}</code>{" "}<code>{"/crm/v3/objects/2-3465404?limit=50"}</code>{". In your response, under the "}<code>{"paging"}</code>{" object below the list of returned cars, the "}<code>{"after"}</code>{" value is the "}<code>{"id"}</code>{" of the next car that would’ve been returned. To request 50 more cars, starting with the next returned value, make a "}<code>{"GET"}</code>{" request to "}<code>{"/crm/v3/objects/2-3465404?limit=50&after={id}"}</code>{"."}</p>
      <p>{"The "}<code>{"after"}</code>{" field is highlighted in the example response below:"}</p>
      <DocCode language="json" code={"{\n   \"results\":[\n      {\n         \"id\":\"4388553737\",\n         \"properties\":{\n            \"hs_createdate\":\"2022-12-08T19:43:14.857Z\",\n            \"hs_lastmodifieddate\":\"2024-08-06T14:50:43.773Z\",\n            \"hs_object_id\":\"4388553737\"\n         },\n         \"createdAt\":\"2022-12-08T19:43:14.857Z\",\n         \"updatedAt\":\"2024-08-06T14:50:43.773Z\",\n         \"archived\":false,\n         \"url\":\"https://app.hubspot.com/contacts/{HubID}/record/2-3465404/4388553737\"\n      },\n      {\n         \"id\":\"5712789257\",\n         \"properties\":{\n            \"hs_createdate\":\"2023-03-27T18:47:16.490Z\",\n            \"hs_lastmodifieddate\":\"2023-03-27T18:47:16.490Z\",\n            \"hs_object_id\":\"5712789257\"\n         },\n         \"createdAt\":\"2023-03-27T18:47:16.490Z\",\n         \"updatedAt\":\"2023-03-27T18:47:16.490Z\",\n         \"archived\":false,\n         \"url\":\"https://app.hubspot.com/contacts/{HubID}/record/2-3465404/5712789257\"\n      }\n   ],\n   \"paging\":{\n      \"next\":{\n         \"after\":\"5712789258\",\n         \"link\":\"https://api.hubapi.com/crm/v3/objects/2-3465404?limit=2&after=5712789258\"\n      }\n   }\n}"} />
      <h3 id={"retrieve-custom-object-records-based-on-criteria"}>{"Retrieve custom object records based on criteria"}</h3>
      <p>{"To include filters that retrieve custom object records based on specific criteria, use the "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/search-the-crm.md#filter-search-results"} target="_blank" rel="noopener noreferrer">{"CRM search API"}</a>{". The "}<code>{"id"}</code>{" values of returned records can then be used to manage records via the objects API endpoints."}</p>
      <p>{"For example, to retrieve all 2026 cars with a listing price over $50,000, you'd make a "}<code>{"POST"}</code>{" request to "}<code>{"/crm/v3/objects/2-3465404/search"}</code>{", and your request would look like the following:"}</p>
      <DocCode language="json" code={"{\n    \"filterGroups\":[\n      {\n        \"filters\":[\n          {\n            \"propertyName\": \"year\",\n            \"operator\": \"EQ\",\n            \"value\": \"2026\"\n          },\n          {\n            \"propertyName\": \"price\",\n            \"operator\": \"GT\",\n            \"value\": \"50000\"\n          }\n        ]\n      }\n    ]\n  }"} />
      <h2 id={"create-custom-object-records"}>{"Create custom object records"}</h2>
      <ul><li>{"To create a record for a custom object, make a "}<code>{"POST"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}"}</code>{"."}</li><li>{"To create multiple records, make a "}<code>{"POST"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/batch/create"}</code>{"."}</li></ul>
      <p>{"In your request, include data for each record in a "}<code>{"properties"}</code>{" object. You can also add an "}<code>{"associations"}</code>{" object to associate your new record with existing records (e.g., companies, deals), or activities (e.g., meetings, notes)."}</p>
      <DocNotice type="note"><p>{"If you want to create and update records at the same time, learn how to "}<a href={"#upsert-records"}>{"upsert records"}</a>{" below."}</p></DocNotice>
      <h3 id={"properties"}>{"Properties"}</h3>
      <p>{"Record details are stored in properties. To view all available properties for a custom object, you can retrieve a list of your account's properties by making a "}<code>{"GET"}</code>{" request to "}<code>{"/crm/v3/properties/{objectTypeId}"}</code>{". The "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/custom-objects/guide.md#properties"} target="_blank" rel="noopener noreferrer">{"required properties"}</a>{" for a custom object are specified in the object's "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/schemas/guide"} target="_blank" rel="noopener noreferrer">{"schema"}</a>{"."}</p>
      <p>{"Learn more about the "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/properties/guide.md"} target="_blank" rel="noopener noreferrer">{"properties API"}</a>{" and "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/properties/guide.md#update-or-clear-a-property-s-values"} target="_blank" rel="noopener noreferrer">{"how to format property values."}</a></p>
      <p>{"For example, to create a new car record without associations, your request may look similar to the following:"}</p>
      <DocCode language="json" code={"{\n  \"properties\": {\n    \"VIN\": \"1FT8W3A68HEC69514\",\n    \"year\": \"2026\",\n    \"make\": \"BMW\",\n    \"model\": \"X1\",\n    \"price\": \"51000\"\n  }\n}"} />
      <p>{"For example, to create multiple cars without associations, your request may look similar to the following:"}</p>
      <DocCode language="json" code={"{\n  \"inputs\": [\n    {\n      \"properties\": {\n        \"VIN\": \"1FT8W3A68HEC69514\",\n        \"year\": \"2017\",\n        \"make\": \"Ford\",\n        \"model\": \"F-350 SD\"\n      }\n    },\n    {\n      \"properties\": {\n        \"VIN\": \"19UNC1B07LY000049\",\n        \"year\": \"2020\",\n        \"make\": \"Acura\",\n        \"model\": \"NSX\"\n      }\n    }\n  ]\n}"} />
      <h3 id={"associations"}>{"Associations"}</h3>
      <p>{"When creating a new custom object record, you can also associate it with "}<a href={"https://knowledge.hubspot.com/records/associate-records"} target="_blank" rel="noopener noreferrer">{"existing records"}</a>{" or "}<a href={"https://knowledge.hubspot.com/records/associate-activities-with-records"} target="_blank" rel="noopener noreferrer">{"activities"}</a>{" by including an "}<code>{"associations"}</code>{" object. For custom objects, you must "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/schemas/guide"} target="_blank" rel="noopener noreferrer">{"define the association type"}</a>{" with the desired object before associating their records."}</p>
      <p>{"In the "}<code>{"associations"}</code>{" object, include the following:"}</p>
      <div className="ad-table-scroll"><table><thead><tr><th>{"Parameter"}</th><th>{"Description"}</th></tr></thead><tbody><tr><td><code>{"to"}</code></td><td>{"The record or activity you want to associate with the custom object record, specified by its unique "}<code>{"id"}</code>{" value."}</td></tr><tr><td><code>{"types"}</code></td><td>{"The type of the association between the custom object record and the record/activity. Include the "}<code>{"associationCategory"}</code>{" and "}<code>{"associationTypeId"}</code>{". Retrieve the value for the custom object's association types via the "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/associations/associate-records/guide.md#retrieve-association-types"} target="_blank" rel="noopener noreferrer">{"associations API"}</a>{"."}</td></tr></tbody></table></div>
      <p>{"For example, to create a new car and associate it with an existing contact and ticket, your request would look like the following:"}</p>
      <DocCode language="json" code={"{\n  \"properties\": {\n    \"VIN\": \"1FT8W3A68HEC69514\",\n    \"year\": \"2017\",\n    \"make\": \"Ford\",\n    \"model\": \"F-350 SD\"\n  },\n  \"associations\": [\n    {\n      \"to\": {\n        \"id\": 123456\n      },\n      \"types\": [\n        {\n          \"associationCategory\": \"USER_DEFINED\",\n          \"associationTypeId\": 1\n        }\n      ]\n    },\n    {\n      \"to\": {\n        \"id\": 556677\n      },\n      \"types\": [\n        {\n          \"associationCategory\": \"USER_DEFINED\",\n          \"associationTypeId\": 13\n        }\n      ]\n    }\n  ]\n}"} />
      <p>{"For example, to create multiple cars and associate them with existing deals and meetings, your request would look similar to the following:"}</p>
      <DocNotice type="note"><p>{"For batch create actions, you can enable multi-status errors which tell you which records were successfully created and which were not. Learn more about "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/using-object-apis.md#multi-status-errors-for-batch-create-requests"} target="_blank" rel="noopener noreferrer">{"setting up multi-status error handling"}</a>{"."}</p></DocNotice>
      <DocCode language="json" code={"{\n  \"inputs\": [\n    {\n      \"associations\": [\n        {\n          \"types\": [\n            {\n              \"associationCategory\": \"USER_DEFINED\",\n              \"associationTypeId\": 6\n            }\n          ],\n          \"to\": {\n            \"id\": \"23125848331\"\n          }\n        },\n        {\n          \"types\": [\n            {\n              \"associationCategory\": \"Alchemize Technologies_DEFINED\",\n              \"associationTypeId\": 21\n            }\n          ],\n          \"to\": {\n            \"id\": \"65059681027\"\n          }\n        }\n      ],\n      \"properties\": {\n        \"VIN\": \"1FT8W3A68HEC69514\",\n        \"year\": \"2017\",\n        \"make\": \"Ford\",\n        \"model\": \"F-350 SD\"\n      }\n    },\n    {\n      \"associations\": [\n        {\n          \"types\": [\n            {\n              \"associationCategory\": \"Alchemize Technologies_DEFINED\",\n              \"associationTypeId\": 6\n            }\n          ],\n          \"to\": {\n            \"id\": \"23125848331\"\n          }\n        },\n        {\n          \"types\": [\n            {\n              \"associationCategory\": \"Alchemize Technologies_DEFINED\",\n              \"associationTypeId\": 21\n            }\n          ],\n          \"to\": {\n            \"id\": \"65059681027\"\n          }\n        }\n      ],\n      \"properties\": {\n        \"VIN\": \"19UNC1B07LY000049\",\n        \"year\": \"2020\",\n        \"make\": \"Acura\",\n        \"model\": \"NSX\"\n      }\n    }\n  ]\n}"} />
      <h2 id={"update-custom-object-records"}>{"Update custom object records"}</h2>
      <p>{"You can update custom object records individually or in batches. For existing records, the Record ID is a default "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/understanding-the-crm.md#unique-identifiers-and-record-ids"} target="_blank" rel="noopener noreferrer">{"unique value"}</a>{" that you can use to update the record via API, but you can also identify records using the "}<code>{"idProperty"}</code>{" parameter with a "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/properties/guide.md#create-unique-identifier-properties"} target="_blank" rel="noopener noreferrer">{"custom unique identifier property"}</a>{". If you want to create and update records at the same time, learn how to "}<a href={"#upsert-records"}>{"upsert records"}</a>{"."}</p>
      <ul><li>{"To update an individual custom object record, make a "}<code>{"PATCH"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/{recordId}"}</code>{", and include the data you want to update."}</li><li>{"To update multiple custom object records, make a "}<code>{"POST"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/batch/update"}</code>{". In the request body, include an array with the identifiers for the records and the properties you want to update."}</li></ul>
      <p>{"For example, to update a car, your request would look similar to the following:"}</p>
      <DocCode language="json" code={"{\n  \"properties\": {\n    \"price\": \"45000\",\n    \"dealership\": \"Mountain Mazda\"\n  }\n}"} />
      <h2 id={"upsert-records"}>{"Upsert records"}</h2>
      <p>{"You can also batch create and update custom object records at the same time using the upsert endpoint. For this endpoint, you can use a "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/properties/guide.md#create-unique-identifier-properties"} target="_blank" rel="noopener noreferrer">{"custom unique identifier property"}</a>{". Following the request, if the records already exist, they'll be updated and if the records don't exist, they'll be created."}</p>
      <p>{"To upsert records, make a "}<code>{"POST"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/batch/upsert"}</code>{". In your request body, include the "}<code>{"idProperty"}</code>{" parameter to identify the unique identifier property you're using. Include that property's value as the "}<code>{"id"}</code>{" ​and add the other properties you want to set or update."}</p>
      <p>{"For example, to upsert cars to set the "}<code>{"price"}</code>{" property using "}<code>{"VIN"}</code>{" as the identifier, your request would look similar to the following:"}</p>
      <DocCode language="json" code={"{\n  \"inputs\": [\n    {\n      \"properties\": {\n        \"price\": \"4000\"\n      },\n      \"id\": \"1D7HU18Z42S598204\",\n      \"idProperty\": \"VIN\"\n    },\n    {\n      \"properties\": {\n        \"price\": \"50000\"\n      },\n      \"id\": \"1FDWF7DX3GDA03952\",\n      \"idProperty\": \"VIN\"\n    },\n    {\n      \"properties\": {\n        \"price\": \"8000\"\n      },\n      \"id\": \"WA1JMDFE6AD006604\",\n      \"idProperty\": \"VIN\"\n    }\n  ]\n}"} />
      <h2 id={"merge-custom-object-records"}>{"Merge custom object records"}</h2>
      <p>{"To merge two custom object records, make a "}<code>{"POST"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/merge"}</code>{". The remaining record combines activities, associations, and most property values from both records. For example, merge duplicate custom object records to preserve historical context and consolidate their activity timelines. Learn more about "}<a href={"https://knowledge.hubspot.com/records/merge-records#what-happens-when-i-merge-records"} target="_blank" rel="noopener noreferrer">{"what happens when you merge Alchemize Technologies records"}</a>{"."}</p>
      <p>{"Include the following in your request body:"}</p>
      <div className="ad-table-scroll"><table><thead><tr><th>{"Field"}</th><th>{"Description"}</th></tr></thead><tbody><tr><td><code>{"objectIdToMerge"}</code></td><td>{"The record ID to merge with the primary record."}</td></tr><tr><td><code>{"primaryObjectId"}</code></td><td>{"The record ID of the primary record, which is the record that will remain after the merge."}</td></tr></tbody></table></div>
      <p>{"For example, to merge the record "}<code>{"45678"}</code>{" into the record "}<code>{"12345"}</code>{", your request would look like:"}</p>
      <DocCode language="json" code={"{\n  \"objectIdToMerge\": \"45678\",\n  \"primaryObjectId\": \"12345\"\n}"} />
      <p>{"In a successful merge response, the "}<code>{"id"}</code>{" is the record ID of the merged record."}</p>
      <p>{"If you read or update a record using the ID of a record that was merged into another, the request resolves to the record that remains after the merge, and the response returns that record under its own ID. In a batch update, if you include both the merged-away ID and the remaining record's ID, only the first input is applied. A "}<code>{"VALIDATION_ERROR"}</code>{" is returned for each additional input that targets the same record."}</p>
      <DocNotice type="warning"><p><strong>{"Please note:"}</strong>{" if an account is enrolled in the "}<a href={"https://app.hubspot.com/l/product-updates/?rollout=318895"} target="_blank" rel="noopener noreferrer"><em>{"Primary ID Preservation for Merged Records"}</em>{" public beta"}</a>{", the primary (i.e., the remaining record after a merge) record's Record ID value ("}<code>{"primaryObjectId"}</code>{") is preserved instead of generating a new one. Once enrolled, this behavior applies to all merges, including "}<a href={"https://knowledge.hubspot.com/records/merge-records"} target="_blank" rel="noopener noreferrer">{"in Alchemize Technologies"}</a>{" and all versions of the API."}</p></DocNotice>
      <h2 id={"update-custom-object-record-associations"}>{"Update custom object record associations"}</h2>
      <p>{"Once custom object records are created, you can update their associations using the "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/associations/associate-records/guide.md"} target="_blank" rel="noopener noreferrer">{"associations API"}</a>{". For custom objects, you must "}<a href={"https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/schemas/guide"} target="_blank" rel="noopener noreferrer">{"define the association type"}</a>{" with the desired object before you can associate their records."}</p>
      <ul><li>{"To associate a custom object record with other records or an activity, make a "}<code>{"PUT"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/{fromRecordId}/associations/{toObjectTypeId}/{toRecordId}/{associationTypeId}"}</code>{"."}</li><li>{"To remove an association between a custom object record and a record or activity, make a "}<code>{"DELETE"}</code>{" request to the following URL: "}<code>{"/crm/v3/objects/{objectTypeId}/{fromRecordId}/associations/{toObjectTypeId}/{toRecordId}/{associationTypeId}"}</code>{"."}</li></ul>
      <DocNotice type="note"><p>{"To retrieve the "}<code>{"associationTypeId"}</code>{" values, make a "}<code>{"GET"}</code>{" request to "}<code>{"/crm/v4/associations/{fromObjectTypeId}/{toObjectTypeId}/labels"}</code>{"."}</p></DocNotice>
      <h2 id={"pin-an-activity-on-a-custom-object-record"}>{"Pin an activity on a custom object record"}</h2>
      <p>{"You can "}<a href={"https://knowledge.hubspot.com/records/pin-an-activity-on-a-record"} target="_blank" rel="noopener noreferrer">{"pin an activity"}</a>{" on a custom object record by including the "}<code>{"hs_pinned_engagement_id"}</code>{" field in your create, update, or upsert request. In the field, include the "}<code>{"id"}</code>{" of the activity to pin, which can be retrieved by making a "}<code>{"GET"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/{recordId}"}</code>{" for calls, communications, emails, meetings, notes, postal mail, or tasks. You can pin one activity per record, and the activity must already be associated with the record prior to pinning."}</p>
      <p>{"For example, to set or update an existing car's pinned activity, your request could look like:"}</p>
      <DocCode language="json" code={"{\n  \"properties\": {\n    \"hs_pinned_engagement_id\": 123456789\n  }\n}"} />
      <p>{"To create a new car, associate it with an activity, and pin that activity, you request would look like:"}</p>
      <DocCode language="json" code={"{\n  \"properties\": {\n    \"VIN\": \"19UNC1B07LY000049\",\n    \"year\": \"2020\",\n    \"make\": \"Acura\",\n    \"model\": \"NSX\"\n  },\n  \"associations\": [\n    {\n      \"to\": {\n        \"id\": 123456789\n      },\n      \"types\": [\n        {\n          \"associationCategory\": \"Alchemize Technologies_DEFINED\",\n          \"associationTypeId\": 14\n        }\n      ]\n    }\n  ]\n}"} />
      <h2 id={"delete-custom-object-records"}>{"Delete custom object records"}</h2>
      <p>{"You can delete custom object records individually or in batches, which will add the record to the recycling bin in Alchemize Technologies. You can "}<a href={"https://knowledge.hubspot.com/records/restore-deleted-records"} target="_blank" rel="noopener noreferrer">{"restore the record within Alchemize Technologies"}</a>{" for up to 90 days after deletion."}</p>
      <ul><li>{"To delete an individual custom object record by its record ID, make a "}<code>{"DELETE"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/{recordId}"}</code>{"."}</li><li>{"To delete multiple custom object records, make a "}<code>{"POST"}</code>{" request to "}<code>{"/crm/v3/objects/{objectTypeId}/batch/archive"}</code>{" and include the record ID values as the "}<code>{"id"}</code>{" inputs in your request body."}</li></ul>
      <p>{"For example, to delete multiple cars, your request would look like:"}</p>
      <DocCode language="json" code={"{\n  \"inputs\": [\n    {\n      \"id\": \"123456\"\n    },\n    {\n      \"id\": \"7891011\"\n    },\n    {\n      \"id\": \"12123434\"\n    }\n  ]\n}"} />
      <h2 id={"limits"}>{"Limits"}</h2>
      <p>{"Object API batch endpoints are limited to 100 inputs per request. For example, create or retrieve up to 100 cars per request."}</p>
    </AutomationDoc>
  );
}
