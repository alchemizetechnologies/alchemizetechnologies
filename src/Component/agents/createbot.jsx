import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const title = "Create a rule-based chatbot";
const meta = "Last updated: November 13, 2026";
const blocks = [
  {
    "kind": "p",
    "text": "Available with any of the following subscriptions, except where noted:"
  },
  {
    "kind": "p",
    "text": "All products and plans"
  },
  {
    "kind": "p",
    "text": "Additional subscriptions required for certain features"
  },
  {
    "kind": "p",
    "text": "Create a rule-based chatbot to connect with your website visitors. The chatbot will appear as a widget on your website pages where a visitor can start a conversation. The rule-based chatbot can help qualify leads, book meetings, or create support tickets by sending a series of questions and automated responses. Use the bot to gather initial information about the visitor before a member of your team takes over the conversation."
  },
  {
    "kind": "p",
    "text": "You can also create a customer agent powered by Breeze, that uses your content and CRM data to answer user questions. Learn more about the customer agent."
  },
  {
    "kind": "p",
    "text": "Permissions required Chatflow permissions are required to create and edit chatflows."
  },
  {
    "kind": "p",
    "text": "If you want to connect a visitor with a member of your live team as soon as they start a conversation via the chat widget, learn how to create a live chat."
  },
  {
    "kind": "p",
    "text": "To watch an overview of this process, check out the video below:"
  },
  {
    "kind": "p",
    "text": "See the full HubSpot Academy lesson: Setting up Conversations"
  },
  {
    "kind": "h2",
    "text": "Use Case: Scale Support with a Knowledge Base & Support Bot",
    "id": "s9"
  },
  {
    "kind": "p",
    "text": "The company Sprocket is experiencing a growing volume of repetitive support inquiries (such as \"How do I reset my password?\" or \"Where can I find my invoices?\"). Support representatives spend a lot of time gathering basic information and routing conversations to the appropriate team, resulting in longer response times, inconsistent customer experiences, and a support team that lacks the bandwidth to handle complex technical issues."
  },
  {
    "kind": "p",
    "text": "To improve efficiency and deliver faster support, Sprocket sets up a Knowledge Base & Support Bot chatflow on their high-traffic pricing pages. The chatbot greets visitors, asks qualifying questions about their issue, suggests relevant knowledge base articles for common questions, and automatically creates support tickets when additional assistance is required. Based on the visitor's responses, the chatbot can route conversations to the correct support queue or collect contact information for follow-up when the team is offline."
  },
  {
    "kind": "p",
    "text": "As a result, customers receive immediate assistance for common issues, ticket volume is significantly deflected, support tickets contain the information agents need before engaging, and support teams can focus on resolving more complex requests. This reduces manual triage work, shortens response times, and enables the support organization to handle a higher volume of inquiries without increasing headcount."
  },
  {
    "kind": "h2",
    "text": "Before you get started",
    "id": "s13"
  },
  {
    "kind": "p",
    "text": "Before you can create a bot, connect a chat channel to the conversations inbox or help desk. The chat channel is where you can customize your team's availability and the appearance of the widget. In addition, if you're adding the bot to a website that is not hosted with HubSpot, you need to add the tracking code to your external pages before you create a bot. The bot will not appear if the tracking code is not installed."
  },
  {
    "kind": "h2",
    "text": "Set up your chat widget",
    "id": "s15"
  },
  {
    "kind": "p",
    "text": "If this is your first time creating a chatflow, you'll be prompted to set up your chat widget. Customize your team's availability, chatflow behavior, and appearance. If you’ve already set up your chat widget, learn how to create a rule-based chatflow."
  },
  {
    "kind": "p",
    "text": "In your HubSpot account, click More, then navigate to Service > Chatflows. If More doesn't appear in your account, navigate to Service > Chatflows directly."
  },
  {
    "kind": "p",
    "text": "In the upper right, click Create chatflow."
  },
  {
    "kind": "p",
    "text": "Select Website."
  },
  {
    "kind": "p",
    "text": "If this is your first time creating a chatflow, you’ll need to set up your chat widget. In the dialog box, click Set up chat."
  },
  {
    "kind": "p",
    "text": "On the Display tab, choose an accent color."
  },
  {
    "kind": "p",
    "text": "Click Next."
  },
  {
    "kind": "p",
    "text": "On the Chatflow tab, customize your chat name and behavior:"
  },
  {
    "kind": "p",
    "text": "Click the Chat heading dropdown menu and select the name and avatar to appear on the chat widget."
  },
  {
    "kind": "p",
    "text": "In the text box, enter a welcome message."
  },
  {
    "kind": "p",
    "text": "Click the Assign incoming tickets to dropdown menu and select which users and teams to assign the tickets to."
  },
  {
    "kind": "p",
    "text": "Click Next."
  },
  {
    "kind": "p",
    "text": "On the Availability tab, set when your team should appear available to chat and let visitors know when they can expect a reply. Select an availability option:"
  },
  {
    "kind": "p",
    "text": "Based on user availability: visitors can chat with your team if at least one team member assigned in your assignment rules is available."
  },
  {
    "kind": "p",
    "text": "Based on chat operating hours: set consistent days and times when your team should appear available to chat. If you're creating a bot, learn how to customize the bot's availability preferences based on your inbox settings. se the dropdown menus to set your team’s availability. Click + Add hours to add additional day and time ranges."
  },
  {
    "kind": "p",
    "text": "Chat is available 24/7: select this checkbox if your team always appears available to chat."
  },
  {
    "kind": "p",
    "text": "Set the availability behavior of your chatflow and let visitors know when they can expect a reply. Select an option:"
  },
  {
    "kind": "p",
    "text": "To display the chat when your team is available, click the Available tab. Click the Show typical reply time dropdown menu to let visitors know when they can expect a reply."
  },
  {
    "kind": "p",
    "text": "To display the chat when your team is away during business hours, click the Away tab. Click the Show an away message dropdown menu and select a widget behavior."
  },
  {
    "kind": "p",
    "text": "To display the chat when your team is not available, click the Set offline behavior tab dropdown menu and choose to either show return time, show an away message, or hide the chat launcher when a visitor comes to your site outside of business hours."
  },
  {
    "kind": "p",
    "text": "To set up the visitor's experience when your team is at max capacity (Service Hub Enterprise only), click the If all team members are at max capacity, then dropdown menu and choose to either show a wait message, hide chat launcher or do nothing. Learn more about configuring chat capacity limits for users."
  },
  {
    "kind": "p",
    "text": "Click Next."
  },
  {
    "kind": "p",
    "text": "Preview how your chat widget will appear on different devices using the device type buttons above the preview."
  },
  {
    "kind": "p",
    "text": "Click Publish, or if you're using the chat widget on an external website, you'll need to add the HubSpot tracking code to your website pages."
  },
  {
    "kind": "h2",
    "text": "Create a rule-based chatbot",
    "id": "s40"
  },
  {
    "kind": "p",
    "text": "In your HubSpot account, click More, then navigate to Service > Chatflows. If More doesn't appear in your account, navigate to Service > Chatflows directly."
  },
  {
    "kind": "p",
    "text": "In the upper right, click Create chatflow."
  },
  {
    "kind": "p",
    "text": "elect Website."
  },
  {
    "kind": "p",
    "text": "On the Workspace page:"
  },
  {
    "kind": "p",
    "text": "Click the dropdown menu to select an inbox or help desk."
  },
  {
    "kind": "p",
    "text": "To change the language of your chatflow from English, click the Select a language dropdown menu and select another language."
  },
  {
    "kind": "p",
    "text": "Click Next."
  },
  {
    "kind": "p",
    "text": "set chatflow settings"
  },
  {
    "kind": "p",
    "text": "On the Chatflow page, select Rule-Based Chatbot."
  },
  {
    "kind": "p",
    "text": "In the Choose a template or create from scratch section, select an option:"
  },
  {
    "kind": "p",
    "text": "Please note: if you're editing a chatflow connected to help desk, you can only select the templates Support bot, Knowledge Base + support bot, and Offline bot."
  },
  {
    "kind": "p",
    "text": "Start from scratch: create your own bot from scratch using different bot actions.To create the chatflow from scratch, select Start from scratch."
  },
  {
    "kind": "p",
    "text": "Concierge bot (Service Hub Professional or Enterprise only): use this template to direct visitors to the right team based on their reason for starting a chat. Depending on the visitor's response, they can search the knowledge base, connect with a member of your live team, or book a meeting with your team. You need access to the knowledge base tool to use this bot template."
  },
  {
    "kind": "p",
    "text": "Qualify leads bot: use this template to gather information about the visitor and their reason for visiting your site."
  },
  {
    "kind": "p",
    "text": "Meetings bot: use this template to share a meeting link with a visitor so they can book time with you or your team."
  },
  {
    "kind": "p",
    "text": "Tickets bot: use this template to gather information about a visitor’s support inquiry, then create a ticket to track their issue in your conversations inbox. You must have access to edit tickets to use this bot."
  },
  {
    "kind": "p",
    "text": "Knowledge base & support bot (Service Hub Professional or Enterprise only): use this template to share knowledge base articles with visitors, then give them the option to reach out to your team or submit a ticket if they still need help. Before using this template, select users and teams to route conversations to if the inquiry cannot be resolved with an article."
  },
  {
    "kind": "p",
    "text": "Offline bot (Sales Hub or Service Hub Professional and Enterprise only): if your team is only available during set business hours, use this template to route visitors to available team members during business hours, then collect the visitor's email when your team is offline. You can also edit the bot's setting so that the chat widget appears outside of business hours. Visitors can leave their email address so your team can follow up when they're back online. Before using this template, select the users and teams whose availability will determine the bot’s flow."
  },
  {
    "kind": "p",
    "text": "Click Next."
  },
  {
    "kind": "p",
    "text": "On the Knowledge base page, you can add the knowledge base browse search bar to your chatflow. Toggle the Enable Knowledge Base search switch on and click the Knowledge Base dropdown menu to select or create a knowledge base."
  },
  {
    "kind": "p",
    "text": "Click Next."
  },
  {
    "kind": "p",
    "text": "On the Details page, click the dropdown menus and select a ticket pipeline and ticket status."
  },
  {
    "kind": "p",
    "text": "Click Create."
  },
  {
    "kind": "h2",
    "text": "Build your rule-based chatbot",
    "id": "s64"
  },
  {
    "kind": "p",
    "text": "Once you've created your rule-based chatbot, you'll be redirected to the Build tab of the chatflow setup. Customize the bot template and create a welcome message that'll greet your visitors. You can also add additional actions to customize the flow of the bot conversation."
  },
  {
    "kind": "h3",
    "text": "Create a welcome message",
    "id": "s66"
  },
  {
    "kind": "p",
    "text": "The welcome message is the first thing a visitor will see when they start a chat with you."
  },
  {
    "kind": "p",
    "text": "To edit the welcome message content, click the Welcome message step in the bot template."
  },
  {
    "kind": "image",
    "text": "2025-04-28_09-18-11"
  },
  {
    "kind": "p",
    "text": "In the Welcome message panel that opens on the right, enter a message."
  },
  {
    "kind": "p",
    "text": "To add a personalization token, click Personalize."
  },
  {
    "kind": "p",
    "text": "Click the User token dropdown menu and select a property."
  },
  {
    "kind": "p",
    "text": "Enter a fallback value for the personalization token. The fallback value will be used when the contact does not have a value for that specific property. Learn more about setting global default values for personalization tokens."
  },
  {
    "kind": "p",
    "text": "Click Save."
  },
  {
    "kind": "image",
    "text": "chatflows-personalize-welcome-mesasge"
  },
  {
    "kind": "h3",
    "text": "Add bot actions",
    "id": "s76"
  },
  {
    "kind": "p",
    "text": "You can use different bot actions to gather information about the visitor. You can ask questions, set a contact or company property value, share a knowledge base article, or book a meeting using bot actions."
  },
  {
    "kind": "p",
    "text": "To add new questions or actions, click the add plus icon."
  },
  {
    "kind": "image",
    "text": "chatflows-add-bot-actions"
  },
  {
    "kind": "p",
    "text": "In the right panel, select an action. Learn more about the different bot actions."
  },
  {
    "kind": "p",
    "text": "In the right panel, edit the action's details. The settings you can modify vary depending on the action. For example, if you're asking a custom question, you can enter the question and set quick replies that your visitor can select as responses to your message prompt."
  },
  {
    "kind": "p",
    "text": "Click Save."
  },
  {
    "kind": "p",
    "text": "To edit an existing action's settings, click the action in the bot editor and make your edits in the right panel."
  },
  {
    "kind": "p",
    "text": "If you're a Professional or Enterprise user, you can customize the flow of the bot conversation using if/then branches. If/then branches enable you to send a visitor to a specific bot action depending on their response, a contact property value, or your team's availability."
  },
  {
    "kind": "p",
    "text": "Select an action."
  },
  {
    "kind": "p",
    "text": "In the right panel, click the If/then branches tab."
  },
  {
    "kind": "p",
    "text": "Learn how to use if/then branches in your bot actions."
  },
  {
    "kind": "p",
    "text": "Please note: Starter and free users cannot add if/then branches to their bot actions."
  },
  {
    "kind": "p",
    "text": "If you're a user with Account access permissions, you can route the bot conversation to a specific member of your team. To route the bot conversation to a member of your team, click the add plus icon, then select Send to team member in the right panel. The conversation will be routed to an available team member, provided it's within the bot's operating hours."
  },
  {
    "kind": "p",
    "text": "Seats"
  },
  {
    "kind": "p",
    "text": "required the user who you route to must have an assigned Sales Seat or Service Seat."
  },
  {
    "kind": "p",
    "text": "To reconnect any actions that became disconnected when editing your bot's flow, click the Alerts button in the top left. You can also search for any disconnected actions using the Go to action search bar in the upper right."
  },
  {
    "kind": "image",
    "text": "chatflows-view-alerts"
  },
  {
    "kind": "p",
    "text": "When you're done editing the bot's actions, you'll see each action in the bot's path in a single view. You can view and make changes to your if/then branch logic, edit an individual action's settings, or search for a specific action using the Go to action search bar in the top right."
  },
  {
    "kind": "p",
    "text": "To see what the bot will look like on your website, in the top right, click Preview."
  },
  {
    "kind": "p",
    "text": "To continue, click Save at the bottom, then click the Target tab."
  },
  {
    "kind": "p",
    "text": "Ater gathering basic information about the visitor, you can then route the conversation to member of your live team, send it to the conversations inbox or help desk for triage, or create a support ticket."
  },
  {
    "kind": "h2",
    "text": "Turn on knowledge base browse and search (Service Hub Professional or Enterprise only)",
    "id": "s98"
  },
  {
    "kind": "p",
    "text": "On the Knowledge Base tab, add a Help tab that lets visitors browse and search your knowledge base articles directly from the chat widget."
  },
  {
    "kind": "p",
    "text": "Toggle the Enable Knowledge Base search switch on."
  },
  {
    "kind": "p",
    "text": "Click the Knowledge Base dropdown menu and select an existing knowledge base."
  },
  {
    "kind": "p",
    "text": "To create a knowledge base, click Add a knowledge base and follow the steps. Learn more about creating a knowledge base in HubSpot."
  },
  {
    "kind": "p",
    "text": "To continue, click Save at the bottom, then click the Target tab."
  },
  {
    "kind": "h2",
    "text": "Set up your targeting rules",
    "id": "s104"
  },
  {
    "kind": "p",
    "text": "On the Target tab, you can decide when the bot will display on your website pages. You can display a bot when a visitor is on a specific page URL, or based on known information about your visitors. You can also combine the targeting options to create a tailored, personalized experience for visitors to your site. Learn more about the different targeting options and targeting rules you can use with your chatflows."
  },
  {
    "kind": "p",
    "text": "To show the bot when a visitor is on a specific website URL, in the Website URL section:"
  },
  {
    "kind": "p",
    "text": "Click the first dropdown menu and select Website URL."
  },
  {
    "kind": "p",
    "text": "Click the second dropdown menu and select a targeting rule."
  },
  {
    "kind": "p",
    "text": "Enter your rule criteria in the text field."
  },
  {
    "kind": "image",
    "text": "chatflows-tset-argeting-rules"
  },
  {
    "kind": "p",
    "text": "To show the bot when a visitor is on a website page whose URL includes specific query parameters:"
  },
  {
    "kind": "p",
    "text": "Click the first dropdown menu and select Query parameter."
  },
  {
    "kind": "p",
    "text": "In the first text field, enter the query parameter name."
  },
  {
    "kind": "p",
    "text": "Click the dropdown and select a targeting rule."
  },
  {
    "kind": "p",
    "text": "In the second text field, enter the query parameter value."
  },
  {
    "kind": "image",
    "text": "chatflows-set-query-param"
  },
  {
    "kind": "p",
    "text": "To add another rule, click Add rule."
  },
  {
    "kind": "p",
    "text": "To exclude the bot from certain pages (e.g. a privacy policy page), click Add exclusion rule."
  },
  {
    "kind": "p",
    "text": "You can also target your bot to specific contacts based on known information about them. To set criteria based on visitor information, in the Visitor information section:"
  },
  {
    "kind": "p",
    "text": "Click the first dropdown menu and select a filter. You can use filters that specifically target known contacts or unknown visitors."
  },
  {
    "kind": "p",
    "text": "Click the second dropdown menu and select your criteria."
  },
  {
    "kind": "p",
    "text": "To add another rule, click Add rule."
  },
  {
    "kind": "p",
    "text": "To exclude the pop-up form on certain pages (e.g. a privacy policy page), click Add exclusion rule."
  },
  {
    "kind": "p",
    "text": "To create another filter group with additional targeting rules, click Add filter group."
  },
  {
    "kind": "p",
    "text": "To continue, click Save at the bottom, then click the Display tab."
  },
  {
    "kind": "h2",
    "text": "Customize the chatbot's appearance and behavior",
    "id": "s126"
  },
  {
    "kind": "p",
    "text": "On the Display tab, customize the bot's display settings, including the chat heading, the chat widget behavior, and the chat widget triggers. To edit the bot's accent color and placement on the page, learn how to further customize the chat widget's appearance in your inbox settings."
  },
  {
    "kind": "p",
    "text": "By default, the company name that you set in your account's branding settings will display as the chat heading. To edit the chat heading, click to expand the Choose chat avatar section, then edit the name in the Chat heading field. To change the image avatar, hover over the avatar and click Change photo."
  },
  {
    "kind": "p",
    "text": "In the Chat display behavior section, control the widget's behavior on desktop or mobile screens:"
  },
  {
    "kind": "p",
    "text": "On the Desktop tab, select the preferred display behavior:"
  },
  {
    "kind": "p",
    "text": "Show the chat launcher on page load, then show the welcome message when the trigger condition is met: display a preview of the chat launcher, then display the welcome message above the chat widget once the trigger condition is met. If you have not set trigger conditions, the welcome message will appear immediately."
  },
  {
    "kind": "p",
    "text": "Show just the chat launcher when the trigger condition is met: only display the chat launcher so visitors have to click to open the chat window."
  },
  {
    "kind": "p",
    "text": "Show the welcome message then pop open the chat when a trigger is met: display a preview of the welcome message and open the chat widget when a trigger is met or when the visitor clicks on the widget, whichever comes first."
  },
  {
    "kind": "p",
    "text": "Display quick replies below the welcome message: select this checkbox to display quick reply options directly below the welcome message, outside of the chat window. When this setting is turned off, visitors will need to open the chat widget to view and choose from the quick reply options."
  },
  {
    "kind": "p",
    "text": "You can choose how your chat launcher appears on the page. Select from the following options:"
  },
  {
    "kind": "p",
    "text": "Center stage: the chat launcher appears in the centre of the page."
  },
  {
    "kind": "p",
    "text": "Icon: a compact icon anchored to the bottom right corner of the page."
  },
  {
    "kind": "p",
    "text": "On the Mobile tab, select the preferred display behavior:"
  },
  {
    "kind": "p",
    "text": "Show the chat launcher on page load, then show the welcome message when the trigger condition is met: display a preview of the chat launcher, then display the welcome message above the chat widget once the trigger condition is met. If you have not set trigger conditions, the welcome message will appear immediately."
  },
  {
    "kind": "p",
    "text": "Show just the chat launcher when the trigger condition is met: only display the chat launcher so visitors have to click to open the chat window."
  },
  {
    "kind": "p",
    "text": "Please note: to turn off the chatflow on mobile devices, you can add an exclusion rule in your targeting settings to hide the chatflow when someone views your page on a mobile device."
  },
  {
    "kind": "p",
    "text": "You can also decide when to load the chat widget on the page. In the Trigger condition section, select the checkbox next to the chat display trigger."
  },
  {
    "kind": "p",
    "text": "On exit intent: trigger the bot when a visitor's mouse moves toward the top of the browser window."
  },
  {
    "kind": "p",
    "text": "Time on page in seconds: trigger the bot when a specified amount of time (in seconds) passes while the visitor is on the page."
  },
  {
    "kind": "p",
    "text": "Please note: for a faster page load, HubSpot recommends a delay of 5 seconds or more. Learn more about your site's page load time."
  },
  {
    "kind": "p",
    "text": "Percentage of the page scrolled: trigger the chat widget when the visitor has scrolled to a certain point on the page."
  },
  {
    "kind": "p",
    "text": "Click Save, then click the Options tab."
  },
  {
    "kind": "p",
    "text": "Please note: after you finish setting up your bot, you can automatically open the chat widget when a visitor loads a specific page URL. Append #hs-chat-open to the end of a page URL. You can then link these URLs in your emails, landing pages, and other marketing campaigns to send visitors directly to your chat widget."
  },
  {
    "kind": "h2",
    "text": "Manage your chatbot options",
    "id": "s149"
  },
  {
    "kind": "p",
    "text": "On the Options tab, customize additional options for your bot, including custom error messaging, the display language, and data privacy options."
  },
  {
    "kind": "h3",
    "text": "General",
    "id": "s151"
  },
  {
    "kind": "p",
    "text": "To set a delay between each message that is sent to visitors, click the Typing delay between messages dropdown menu and select an option."
  },
  {
    "kind": "p",
    "text": "To customize the amount of time that should pass before the chat session is reset to the beginning, click the Session timeout dropdown menu and select an option. The timeout starts when the visitor stops responding. If the visitor sends another message after the timeout expires, the conversation resends the welcome message."
  },
  {
    "kind": "p",
    "text": "Please note: when a visitor completes every bot action, meaning they reach the last step in your bot's flow, the chat session will not reset after the selected session time expires."
  },
  {
    "kind": "p",
    "text": "To customize the response visitors see when a request fails, enter error messaging in the Generic error message field."
  },
  {
    "kind": "h3",
    "text": "Language",
    "id": "s156"
  },
  {
    "kind": "p",
    "text": "To change the bot's display language, click the Select a language dropdown menu and select a different language."
  },
  {
    "kind": "h3",
    "text": "Availability",
    "id": "s158"
  },
  {
    "kind": "p",
    "text": "Decide when the chat widget should appear on your site depending on your team’s availability set in your channel settings. Click the Availability dropdown menu and select an option:"
  },
  {
    "kind": "p",
    "text": "Only show when team members are available to chat: the chat widget will only appear during business hours or when at least one team member is available."
  },
  {
    "kind": "p",
    "text": "Show always: the chat widget will always appear on your site."
  },
  {
    "kind": "p",
    "text": "Please note: if you have multiple chatflows set up in your account, chatflow prioritization does not check team availability when deciding which chatflow to display."
  },
  {
    "kind": "h3",
    "text": "Data privacy & consent",
    "id": "s163"
  },
  {
    "kind": "p",
    "text": "Cookie consent is turned on by default when you create a new chatflow. To turn this setting off, toggle the Consent to collect chat cookies switch off."
  },
  {
    "kind": "p",
    "text": "If cookie consent is turned on, choose when to display the consent banner:"
  },
  {
    "kind": "p",
    "text": "To display the consent banner before a visitor starts a chat, select the Show consent banner before visitor starts a chat."
  },
  {
    "kind": "p",
    "text": "To display the banner when the visitor starts to leave the page, select the Show consent banner to visitor on exit intent."
  },
  {
    "kind": "p",
    "text": "In the Consent to collect chat cookies text field, you can edit the text to explain how cookies are used. To revert to the default text, click Reset to default."
  },
  {
    "kind": "image",
    "text": "chatflows-consent-to-collect-chat-cookies"
  },
  {
    "kind": "p",
    "text": "Please note: data privacy settings for consent to collect cookies will not show within the chat widget to visitors who have been identified through the Visitor Identification API. This is because HubSpot will not drop the messagesUtk cookie. The analytics cookie banner will not be impacted. Learn more about the Visitor Identification API in HubSpot's developer documentation."
  },
  {
    "kind": "p",
    "text": "The Consent to process data setting is turned on by default when you create a new chatflow. To turn this setting off, toggle the Consent to process data switch off."
  },
  {
    "kind": "p",
    "text": "If the Consent to process data setting is turned on, click the Consent type dropdown menu and select from the following options:"
  },
  {
    "kind": "p",
    "text": "Require explicit consent: visitors need to click I agree before they can send a message."
  },
  {
    "kind": "p",
    "text": "Legitimate interest: visitors' consent is implied when they start to chat with you. The consent to process data text will still display, but they do not need to click I agree to start the chat."
  },
  {
    "kind": "p",
    "text": "In the Process consent text field, HubSpot's default text will appear. You can edit the text to explain why you need to store and process the visitor's personal information and add a link to your Privacy Policy. To revert to the default text, click Reset to default text provided by HubSpot."
  },
  {
    "kind": "image",
    "text": "chatflows-consent-to-process-data"
  },
  {
    "kind": "p",
    "text": "Please note: while these features live in HubSpot, your legal team is the best resource to give you compliance advice for your specific situation."
  },
  {
    "kind": "h3",
    "text": "Marketing contacts",
    "id": "s178"
  },
  {
    "kind": "p",
    "text": "If you have access to marketing contacts in your account and you want contacts created from this chatflow to be set as marketing contacts, click to toggle the Marketing contacts switch on ."
  },
  {
    "kind": "p",
    "text": "marketing-contacts-for-chatflows"
  },
  {
    "kind": "h2",
    "text": "Collect feedback from chat visitors (Service Hub Professional or Enterprise only)",
    "id": "s181"
  },
  {
    "kind": "p",
    "text": "You can send a customer satisfaction survey from within the chat widget. Collecting feedback can help you improve your overall chat strategy, measure your team's effectiveness, and refine your individual team member's performance over chat."
  },
  {
    "kind": "p",
    "text": "In the Collect feedback from chat visitors section, click the Connect existing survey dropdown menu and select a survey."
  },
  {
    "kind": "p",
    "text": "Please note: you can only connect an existing survey that has Chat selected as the delivery method."
  },
  {
    "kind": "p",
    "text": "To create a new survey to connect to the bot, click Create new survey. Make sure to select Chat as the delivery method."
  },
  {
    "kind": "p",
    "text": "When a chat conversation ends, the survey will appear in the chat widget. As survey responses are collected, they will appear in the survey details page and in the thread in the conversations inbox or help desk."
  },
  {
    "kind": "h2",
    "text": "Review and add the chatbot to your website pages",
    "id": "s187"
  },
  {
    "kind": "p",
    "text": "When you are done editing the bot, click Save. In the upper right, click Preview to test the bot's setup. When you're done editing, click to toggle the switch on to add it to your website pages."
  },
  {
    "kind": "p",
    "text": "enable-chatflow"
  },
  {
    "kind": "p",
    "text": "When your bot is live on your website pages, visitors can start a conversation with the bot. You can then view and respond to incoming messages in your conversations inbox or help desk. You can also analyze your bot's performance."
  },
  {
    "kind": "h2",
    "text": "Edit your rule-based chatbot",
    "id": "s191"
  },
  {
    "kind": "p",
    "text": "In your HubSpot account, click More, then navigate to Service > Chatflows. If More doesn't appear in your account, navigate to Service > Chatflows directly."
  },
  {
    "kind": "p",
    "text": "Hover over the rule-based chatbot and click Edit."
  },
  {
    "kind": "p",
    "text": "Navigate between the Build, Knowledge Base, Target, Display and Options tabs to edit your chatflow."
  },
  {
    "kind": "p",
    "text": "To edit or delete an action, on the Build tab, click the Options dropdown menu on the action. Then, select an option:"
  },
  {
    "kind": "p",
    "text": "Edit action: edit the action's name, message, quick replies, and property settings."
  },
  {
    "kind": "p",
    "text": "Manage if/then branches: add or edit any configured if/then branches."
  },
  {
    "kind": "p",
    "text": "Delete action: remove the action from the chatflow."
  },
  {
    "kind": "p",
    "text": "Please note:  you can't delete an action that is using an if/then branch. You must delete the if/then branch first, then delete the action."
  },
  {
    "kind": "p",
    "text": "Once you're done, click Save in the bottom left."
  }
];
const footer = [];
const related = ["Create a customer agent", "Create a live chat", "Create a chatflow for Facebook Messenger"];
const knowledge = true;
export default function CreateBot() {
 const [contrast,setContrast]=useState(false);
 const [query,setQuery]=useState("");
 const [expanded,setExpanded]=useState(false);
 const [feedback,setFeedback]=useState("");
 const [notice,setNotice]=useState("");
 useEffect(()=>{window.scrollTo(0,0);},[]);
 const toc=blocks.filter(b=>b.kind==="h2");
 const matches=query.trim()?blocks.filter(b=>b.text?.toLowerCase().includes(query.trim().toLowerCase())).length:0;
 const share=()=>{if(navigator.clipboard) navigator.clipboard.writeText(window.location.href).then(()=>setNotice("Link copied"),()=>setNotice("Copy failed"));else setNotice("Copy the address from your browser.");};
 return <main className={`cbr-page ${contrast?"cbr-contrast":""}`}>
 <a className="cbr-skip" href="#cbr-article">Skip to content</a>
 <header className="cbr-header"><div className="cbr-wrap cbr-top"><span>English ▾</span><label><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/> High Contrast</label><a href="https://app.hubspot.com/login">Log in</a></div><div className="cbr-wrap cbr-nav"><Link className="cbr-brand" to="/">HubSpot {knowledge?"Knowledge Base":"Blogs"}</Link><nav>{(knowledge?["Help Center","Documentation","Training","Community","Blogs"]:["Blogs","Topics","Insights","Products"]).map(t=><button key={t} onClick={()=>setNotice(t+": destination not connected")}>{t}</button>)}</nav><Link className="cbr-btn" to="/chatbotbuilder">Get started free</Link></div></header>
 {knowledge&&<div className="cbr-banner">Upcoming support closure (ET): On Tuesday, December 8th, phone support will be closed from 7:00 AM to 7:00 PM. Chat and Email remain available.</div>}
 <div className="cbr-wrap cbr-crumb"><Link to="/">Home</Link> › <Link to="/chatbotbuilder">{knowledge?"Knowledge Base / Service / Chatflows":"Chatbot Builder"}</Link> › {title}</div>
 <div className="cbr-wrap cbr-title"><h1>{title}</h1><p>{meta}</p></div>
 {!knowledge&&<section className="cbr-wrap cbr-promo"><div className="cbr-image" role="img" aria-label="Article illustration placeholder"/><div><h2>{"DOWNLOAD FREE CUSTOMER SUPPORT TEMPLATES"}</h2><p>{"Access free chatbot mapping, knowledge base article, and video script templates."}</p><Link className="cbr-btn" to="/chatbotbuilder">{"Explore Chatbot Builder"}</Link></div></section>}
 <div className="cbr-wrap cbr-layout"><aside className="cbr-side"><h3>Table of Contents</h3>{toc.map(b=><a key={b.id} href={'#'+b.id}>{b.text}</a>)}<h3>Related Reading</h3>{related.map(t=><p key={t}>{t}</p>)}<Link to="/chatbotbuilder">← Back to Chatbot Builder</Link></aside>
 <article id="cbr-article" className="cbr-article"><div className="cbr-search"><label htmlFor="cbr-search-input">Search this article</label><input id="cbr-search-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search..."/><small>{query.trim()?`${matches} matching sections`:""}</small>{query&&<button onClick={()=>setQuery("")}>Clear</button>}</div>
 {blocks.map((b,i)=>{const hit=query.trim()&&b.text?.toLowerCase().includes(query.trim().toLowerCase()); if(b.kind==='h2')return <h2 key={i} id={b.id} className={hit?'cbr-hit':''}>{b.text}</h2>;if(b.kind==='h3')return <h3 key={i} id={b.id} className={hit?'cbr-hit':''}>{b.text}</h3>;if(b.kind==='image')return <figure key={i}><div className="cbr-image" role="img" aria-label={b.text}/><figcaption>{b.text}</figcaption></figure>;if(b.kind==='table')return <div key={i} className="cbr-table-wrap"><table><thead><tr>{['Chatbot','Best for','Free option?','Pricing model','Key strength'].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{b.rows.slice(0,expanded?undefined:5).map((r,j)=><tr key={j}>{r.map((c,k)=><td key={k}>{c}</td>)}</tr>)}</tbody></table><button className="cbr-btn" onClick={()=>setExpanded(!expanded)}>{expanded?'Show fewer rows':'View all rows'}</button></div>;return <p key={i} className={hit?'cbr-hit':''}>{b.text}</p>;})}
 {knowledge?<section className="cbr-feedback"><h3>Was this article helpful?</h3>{['Yes','No'].map(v=><button key={v} onClick={()=>setFeedback(v)}>{v}</button>)}{feedback&&<p>Feedback selected: {feedback}. This demo does not submit feedback.</p>}</section>:<section className="cbr-feedback"><h3>Don't forget to share this post!</h3><button onClick={share}>Copy article link</button><a href={'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(window.location.href)} target="_blank" rel="noreferrer">Facebook</a><a href={'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(window.location.href)} target="_blank" rel="noreferrer">LinkedIn</a></section>}
 <div className="cbr-related"><h2>Related content</h2><Link to="/livechat">What Is Live Chat?</Link><Link to="/chatbotmarketers">The Top Chatbots for Marketers</Link><Link to="/createbot">Create a rule-based chatbot</Link></div></article></div>
 <footer className="cbr-footer"><div className="cbr-wrap cbr-footer-grid">{footer.map(([heading,items])=><section key={heading}><h3>{heading}</h3>{items.map((t,i)=><span key={i}>{t}</span>)}</section>)}</div><div className="cbr-wrap cbr-footer-bottom"><Link to="/">HubSpot</Link><p>Copyright © 2026 HubSpot, Inc.</p><a href="https://legal.hubspot.com/legal-stuff">Legal Stuff</a> · <a href="https://legal.hubspot.com/privacy-policy">Privacy Policy</a> · <button onClick={()=>setNotice("Cookie settings are not connected in this demo.")}>Manage Cookies</button></div></footer>
 {notice&&<div className="cbr-overlay" onClick={()=>setNotice("")}><section role="dialog" aria-modal="true" aria-label="Information" onClick={e=>e.stopPropagation()}><p>{notice}</p><button autoFocus onClick={()=>setNotice("")}>Close</button></section></div>}
 </main>;
}
