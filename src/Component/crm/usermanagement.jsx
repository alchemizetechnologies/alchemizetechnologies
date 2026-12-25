import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const intro = [
  "Permissions define how users can work within HubSpot tools they have access to through their seat. Super Admins can set user permissions to control what users can view, create, edit, or delete in an account. For example, you can give a sales rep permission to communicate only with contacts they own, while allowing a sales manager to communicate with all contacts.",
  "You can also limit edit access to properties and assign content access for specific users.",
  "Learn more about user permissions by joining a small group coaching session",
  "Permissions required Super Admin or users with Add and edit users permissions are required to customize permissions."
];
const sections = [
  {
    "title": "CRM",
    "lines": [
      "On the CRM tab, set permissions for CRM objects and tools.",
      "To manage user permissions for your conversations inbox, review the documentation on how to create a conversations inbox."
    ]
  },
  {
    "title": "CRM objects",
    "lines": [
      "The following CRM objects and activities have customizable permissions:",
      "Contacts",
      "Companies",
      "Deals",
      "Leads",
      "Orders",
      "Carts",
      "Tickets",
      "Tasks",
      "CRM emails",
      "Meetings",
      "Calls",
      "Notes",
      "Custom objects",
      "To customize which objects or activities the user can create, view, edit, and delete, click the object (e.g. Contacts, Companies, etc.) to expand the section.",
      "HubSpot CRM permissions for 'Contacts' object, expanded to show View, Edit, and Delete dropdown menus and toggles.",
      "Depending on the object, you can select from the following permissions:",
      "View: click the dropdown menu to control the set of objects or activities the user can view.",
      "The options are All [objects], Their team's [Objects], and Their [Objects]. These options will not be available for order and cart CRM objects. When managing permissions for orders and carts, you can configure permissions for users to view or restrict all records only.",
      "When selecting Their team's [Objects] or Their [Objects], you can select the Unassigned checkbox to allow the user to view unassigned records or activities.",
      "Users with Their [Objects] permissions will only see their assigned records on index pages, in the segments tool, and in reports.",
      "Edit: click the dropdown menu to control the set of objects or activities the user can edit. Users with Edit access can also merge records (BETA).",
      "The options are All [objects], Their team's [Objects], Their [Objects], and None. These options will not be available for order and cart CRM objects. When managing permissions for orders and carts, you can configure permissions for users to edit or restrict all records only.",
      "When selecting Their team's [Objects] or Their [Objects], you can select the Unassigned checkbox to allow the user to edit unassigned records or activities.",
      "Create: toggle the create switch on to control the set of objects the user can create (including importing).",
      "Please note: the Create permission specifically controls the user's ability to create new records. It does not apply to records that are created through other HubSpot tools or integrations, such as via workflows, form submissions, inbox conversations, email tracking or logging, and Salesforce imports.",
      "Delete: click the dropdown menu to control the set of objects or activities the user can delete.",
      "The options are All [objects], Their team's [Objects], Their [Objects], and None.",
      "When selecting Their team's [Objects] or Their [Objects], you can select the Unassigned checkbox to allow the user to delete unassigned records or activities.",
      "Merge (contacts, companies, deals, tickets, and custom objects): click the dropdown menu to control the set of objects the user can merge.",
      "The options are All [objects], Their team's [Objects], Their [Objects], and None.",
      "When selecting Their team's [Objects] or Their [Objects], you can select the Unassigned checkbox to allow the user to merge unassigned records.",
      "Please note:",
      "To delete a single record or multiple records in bulk from an object's index page, users will need bulk delete permissions.",
      "View permissions are not the same as a View-only Seat. Learn more about the different seat types and what they give a user access to.",
      "Users with Edit permissions can delete activities on a record. You must remove their Edit permissions if you don't want them to have this ability.",
      "Users with View permissions can still create notes or tasks on records of that object. Users must have Communicate permissions to edit notes or tasks on those records, associate activities with other records, or create other activities, such as emails, calls, and meetings.",
      "Ownership permissions are based on the default owner properties and custom HubSpot user field type properties. Users who are set as the owner with either type of property have owner access to the record. Users with [Objects] their team owns permissions can access records owned by any members of their assigned teams."
    ]
  },
  {
    "title": "CRM Tools",
    "lines": [
      "Customize access to bulk actions, property settings, and the workflows tool.",
      "Communicate: click the dropdown menu to control the contacts, companies, deals, tickets, tasks, and individual custom objects a user can log an email, call, or meeting to, as well as associate these activities with other records.",
      "The options are All records, Records their team owns, Records they own, and None.",
      "When selecting Records their team owns or Records they own, select the Unassigned checkbox to allow the user to communicate with unassigned contacts and companies.",
      "This permission setting only applies to CRM emails, not marketing emails. Learn more about setting permissions for marketing emails.",
      "Bulk delete: toggle the Bulk delete switch on to let the user bulk delete contacts, companies, deals, tickets, and tasks. This would allow the user to delete contacts from within a segment or in a board view, for example. Users without this permission can still delete contacts, company, deals, tickets, and tasks from individual records if they have the Edit permission for that CRM object. Users with this permission can also delete leads in the prospecting workspace.",
      "Import: toggle the Import switch on to let the user import CRM records in bulk or one at a time in your HubSpot account.",
      "Export: toggle the Export switch on to let the user export CRM records and reports from your HubSpot account.",
      "Export without approval: toggle the Export without approval switch on to let the user s export CRM records from your account without approval.",
      "Approve exports: toggle the Approve exports switch on to let the user approve exports by other users.",
      "Edit customer tasks: toggle the Edit customer tasks switch on to let the user view, edit, and delete tasks assigned to contacts.",
      "Edit associations: toggle the Edit associations switch on to let the user add, edit, and delete associations and association labels on existing records. To change associations when working in a record, the user will also need Edit access for record, but edit access isn't needed for the records being associated to that record.",
      "Please note: users without this permission can still add associations when they manually create a record using the create form (e.g., when creating contacts).",
      "Enrich records: toggle the Enrich records switch on to let the user update record properties and add companies from buyer intent with enrichment data from HubSpot.",
      "Custom views (Professional and Enterprise only): toggle the Custom views switch on to let users create, edit, and delete custom views in the inbox.",
      "Create CRM views: toggle the Create CRM views switch on to allow the user to create new views on CRM index pages for contacts, companies, deals, and other CRM objects. By default, all users have permission to create views. Toggle the switch off to prevent the user from creating or cloning views while still allowing them to use existing views.",
      "Customize record page layout: toggle the Customize record page layout switch on to let the user update the content and appearance of the record layout."
    ]
  },
  {
    "title": "Marketing",
    "lines": [
      "On the Marketing tab, set permissions for marketing publishing tools.",
      "Brand settings: toggle the Brand settings switch on to give the user access to view or edit brand identity (including brand kits) and brand voice.",
      "View: toggle the View switch on to let the user view brand settings, but not create or edit them.",
      "Edit: toggle the Edit switch on to let the user create and edit brand kits and brand voice.",
      "Segments (previously Lists): toggle the Segments switch on to give the user access to the segments tool.",
      "View: toggle the View switch on to let the user view segments, but not create or edit them.",
      "Edit: toggle the Edit switch on to let the user create and edit segments. To add records to a static segment, a user also needs Edit access for contacts and companies.",
      "Forms: toggle the Forms switch on to let the user access the forms tool.",
      "View: toggle the View switch on to let the user view forms and form submission data.",
      "Edit: toggle the Edit switch on to let the user create, edit, publish, and delete forms.",
      "Please note:",
      "To create and connect a support form to a channel, a user must have the Account Access permission.",
      "To edit a form's follow-up email, a user must have the Marketing Email Publish permission.",
      "Delete form submissions: toggle this switch on to let the user delete submissions on individual forms. To turn this permission on, the user needs access to edit forms first.",
      "Files: toggle the Files switch on to let the user view, edit, and delete files in the files tool. Within the files tool, you can also limit access to individual files, folders, or subfolders to specific users and teams.",
      "View: the user will be able to review existing files. The user will not be able to edit existing file details.",
      "Edit: the user will be able to upload new files, review existing files, and edit file details. However, the user will not be able to delete files. Learn more about managing your file details.",
      "Delete: the user will be able to upload new files, review existing files, edit file details, and delete files. Learn more about deleting and restoring files.",
      "No access: if none of the options are turned on, the user will not have access to the files tool, and will not be able to review, edit, or delete existing files. However, users will still see the Files option in the navigation bar and have access to the file picker in other editors.",
      "Marketing Access: toggle the Marketing Access switch on to let the user access marketing tools, such as the email tool or opting contacts out of marketing emails. This also lets the user access Website activity on contact records. With Marketing Access switched on, you can turn on more specific marketing tool permissions."
    ]
  },
  {
    "title": "Marketing tools",
    "lines": [
      "Ads: toggle the Ads switch on to give the user access to the ads tool.",
      "View: toggle the View switch on to let the user view ad account activity.",
      "Publish: toggle the Publish switch on to let the user connect accounts from supported ad networks.",
      "Campaigns: toggle the Campaigns switch on to give the user access to campaigns.",
      "View: toggle the View switch on to let the user view campaigns.",
      "Publish: toggle the Publish switch on to let the user manage campaigns and assets.",
      "Marketing email: toggle the Marketing email switch on to give the user access to marketing emails.",
      "View: toggle the View switch on to let the user view marketing emails, but not edit or publish them.",
      "Edit: toggle the Edit switch on to let the user create emails, delete emails, edit the default values for email personalization, and send test emails. However, they cannot send marketing emails to contacts or save emails for automation to use in workflows.",
      "Publish: toggle the Publish switch on to let the user publish, send marketing emails, and save emails to use in workflows.",
      "Please note:",
      "A user must have at least View access to unbounce a contact.",
      "A user must have at least View access and Website settings permission to configure email footer and styling settings.",
      "To publish resubscription emails, a user must have the Website settings permission.",
      "CTA: toggle the CTA switch on to give the user access to CTAs.",
      "View: toggle the View switch on to let the user view CTAs.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete CTAs.",
      "Publish: toggle the Publish switch on to let the user publish CTAs.",
      "Please note: to create CTAs (legacy) a user must have Edit or Publish access for Blog, Email, Landing pages, or Website pages.",
      "SMS: toggle the SMS switch on to give the user access to SMS.",
      "View: toggle the View switch on to let the user view SMS messages in your account.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete SMS messages in your account.",
      "Publish: toggle the Publish switch on to let the user publish and send SMS messages in your account.",
      "Lead Scoring: toggle the Lead Scoring switch on to let the user view and create scores for your marketing leads.",
      "View: toggle the View switch on to let the user view lead scores in your account.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete lead scores in your account.",
      "Buyer Intent: toggle the Buyer Intent switch on to give the user access to configure settings in buyer intent such as target markets, intent criteria, intent recommendations, auto-add, and email digests. Users will also need this permission to create and edit saved views in buyer intent.",
      "View: toggle the View switch on to let the user view buyer intent content in your account.",
      "Edit: toggle the Edit switch on to let the user edit buyer intent content in your account.",
      "Social: toggle the Social switch on to give the user access to social posts.",
      "Publish: click the dropdown menu to control the social accounts the user can publish to. Users with All accessible accounts, Their connected accounts, or Draft only social permissions can see all shared social accounts in social monitoring, publishing, and reports, as well as any social accounts they connected.",
      "All accessible accounts: the user can publish to social accounts they connected, or to any shared social accounts. The user can also configure social settings.",
      "Their connected accounts: the user can only publish to social accounts they connected.",
      "Draft only (Marketing Hub Enterprise only): the user cannot publish to any social accounts, but can create draft social posts in social accounts they connected or any shared social accounts.",
      "None: the user has no access to the social tool, which will not appear in the navigation menu when they are logged in.",
      "Approve: toggle the Approve switch on to let the user approve requests to publish social posts."
    ]
  },
  {
    "title": "Website tools",
    "lines": [
      "Blog: toggle the Blog switch on to give the user access to blog content.",
      "View: toggle the View switch on to let the user view blog content.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete blog content, as well as create and edit blog authors. However, they cannot publish new posts or update live posts.",
      "Manage private content: toggle the Manage private content switch on to let the user publish private blog posts.",
      "Publish: toggle the Publish switch on to let the user publish and update blog content.",
      "Please note: to view the SEO tool, a user must have at least View access to Email, Blog, Landing pages, or Website pages. To make updates to the SEO tool, a user must have at least Edit access to Email, Blog, Landing Pages, or Website pages, or have access to Website settings.",
      "Podcasts: toggle the Podcasts switch on to give the user access to podcasts.",
      "View: toggle the View switch on to let the user view podcast content.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete podcast content. However, they cannot create new podcast episodes or update live podcast episodes.",
      "Publish: toggle the Publish switch on to let the user publish and update podcast content.",
      "Case Studies: toggle the Case Studies switch on to give the user access to case studies.",
      "View: toggle the View switch on to let the user view case studies.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete case studies",
      "Publish: toggle the Publish switch on to let the user publish and update podcast content.",
      "Landing pages: toggle the Landing pages switch on to give the user access to landing pages.",
      "View: toggle the View switch on to let the user view landing page content.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete landing page content. However, they cannot create new pages or update live pages.",
      "Manage private content: toggle the Manage private content switch on to let the user publish private landing pages.",
      "Publish: toggle the Publish switch on to let the user publish and update landing page content.",
      "Website pages: toggle the Website pages switch on to give the user access to website pages.",
      "View: toggle the View switch on to let the user view landing website page content.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete website page content. However, they cannot create new pages or update live pages.",
      "Manage private content: toggle the Manage private content switch on to let the user publish private website pages.",
      "Publish: toggle the Publish switch on to let the user publish and update website page content.",
      "Content Remix: toggle the Content Remix switch on to give the user access to the content remix tools.",
      "View: toggle the View switch on to let the user review existing content remixes.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete content remixes and remixed content.",
      "HubDB (Content Hub only): toggle the HubDB switch on to give the user access to HubDB table customization settings. You must turn on HubDB table settings to create, clone, and delete tables.",
      "View: toggle the View switch on to let the user see data within the table rows and export data. However, they cannot add additional data.",
      "Edit: toggle the Edit switch on to let the user add rows to a table, clone locked rows, import data, and export data.",
      "Publish: toggle the Publish switch on to let the user add new rows, edit existing rows, and delete rows from a table.",
      "Content embed: toggle the Content embed switch on to give the user access to create and manage content embeds.",
      "View: toggle the View switch on to let the user view content embeds.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete content embeds.",
      "Publish: toggle the Publish switch on to let the user publish and update content embeds.",
      "URL Redirects: toggle the URL Redirects switch on to give the user access to URL redirects.",
      "View: toggle the View switch on to let the user view redirected URLs.",
      "Publish: toggle the Edit switch on to let the user create, edit, and delete URL redirects",
      "Design tools: toggle the Design tools switch on to let the user edit templates and modules. Users with this permission can also access the template marketplace and save marketing emails as templates.",
      "Content staging: toggle the Content staging switch on to let the user access the content staging tool.",
      "Please note: it's recommended to also give a user Global content settings and Website Settings permissions if they'll need to edit global web assets and blog/website settings."
    ]
  },
  {
    "title": "Approvals",
    "lines": [
      "Customize permissions to approve content publishing. Approvals must be turned on for each tool.",
      "Approve marketing emails: toggle the switch on to let the user approve requests to publish marketing emails.",
      "Approve blog posts: toggle the switch on to let users approve requests to publish blog posts.",
      "Approve landing pages: toggle the switch on to let users approve requests to publish landing pages.",
      "Approve website pages: toggle the switch on to let users approve request to publish website pages."
    ]
  },
  {
    "title": "Sales",
    "lines": [
      "On the Sales tab, set more granular permissions and restrictions for sales tools such as the prospecting agent, sales templates, and meeting scheduling pages. You can also assign sales seats."
    ]
  },
  {
    "title": "Prospecting agent",
    "lines": [
      "Prospecting agent assignment: toggle the switch on to let users assign contacts and companies to the prospecting agent for monitoring and outreach. This permission is also required for users to be assigned as senders when configuring automations in prospecting agent.",
      "Prospecting agent admin: toggle the switch on to let users configure the prospecting agent, including creation, modification, and deletion of selling profiles."
    ]
  },
  {
    "title": "Sales access",
    "lines": [
      "Sales Access: toggle the Sales Access switch on to let the user access sales templates, snippets, documents, calling, and the meetings tool. With the switch on, more granular permissions will appear for HubSpot's sales tools.",
      "Templates: toggle the Templates switch on to let the user create, edit, and delete templates. Users with assigned Sales Hub and Service Hub paid seats that do not have permission to create and edit templates will still be able to view and send templates.",
      "Documents: toggle the Documents switch on to let the user upload and manage sales documents.",
      "Meeting scheduling pages: toggle the Meeting scheduling pages switch on to let the user create, edit, and delete scheduling pages for other users. A user must also have Personal email access toggled on.",
      "Please note:",
      "Once you toggle on Sales Access, the permissions listed below will be dependent on the subscription tier of your seat.",
      "If you've assigned all of your paid seats, you can click Purchase another user to upgrade a user. Learn more about managing paid Sales Hub users.",
      "Forecast: customize View and Edit access to the sales forecast tool. Updating forecast permissions in Sales will also update permissions in Service.",
      "Users with Forecast they own permissions can only view their own forecasts.",
      "Users with Forecast their team owns permissions can see their own forecasts as well as their teammates within that team.",
      "Playbooks: customize View, Edit, and Publish access to the sales playbook tool. Updating forecast permissions in Sales will also update permissions in Service.",
      "Sequences: toggle the Sequences switch on to give users access to sequences.",
      "View: toggle the View switch on to let the user view sequences.",
      "Edit: toggle the Edit switch on to let the user create and edit sequences.",
      "Delete: toggle the Delete switch on to let the user delete sequences.",
      "Manage private content: toggle the Manage private content switch on to let the user view, edit, and delete private sequences.",
      "Bulk enroll sequences: toggle the Bulk enroll sequences switch on to let users bulk enroll multiple contacts at the same time into a sequence.",
      "View connected record data: toggle the View connected record data to give users access to view data from connected account(s) when using multi-account management."
    ]
  },
  {
    "title": "Revenue",
    "lines": [
      "On the Revenue tab, set permissions for products, line items, quotes, quote templates, payments, contracts, credit memos, invoices, payment links, and subscriptions."
    ]
  },
  {
    "title": "Product and pricing information",
    "lines": [
      "Create custom line items: toggle the switch on to let the user create line items from a deal record or quote when using the line item editor. If using the API to create custom line items, this doesn't apply.",
      "Products: toggle the Products switch on to give the user access to the product library.",
      "View: toggle the View switch on to let the user view products in the product library.",
      "Edit: toggle the Edit switch on to let the user edit products in the product library.",
      "Delete: toggle the Delete switch on to let the user delete products in the product library."
    ]
  },
  {
    "title": "Quoting",
    "lines": [
      "Quotes:",
      "Approve quotes: toggle the switch on to let users approve quotes.",
      "Manage quote templates: toggle the switch on to let users manage quote templates for quotes or legacy quotes."
    ]
  },
  {
    "title": "Payments",
    "lines": [
      "Manage payments and subscriptions: toggle the switch on to let the user view transaction history, download reports, send receipts, issue refunds for payments, and cancel subscriptions.",
      "Manage payment links: toggle the switch on to let the user manage one-time and recurring payment links."
    ]
  },
  {
    "title": "Billing and adjustments",
    "lines": [
      "Contracts: toggle the Contracts switch on to give the user access to contracts.",
      "View: click the dropdown menu to select which contracts the user can view. The options are All contracts, Their team's contracts, and Their contracts.",
      "Create: toggle the Create switch on to allow the user to create contracts.",
      "Edit: click the dropdown menu to control the set of contracts the user can edit. The options are All contracts, Their team's contracts, and Their contracts.",
      "Delete: click the dropdown menu to control the set of contracts the user can delete. The options are All contracts, Their team's contracts, and Their contracts.",
      "Credit memos: toggle the Credit memos switch on to give the user access to credit memos.",
      "View: toggle the View switch on to let the user view credit memos.",
      "Edit: toggle the Edit switch on to let the user edit credit memos.",
      "Invoices: toggle the Invoices switch on to give the user access to the invoices.",
      "View: click the dropdown menu to select which invoices the user can view. The options are All invoices, Their team's invoices, and Their invoices. Select the unassigned checkbox to allow the user to also view unassigned invoices.",
      "Edit: click the dropdown menu to control the set of invoices the user can edit. The options are All invoices, Their team's invoices, Their invoices, and None. Select the unassigned checkbox to allow the user to also edit unassigned invoices.",
      "Delete: click the dropdown menu to control the set of invoices the user can delete. The options are All invoices, Their team's invoices, Their invoices, and None. Select the unassigned checkbox to allow the user to also delete unassigned invoices.",
      "Subscriptions: toggle the Subscriptions switch on to give the user access to the subscriptions.",
      "View: toggle the View switch on to let the user view subscriptions.",
      "Edit: toggle the Edit switch on to let the user edit subscriptions.",
      "Delete: toggle the Delete switch on to let the user delete subscriptions."
    ]
  },
  {
    "title": "Service",
    "lines": [
      "On the Service tab, set more granular permissions and restrictions for service tools such as feedback surveys and knowledge base articles, as well as assign paid Service Hub seats.",
      "Service Access: toggle the Service Access switch on to let the user access feedback surveys, knowledge base articles, templates, and the meeting tool. With the switch on, more granular permissions will appear for HubSpot's service tools.",
      "Feedback surveys: toggle the Feedback surveys switch on to give the user access to feedback surveys.",
      "View: toggle the View switch on to let the user view feedback surveys.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete feedback surveys.",
      "Knowledge base settings: toggle the Knowledge base settings switch on to give the user Publish access to the knowledge base tool. When this switch is toggled on, the Knowledge base articles switch and the associated switches are automatically turned on.",
      "Knowledge base articles: toggle the Knowledge base articles switch on to give the user edit access to knowledge base articles. Users will need knowledge base settings access to create knowledge base articles.",
      "Edit: toggle the Edit switch on to let the user edit knowledge base articles.",
      "Manage private content: toggle the Manage private content switch on to let the user publish private knowledge base articles.",
      "Publish: toggle the Publish switch on to let the user publish and update knowledge base articles.",
      "Approve: toggle the Approve switch on to let the user approve knowledge base articles.",
      "Templates: toggle the Templates switch on to let the user create, edit, and delete templates. Users with assigned Sales Hub and Service Hub paid seats that do not have permission to create and edit templates will still be able to view and send templates.",
      "Meeting scheduling pages: toggle the Meeting scheduling pages switch on to let the user create, edit, and delete scheduling pages for other users. A user must also have Personal email access toggled on.",
      "Please note:",
      "The permissions listed below will be dependent on the subscription tier of your seat.",
      "If you've assigned all of your paid seats, you can click Purchase another user to upgrade a user. Learn more about managing paid Service Hub users.",
      "Forecast: customize View and Edit access to the forecast tool. Updating forecast permissions in Service will also update permissions in Sales.",
      "Users with Forecasts they own permissions can only view their own forecasts.",
      "Users with Forecasts their team owns permissions can see their own forecasts as well as their teammates within that team.",
      "Playbooks: customize View, Edit, and Publish access to the service playbook tool. Updating forecast permissions in Service will also update permissions in Sales.",
      "Sequences: toggle the Sequences switch on to let users create sequences.",
      "View: toggle the View switch on to let the user view sequences.",
      "Edit: toggle the Edit switch on to let the user create and edit sequences.",
      "Delete: toggle the Delete switch on to let the user delete sequences.",
      "Manage private content: toggle the Manage private content switch on to let the user view, edit, and delete private sequences.",
      "Bulk enroll sequences: toggle the Bulk enroll sequences switch on to let users bulk enroll multiple contacts at the same time into a sequence.",
      "View connected record data: toggle the View connected record data to give users access to view data from connected accounts when using multi-account management.",
      "Manage Customer Success Settings: toggle the Manage Customer Success Settings switch on to create shared views, pin reports for all users, and create or edit customer health scores.",
      "Edit workforce management: toggle the Edit workforce management switch on allow users to edit the availability status, working hours, out of office hours, and capacity limits of other users from the workforce management tool in help desk."
    ]
  },
  {
    "title": "Data Management",
    "lines": [
      "Data Studio: toggle the Data Studio switch on to give the user access to the data studio tool.",
      "View: toggle the View switch on to let user view the datasets without making changes. They can also activate datasets for reporting.",
      "Edit: toggle the Edit switch on to let the user edit datasets and activate them for only reporting.",
      "Use: Toggle the Edit switch on to let the user use datasets for activations that use HubSpot Credits - (i.e, workflows, list, sync to CRM, and trade).",
      "Data quality tool access: toggle the Data quality tool access switch on to give the user access to the data quality tools.",
      "Data enrichment access: toggle the Data enrichment access switch on to give the user access to enriching records and add companies from buyer intent.",
      "Data Agent access: toggle the Data Agent switch on to give the user access to the data agent tools and smart properties."
    ]
  },
  {
    "title": "Automation",
    "lines": [
      "Workflows: toggle the Workflows switch on to give the user access to workflows.",
      "View: toggle the View switch on to let the user view workflows.",
      "Edit: toggle the Edit switch on to let the user create, edit, and delete workflows. To toggle on this setting, the user must have the View permissions turned on as well.",
      "Publish: toggle the Publish switch on to let the user publish workflows. To toggle on this setting, the user must have the View and Edit permission turned on as well.",
      "Enroll: toggle the Enroll switch on to let the user manually enroll records.",
      "Users with Enroll permission only can enroll records into workflows from CRM cards or any record index pages.",
      "Users with both View and Enroll permissions can enroll records directly from workflows. Learn more about manually enrolling records in workflows.",
      "If a user has Edit but no Enroll permission, they will not be able to enroll records, even when editing the workflow. The option to enroll records that currently meet the enrollment criteria after editing a trigger on a workflow, or when turning on a workflow will not appear.",
      "Delete: toggle the Delete switch on to let the user delete workflows. The user must have the Edit permission turned on as well.",
      "Chatflows: toggle the Chatflows switch on to let the user create, edit, and publish chatflows in your HubSpot account."
    ]
  },
  {
    "title": "Reporting",
    "lines": [
      "On the Reporting tab, you can give the user the permissions to create, edit, and view dashboards, reports, and analytics tools. If turned off, the user won't see Reports in the navigation menu when they are logged in.",
      "Goals: toggle the Goals switch on to let users view, create, and edit goals. Click the View and Edit dropdown menus to control the level of access users have to view, create, and edit goals. Users must have an assigned seat to be assigned goals.",
      "Data quality tools access: toggle the Data quality tools access switch on to let non-Super Admin users access the data quality command center to monitor and clean data quality issues.",
      "Reports Access: toggle the Reports Access switch on to let the user access reporting tools, including dashboards, reports, and analytics tools. With the switch on, more granular permissions will appear for HubSpot's reporting tools.",
      "Dashboard, reports, and analytics: toggle the Dashboard, reports, and analytics switch on to let the user access reporting tools",
      "View: lets the user view dashboards, reports, and analytics tools. This is selected by default when the Reports access switch is toggled on.",
      "Edit: lets the user edit dashboards, reports, and analytics tools that they have access to. This will be selected if you grant permission to the user to create and own.",
      "Create/own: lets the user create and own dashboards and reports.",
      "Admin: toggle the Admin switch on to let the user create any report or dashboard. This permission also gives access to all analytics tools and will override any settings in the Reports permission tab.",
      "Marketing reports: toggle the Marketing reports switch on to let users access marketing reports in HubSpot's analytics tools. This includes traffic analytics, page performance, competitors, tracking URL builder, events (Marketing Hub Enterprise only), and reports settings.",
      "Multi-Account reports access: toggle the Multi-Account reports switch on to let users view reports containing data from multiple HubSpot accounts. This includes access to the data that's surfaced in these reports. Learn more about multi-account reports.",
      "If the user doesn't exist in the other accounts, they'll have view-only access to data that's surfaced in the report.",
      "If the user exists in the other accounts in the report, the data they can view in the report is determined by their permissions within each of those accounts.",
      "Custom events: toggle the Custom Events switch on to let users view, edit, and delete custom events data."
    ]
  },
  {
    "title": "AI features",
    "lines": [
      "On the AI features tab, give users permissions to use Breeze Assistant and create and activate agents and assistants.",
      "Breeze Assistant: toggle the Breeze Assistant switch on to allow users to chat with Breeze Assistant.",
      "Breeze Assistant Admin: toggle the Breeze Assistant Admin switch on to allow users to view and delete saved prompts for all Breeze Assistant users.",
      "Agent Builder: toggle the Agent Builder switch on to allow users to create, edit, and activate agents and assistants, as well as tools and knowledge vaults.",
      "Customer agent editor: toggle the Customer agent editor switch on to allow users to create, edit, and manage customer agent configurations. Users must have a paid seat to be assigned this permission."
    ]
  },
  {
    "title": "Account",
    "lines": [
      "On the Account tab, you can set more granular permissions for account administration."
    ]
  },
  {
    "title": "Settings access",
    "lines": [
      "Modify billing and change name on contract: toggle the Modify billing and change name on contract switch on to let the user view the account information, company information, transactions, and important documents. The user will also need this permission to buy new paid seats and assign paid seats in the account. The user will also need this permission to pause the prospecting agent.",
      "Marketing contacts access: toggle the Marketing contacts access switch on to let the user set contacts as marketing contacts or non-marketing contacts.",
      "Personal email access: toggle the Personal email access switch on to let the user connect their individual work email to send and track 1:1 emails from the CRM, to access Meeting scheduling pages, and to connect their calendar to HubSpot. Once they connect their inbox, they'll also be able to use the HubSpot Sales extension.",
      "App Marketplace access: toggle the App Marketplace access switch on to let the user install apps from the HubSpot Marketplace and third-party websites. Certain integrations will still require specific permissions.",
      "App Marketplace Uninstall access: toggle the App Marketplace Uninstall access switch on to let the user uninstall apps.",
      "Template Marketplace access: toggle the Template Marketplace access switch on to let the user install modules and templates from the HubSpot Marketplace.",
      "Permanently delete contacts: toggle the Permanently delete contacts switch on to let the user permanently delete contact records. To delete contacts, the user will also need the contact delete permission on the CRM tab.",
      "Edit property settings: toggle the Edit property settings switch on to let the user create, edit, and manage access to object properties. This permission will also give the user access to create and edit pipelines or stages.",
      "Custom data translations: toggle the Custom data translations switch on to let the user turn on custom translations, export a file with translations keys, and import translations.",
      "Subscription Type settings: toggle the Subscription Type settings switch on to let the user create, edit, and manage subscription types.",
      "HubDB table settings: toggle the HubDB table settings switch on to let the user configure table settings and create, clone, unpublish, or delete HubDB tables.",
      "Global content and theme settings: toggle the Global content and theme settings switch on to let the user edit global content and themes for website content.",
      "Website settings: toggle the Website settings switch on to let the user edit website settings. This will also give the user the ability to update the SEO tool and manage the email account settings.",
      "Knowledge base settings: toggle the Knowledge base settings switch on to let the user edit the knowledge base settings. This permission will also give the user Publish access to the knowledge base tool by default.",
      "Customer Portal settings: toggle the Customer Portal settings switch on to let the user edit the customer portal settings. This permission will also give the user Publish access to the customer portal tool by default.",
      "Domain settings: toggle the Domain settings switch on to let the user connect and edit domains.",
      "Developer tools access: toggle the Developer tools access switch on to let the user access and manage developer features, including: app management, developer projects, development sandboxes, standard sandboxes, personal access keys for CLI authentication, and developer test accounts.",
      "Please note:",
      "While the Developer tools access permission enables access to these tools, a developer will still require additional permissions depending on what they're building. For example, a developer would need Create custom line items permission if they're building a private app that will create line items for invoicing.",
      "If you had previously set a developer as a Super Admin and want to migrate them to the new developer permissions, it's recommended to start with the Developer permission template. The template will include a set of permissions that are commonly needed when developing on HubSpot beyond access to the developer tools.",
      "User table access: toggle the User table access switch on to let the user view the user table in their HubSpot account settings.",
      "Please note: if the User table access switch is off, users will still be able to view users elsewhere in their HubSpot account (e.g., when reassigning a contact to another owner).",
      "Audit log access: toggle the Audit log access switch on to let the user access audit logs.",
      "Availability Management: toggle the Availability Management switch on to let the user edit team member availability.",
      "Security Center access: toggle the Security Center access switch on to allow users to manage security health.",
      "Please note:",
      "Even if access to specific assets has been restricted to certain teams or users, Super Admins still have the ability to view them.",
      "Assets, such as templates, sequences, documents, and playbooks, can only be viewed by Super Admins, and the teams and users who have access. Super Admins also need a a paid Sales or Service Hub Professional or Enterprise seat to view sequences and playbooks.",
      "A CMS Hub or Marketing Hub Enterprise subscription is required to limit access to blog posts and pages by teams."
    ]
  },
  {
    "title": "User & account access",
    "lines": [
      "Account Access: toggle the Account Access switch on to let users access the ability to manage user settings for your account. Users with this permission can view any conversations inbox in the account, but can't take actions in the inbox, such as replying to a thread, unless they are added as a team member. They can, however, reply to inbox emails directly from the record.",
      "Add and edit users: toggle the Add and edit users switch on to let a user add new users, deactivate, or remove existing users from your account. You need Modify billing permissions to assign paid seats. You won't be able to assign permissions you don't have.",
      "Add and edit teams: toggle the Add and edit teams switch on to let users organize users into different groups that you can use to control access, filter reports, and more.",
      "Limit access by teams: toggle the Limit access by teams switch on to let users share assets with other users. Users with this permission have access to all assets no matter what team they're on.",
      "Presets: toggle the Presets switch on to let users configure users and teams within your account to choose defaults like home screen, dashboard, and language.",
      "Edit account defaults: toggle the Edit account defaults switch on to let users set your account's name, branding, new user defaults, language, time zone, data privacy settings, and default date and number format. If you're in a Professional or Enterprise account and are using multiple currencies, you have to be a Super Admin to edit the account's default currency.",
      "Please note: you must be a Super Admin to access private apps.",
      "If you have a Marketing Hub subscription, an in-app banner will appear when you've reached 98% of your Marketing Contacts tier limit. To remove this banner, you must turn off Modify billing and change name on contract permissions."
    ]
  },
  {
    "title": "Super Admin",
    "lines": [
      "Super Admin permissions give access to all the account tools and settings detailed in this article, except for paid Sales Hub or Service Hub features, which require a Sales or Service seat.",
      "If you have a paid subscription, Super Admins must have a Core, Sales, or Service seat.",
      "Super Admins can also create and manage scheduling pages for the other users in the account. Super Admin permission sets aren't modifiable.",
      "If you remove a user as a Super Admin, their level of access will be altered depending on what new permissions they are assigned.",
      "Only a Super Admin can set another user as a super admin.",
      "Only a Super Admin can access the Communications index page.",
      "Please note: the key difference between a Super Admin and a user with all permissions assigned is that Super Admin can do virtually anything in the account; users with all permissions but not Super Admin status may not be able to control features that are outside of the scope of the permissions panel.",
      "If a Super Admin is required to complete a task or process, it’s recommended to have an existing Super Admin complete the task instead of updating an individual user's permissions. To set a user as a Super Admin:",
      "In your HubSpot account, click the  settings icon in the top navigation bar.",
      "In the left sidebar menu, navigate to Users & Teams.",
      "In the user table, hover over the user record. Then click the Actions dropdown menu for the user, and select Make Super Admin.",
      "HubSpot user table 'Actions' dropdown, with the 'Make Super Admin' option ready for selection to elevate user privileges."
    ]
  },
  {
    "title": "Partner Admin",
    "lines": [
      "Partner Admin permissions can only be granted to HubSpot Solutions Partner employees working in your account. Partner admins have similar access to Super Admins. Review the differences in the table below:",
      "__TABLE__",
      "In addition, Partner Admins do not have access to the following features:",
      "SCIM user provisioning through Okta.",
      "Authorization for apps that can create, update, or delete users",
      "Migration to other data centers",
      "Learn how to set a HubSpot Solutions Partner employee as a Partner Admin."
    ]
  },
  {
    "title": "Partner account",
    "lines": [
      "On the Partner Program tab, you can give a user access to partner tools in your HubSpot account and designate them as a Partner employee in client portals. By default, all new users in a partner account won't be given access to partner tools until the Partner tools switch is toggled on.",
      "Partner Admin: toggle the Partner Admin switch on to let verified Partner employees manage your account and add or edit other Partner employees. This permission requires a Partner Seat which is only available to external Partner employees who are managing your account.",
      "Partner Client object: toggle the Partner Client object switch on to let the user access your HubSpot clients data and collaborate with HubSpot.",
      "View: let the user view your HubSpot clients data.",
      "Edit: let he user edit your HubSpot clients data.",
      "Partner Services Object: toggle the Partner Services Object switch on to let the user access your HubSpot client service data and collaborate with HubSpot.",
      "View: let the user view your HubSpot client service data.",
      "Edit: let the user edit your HubSpot client service data.",
      "Partner tools: toggle the Partner tools switch on to give the user access to partner tools.",
      "Partner dashboard: toggle the Partner dashboard switch on to give the user access to view and manage the partner dashboard.",
      "Partner commission access: toggle the Partner commission access switch on to let the user access payment information in the Partner Commission App.",
      "Client access manager: toggle the Client access manager switch on to let the user manage your employees' client account access from one place.",
      "Solutions directory: toggle the Solutions Directory switch on to give the user Edit access to the directory.",
      "Partner Portability: if you're opted into the Partner Portability beta, toggle the Partner Portability switch on to give the user the ability to copy assets to client accounts."
    ]
  }
];
const slug = title => "um-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const crmObjects = new Set(["Contacts", "Companies", "Deals", "Leads", "Orders", "Carts", "Tickets", "Tasks", "CRM emails", "Meetings", "Calls", "Notes", "Custom objects"]);
function SectionLines({ section }) {
  const lines = section.lines;
  return lines.map((text, i) => {
    if (section.title === "CRM objects" && crmObjects.has(text)) {
      if (i > 0 && crmObjects.has(lines[i - 1])) return null;
      const objects = [];
      for (let j = i; j < lines.length && crmObjects.has(lines[j]); j++) objects.push(lines[j]);
      return <ul className="um-object-list" key={i}>{objects.map(object => <li key={object}>{object}</li>)}</ul>;
    }
    return <Line key={i} text={text} />;
  });
}
const mainHeadings = ["CRM", "Marketing", "Sales", "Revenue", "Service", "Data Management", "Automation", "Reporting", "AI features", "Account", "Super Admin", "Partner Admin", "Partner account"];

const tocHeadings = ["Service", "Data Management", "Automation", "Reporting", "AI features", "Super Admin", "Partner Admin", "Partner account"];

function Comparison() {
  const rows = [
    ["Elevated account access", "Yes", "Yes", "Edit access for all CRM objects, subscriptions, and applications; targeted partner admin permissions."],
    ["Full admin privileges", "Yes", "No", "Add and remove super admins; manage billing and financial transactions."],
    ["Paid Sales Hub or Service Hub features", "No", "Yes", "Partner Admins do not need a paid Sales Hub or Service Hub seat to access these features."],
    ["Multi-account management features", "No", "Yes", ""]
  ];
  return <div className="um-table-wrap"><table><thead><tr>{["Permission", "Super Admin", "Partner Admin", "Available features"].map(x => <th key={x}>{x}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row[0]}>{row.map((cell,i) => <td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>;
}
function Line({ text }) {
  if (text === "__TABLE__") return <Comparison />;
  if (text.startsWith("HubSpot CRM permissions for") || text.startsWith("HubSpot user table 'Actions'")) return <figure className="um-figure"><div className="um-image" role="img" aria-label={text} /><figcaption>{text}</figcaption></figure>;
  if (/^Please note:|^Permissions required/.test(text)) return <aside className="um-note">{text}</aside>;
  const colon = text.indexOf(":");
  if (colon > 0 && colon < 85) return <p><strong>{text.slice(0,colon+1)}</strong>{text.slice(colon+1)}</p>;
  return <p>{text}</p>;
}
export default function UserManagement() {
  const [query,setQuery] = useState("");
  const [index,setIndex] = useState(-1);
  const [active,setActive] = useState("");
  const [feedback,setFeedback] = useState("");
  const [notice,setNotice] = useState("");
  const matches = query.trim() ? sections.filter(s => [s.title,...s.lines].join(" ").toLowerCase().includes(query.trim().toLowerCase())) : [];
  useEffect(() => { window.scrollTo(0,0); }, []);
  useEffect(() => { if (!notice) return; const close = e => { if(e.key === "Escape") setNotice(""); }; window.addEventListener("keydown",close); return () => window.removeEventListener("keydown",close); }, [notice]);
  const jump = title => { setActive(title); document.getElementById(slug(title))?.scrollIntoView({behavior:"smooth"}); };
  const move = delta => { if(!matches.length) return; const next = index < 0 ? (delta > 0 ? 0 : matches.length - 1) : (index + delta + matches.length) % matches.length; setIndex(next); jump(matches[next].title); };
  const unavailable = name => setNotice(name + ": this destination has not been connected yet.");
  const search = e => { setQuery(e.target.value); setIndex(-1); };
  return <div className="um-page">
    <a className="um-skip" href="#um-main">Skip to content</a>
    <header className="um-header">
      <div className="um-wrap um-topbar">
        <select aria-label="Select a language" onChange={e => { if(e.target.value !== "English") unavailable("Translation"); }}><option value="English">English : Select a language</option><option>Deutsch</option><option>Español</option><option>Français</option><option>Português</option><option>日本語</option></select>
        <form onSubmit={e => {e.preventDefault(); if(matches.length) { setIndex(0); jump(matches[0].title); }}}><input type="search" aria-label="Search the Knowledge Base" placeholder="Search the Knowledge Base" value={query} onChange={search}/><button type="submit">Search</button></form>
        <Link to="/datatraining">Go to my account</Link><button className="um-outline" onClick={() => window.location.assign("/demo")}>Get a demo</button><button className="um-primary" onClick={() => window.location.assign("/signup")}>Get started free</button>
      </div>
      <nav className="um-wrap um-nav" aria-label="Knowledge Base navigation"><Link className="um-logo" to="/">Alchemize</Link><strong>Knowledge Base</strong><div><button onClick={() => unavailable("Help Center")}>Help Center</button><a href="#um-main">Documentation</a><Link to="/datatraining">Training</Link><button onClick={() => unavailable("Community")}>Community</button><Link to="/increaseproductivity">Blogs</Link></div></nav>
    </header>
    <aside className="um-banner"><strong>Upcoming support closure (ET): </strong>On Tuesday, December 8th, our phone support will be closed from 7:00 AM to 7:00 PM in observance of a regional holiday. However, our Chat and Email will remain available. Premium Support subscribers will continue to have 24/7 access to all support channels.</aside>
    <nav className="um-wrap um-breadcrumb" aria-label="Breadcrumb"><Link to="/fullyintegratedsmartcrm">Knowledge Base</Link><span aria-hidden="true">›</span><span>Account &amp; Setup</span><span aria-hidden="true">›</span><span>User Management</span><span aria-hidden="true">›</span><span aria-current="page">HubSpot user permissions guide</span></nav>
    <main id="um-main" className="um-wrap um-layout">
      <article className="um-article">
        <h1>HubSpot user permissions guide</h1><p className="um-muted">Last updated: December 2, 2026</p>
        <div className="um-subscription">Available with any of the following subscriptions, except where noted:<strong>✓ All products and plans</strong></div>
        {intro.map((text,i) => <Line key={i} text={text}/>)}
        {sections.map(s => <section key={s.title} id={slug(s.title)} className={matches.includes(s) ? "um-match" : ""}>{mainHeadings.includes(s.title) ? <h2>{s.title}</h2> : <h3>{s.title}</h3>}<SectionLines section={s} /></section>)}
        <div className="um-feedback"><h3>Was this article helpful?</h3>{["Yes","No"].map(x => <button key={x} aria-pressed={feedback===x} onClick={() => setFeedback(x)}>{x}</button>)}{feedback && <p role="status">Feedback selected locally: {feedback}. No feedback has been submitted.</p>}<small>This form is used for documentation feedback only. Learn how to get help with HubSpot.</small></div>
      </article>
      <aside className="um-sidebar"><h3>Search this article</h3><input type="search" value={query} onChange={search} placeholder="Search this article" aria-label="Search this article"/><div className="um-search-controls"><span>{matches.length ? index+1 : 0} / {matches.length}</span><button disabled={!matches.length} onClick={() => move(-1)} aria-label="Previous result">↑</button><button disabled={!matches.length} onClick={() => move(1)} aria-label="Next result">↓</button></div>{query && !matches.length && <p>No matching sections found.</p>}<h3>Table of contents</h3><nav aria-label="Table of contents">{sections.filter(s => tocHeadings.includes(s.title)).map(s => <button key={s.title} className={active===s.title ? "um-active" : ""} onClick={() => jump(s.title)}>{s.title}</button>)}</nav></aside>
    </main>
    <section className="um-related"><h2>Related content</h2><p>New to HubSpot? Use these guides to get started.</p><div className="um-wrap um-cards"><Link to="/fullyintegratedsmartcrm">Fully Integrated Smart CRM →</Link><Link to="/user-permissions">User Permissions →</Link><Link to="/whatdatasync">Data Sync guide →</Link></div><Link className="um-back" to="/fullyintegratedsmartcrm">← Back to Smart CRM</Link></section>
    <footer className="um-footer"><Link to="/">Alchemize</Link><p>Copyright © {new Date().getFullYear()} Alchemize Technologies.</p>{["Legal Stuff","Privacy Policy","Manage Cookies"].map(x => <button key={x} onClick={() => unavailable(x)}>{x}</button>)}</footer>
    {notice && <div className="um-overlay" onClick={() => setNotice("")}><section role="dialog" aria-modal="true" aria-label="Information" onClick={e => e.stopPropagation()}><h2>Information</h2><p>{notice}</p><button autoFocus className="um-primary" onClick={() => setNotice("")}>Close</button></section></div>}
  </div>;
}
