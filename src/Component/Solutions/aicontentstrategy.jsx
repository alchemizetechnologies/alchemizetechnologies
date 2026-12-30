import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ResourceBack } from "./automationresourceui.jsx";
import { PageFooter } from "./automatemarketing.jsx";

const sections = [
  {
    "title": "Introduction to AI",
    "blocks": [
      {
        "type": "p",
        "text": "Artificial intelligence (AI) has long been a hot topic. Just last week it was reported that ChatGPT has become the fastest growing user base in history, reaching 100 million monthly users in just two months!"
      },
      {
        "type": "p",
        "text": "Fictional plots in TV, film, and books have infinitely pitted AI against humans. And with the advent of AI tools for output that has traditionally been created by humans, such as art, marketing content, and even (quite controversially) academic writing, the anxiety surrounding AI is quite understandable."
      },
      {
        "type": "p",
        "text": "However, research on AI technology paints a less grim picture, especially concerning the application of AI to improve business workflows. A recent IBM survey reveals that global AI adoption is growing steadily. Per IBM, 77% of companies are currently exploring AI to some extent, with 35% using AI in their businesses and 42% studying how they can incorporate AI into their workflows."
      },
      {
        "type": "p",
        "text": "Many businesses have found AI useful in addressing labor gaps by automating repetitive tasks, allowing finite human resources to focus on more intensive pursuits that require high-level critical thinking."
      },
      {
        "type": "p",
        "text": "Research also shows that AI contributes to a marked increase in revenue. McKinsey reveals that when supplemented with AI adoption, the following business functions correspond to the highest increases in revenue:"
      },
      {
        "type": "art",
        "text": "AI adoption and revenue — graph not supplied"
      },
      {
        "type": "p",
        "text": "AI sales tools have proven to be effective in increasing conversion rates and improving customer experiences, especially for online-based businesses."
      },
      {
        "type": "p",
        "text": "As such, startups venturing into digital content or eCommerce should leverage AI tools to supplement their existing content strategies and automate a wide range of tasks."
      }
    ]
  },
  {
    "title": "A brief history of AI in marketing and related fields",
    "blocks": [
      {
        "type": "p",
        "text": "There’s no doubt about the value of AI in many areas of business, especially in marketing. With such high demand for agile, high-quality content, more and more teams are leveraging the power of AI to fill content gaps, create prompts, and even carry out technical functions such as keyword research and analytics."
      },
      {
        "type": "p",
        "text": "Google’s continual refinement of its search algorithm has forced many businesses to whip their websites into shape by creating grammatically correct, informative, and engaging content."
      },
      {
        "type": "p",
        "text": "Back in 1998, Amazon spearheaded the use of AI based on research by Columbia University computational linguist Jussi Karlgren. Amazon used it to develop collaborative filtering, a function that displayed product recommendations based on collected data."
      },
      {
        "type": "p",
        "text": "Today, the same technology gives us film and TV show suggestions on Netflix and music recommendations on Spotify. AI cross-references consumer data and browsing history with user profile information and demographics to tailor recommendations based on one’s likes and dislikes."
      },
      {
        "type": "art",
        "text": "Personalized recommendations"
      },
      {
        "type": "p",
        "text": "In 2013, AI content creation was first used to generate sports articles that could be published almost in real-time. Yahoo! used Automated Insights’ Wordsmith platform to write personal reports, match recaps, and match previews based on fantasy football data."
      },
      {
        "type": "p",
        "text": "The platform used natural language generation (NLG) to personalize content for each user. Particular care was given to ensure that the AI captured Yahoo’s brand voice and tone."
      },
      {
        "type": "p",
        "text": "“The tone of the narratives for Yahoo were intentionally snarky and sarcastic, so there was a process to making sure the jokes, language, and stats about each week’s matchup (or the draft reports at the beginning of the season) that are highlighted were what Yahoo was looking for,” Automated Insights spokesperson Laura Pressman shared."
      },
      {
        "type": "p",
        "text": "Programmatic ad buying boomed in 2014. With AI, digital ads could be bought and sold based on defined campaign goals and a set budget, as AI made decisions and recommendations based on collected data."
      },
      {
        "type": "p",
        "text": "In 2015, Google’s AI algorithm RankBrain revolutionized the way people consume and create content by considering user intent when returning search results. Take the query “shepherd’s pie” as an example. The search engine would return results for recipes and tutorial videos based on the understanding that the person is likely looking for information on how to prepare it. As such, historical and literary references about shepherd’s pie would be farther down the roster of search engine results pages (SERPs)."
      },
      {
        "type": "p",
        "text": "In 2016, AI progressed to listening and verbally responding, and virtual assistant devices became valuable additions to modern homes."
      },
      {
        "type": "p",
        "text": "Since then, more mainstream uses for AI content generation have emerged, with apps like Slack, WhatsApp, and Messenger leveraging AI to answer basic customer support questions via chatbots. This feature provides better customer service, lead generation, and user experience."
      },
      {
        "type": "art",
        "text": "AI-powered content workflows"
      }
    ]
  },
  {
    "title": "How startups can use AI for content + tools you can use",
    "blocks": [
      {
        "type": "p",
        "text": "What does using AI in one’s content strategy mean? Technically, AI simulates human intelligence by performing tasks that mimic human behavior and cognition. It also continuously improves the more it is used, as it gathers more data and information."
      },
      {
        "type": "p",
        "text": "Here are some specific areas where startups can maximize the use of AI to develop an effective content strategy:"
      }
    ]
  },
  {
    "title": "Content research and blogging",
    "blocks": [
      {
        "type": "p",
        "text": "AI can create engaging, grammatically-correct blog posts optimized for search engines. This can be particularly helpful for smaller teams that need to publish relevant content to establish their brand’s digital presence but do not have the resources to hire a team of copywriters."
      },
      {
        "type": "p",
        "text": "Much like Yahoo’s Automated Insights’ Wordsmith for fantasy football, teams that deal with large amounts of content and data can benefit from AI-powered assistance. While not a substitute for human writing, these tools can streamline content workflows."
      },
      {
        "type": "p",
        "text": "Businesses can also benefit from automated SEO research tools."
      },
      {
        "type": "p",
        "text": "Here are some tools to check out for AI blogging:"
      },
      {
        "type": "tool",
        "text": "Moz’s Keyword Explorer: AI-powered keyword research tool for SEO"
      },
      {
        "type": "tool",
        "text": "SEMrush: SEO analysis tool powered by AI."
      },
      {
        "type": "tool",
        "text": "Google’s Natural Language Processing tool: Identifies a piece of content’s general sentiment and covered topics"
      },
      {
        "type": "tool",
        "text": "GPT-3: Content generator for text, images, and other relevant content"
      },
      {
        "type": "p",
        "text": "In the original article, Alchemize Technologies described its Content Assistant and ChatSpot launches as new tools for creating content and using its CRM."
      },
      {
        "type": "tool",
        "text": "Copy AI’s Content Generator: Creates content from predefined templates"
      },
      {
        "type": "tool",
        "text": "Grammarly: Checks common grammar and spelling mistakes with style, tone, and clarity considerations"
      },
      {
        "type": "tool",
        "text": "Jasper: AI Content Generator that helps you and your team break through creative blocks to create amazing, original content."
      }
    ]
  },
  {
    "title": "Image creation",
    "blocks": [
      {
        "type": "p",
        "text": "AI-based image generators have proven helpful for small teams with no dedicated graphic designer or limited image resources. Teams can create agile content without having to scour image libraries for photos they can use, saving them valuable time."
      },
      {
        "type": "p",
        "text": "Some fantastic tools for AI images include:"
      },
      {
        "type": "tool",
        "text": "Jasper Art: Converts simple text prompts into images"
      },
      {
        "type": "tool",
        "text": "Night Cafe: Generates original art using a sophisticated algorithm; great for teams with more complex image need"
      },
      {
        "type": "tool",
        "text": "Photosonic: Generates images from prompts as well as existing images"
      },
      {
        "type": "tool",
        "text": "Fotor GOArt: Creates NFT Art from templates and existing images"
      },
      {
        "type": "tool",
        "text": "DALL-E2: Creates realistic-looking images, as well as product designs, illustrations, and business sketches based on existing images and using common language descriptions."
      }
    ]
  },
  {
    "title": "Email marketing",
    "blocks": [
      {
        "type": "p",
        "text": "Email marketing is a great way to generate leads and reach out to existing customers. However, deploying it effectively requires a lot of planning and strategizing."
      },
      {
        "type": "p",
        "text": "AI can optimize email marketing campaigns by ensuring that emails are delivered to customers at the best possible time, increasing open rates. Some tools also further personalize emails with subject lines, backlinks, product suggestions, and more."
      },
      {
        "type": "p",
        "text": "Here are AI-powered email marketing tools you can check out:"
      },
      {
        "type": "tool",
        "text": "Seventh Sense: Adjusts delivery time based on customer data to increase deliverability and improve sender score"
      },
      {
        "type": "tool",
        "text": "Smartwriter.ai: Automates email outreach and personalizes messages with custom subject lines, provides Shopify product description creation, backlink generation, and personalized cold email outreach"
      },
      {
        "type": "tool",
        "text": "MarketMuse: Leverages deep AI research to create long-form content for emails, marketing copy, site pages, and articles"
      }
    ]
  },
  {
    "title": "Social media",
    "blocks": [
      {
        "type": "p",
        "text": "AI tools can be leveraged to create social media content across various platforms and to launch ad campaigns to target particular audiences. Some tools also provide influencer marketing discovery and tracking so that brands can find the most relevant and current voices in their respective industries."
      },
      {
        "type": "p",
        "text": "Here are social media tools you can check out:"
      },
      {
        "type": "tool",
        "text": "Jasper: Creates high-quality copy for social media and websites through a GPT-3 model and existing content templates"
      },
      {
        "type": "tool",
        "text": "Smartly.io: Plans, tests, and launches ad campaign strategies to target audiences via Facebook, Instagram, Snapchat, Pinterest, and more"
      },
      {
        "type": "tool",
        "text": "Emplifi.io: Manages multiple social media profiles from a single platform. Also tracks, vets, and monitors influencers"
      }
    ]
  },
  {
    "title": "Will AI replace human content creators?",
    "blocks": [
      {
        "type": "p",
        "text": "The skepticism surrounding AI is entirely understandable. Incorporating AI into your workflow might seem daunting, even counterintuitive, especially in highly creative endeavors like design and content creation."
      },
      {
        "type": "art",
        "text": "Human creativity and AI"
      },
      {
        "type": "p",
        "text": "With the right tools, however, businesses can leverage the benefits that AI can offer. Not to replace human talent but to create much more space for high-level tasks and business-critical functions."
      },
      {
        "type": "p",
        "text": "In an interview about the impact of AI, Gary Vaynerchuk acknowledges, “If you’re talking about humans versus robots, technology eliminates commodity, and [that] AI is going to eliminate a lot of things that don’t bring value.”"
      },
      {
        "type": "p",
        "text": "“I think it’s inevitable,” Vaynerchuk continues, but proceeds to say that people “grossly underestimate human beings,” perhaps in the sense that we’re all (often) collectively so sure that AI will take over the world to some degree."
      },
      {
        "type": "p",
        "text": "“I think those humans will find other things to do,” Vaynerchuk concludes. The truth is, while AI may ruffle some feathers as far as jobs are concerned, human labor will remain valuable. In fact, they will essentially be freer to do more meaningful work that AI cannot do."
      },
      {
        "type": "p",
        "text": "In the context of content creation, for instance, while AI marketing tools provide marketers with the means to execute effective, agile campaigns, no team can function without humans at the helm. Human creativity and intelligence remain incredibly valuable, especially since one’s lived experience is something that a machine can never really replace."
      }
    ]
  },
  {
    "title": "Podcast special",
    "blocks": [
      {
        "type": "p",
        "text": "Where does AI fit into a marketer’s workflow? Steph Smith (Podcast Host @ a16z) joins Kipp Bodnar and Kieran Flanagan of Alchemize Technologies's Marketing Against the Grain podcast, to dive deep into the world of AI: The importance of a clear distribution plan, if AI will work for marketing teams or individuals, and will standalone AI companies sink or swim?"
      }
    ]
  },
  {
    "title": "Written by: Marcel Deer",
    "blocks": [
      {
        "type": "p",
        "text": "Marcel is an experienced journalist with a love for tech, marketing, and next-gen gaming technology. With a background in PR and digital marketing, he enjoys creating dynamic long-form pieces that inform, educate, and bolster SEO results."
      }
    ]
  }
];

export default function AIContentStrategy() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div className="amr-page amr-ai">
    <div className="amr-wrap amr-academy-nav"><strong>Alchemize Technologies for Startups</strong><Link to="/automatemarketing">Resources</Link></div>
    <div className="amr-wrap"><ResourceBack /></div>
    <main><section className="amr-hero amr-ai-hero"><div className="amr-wrap amr-split"><div><h1>How Startups Can Use AI in Their Content Strategy</h1><p>Studies reveal that AI adoption has helped businesses increase revenue and improve customer experience by automating tasks and freeing employees to do more meaningful, critical work.</p></div><div className="amr-illustration" aria-hidden="true"><span className="amr-art-label">AI + CONTENT</span><span className="amr-art-icon">✦</span><div className="amr-art-flow"><span>Research</span><span>Create</span><span>Publish</span></div></div></div></section>
    <div className="amr-wrap amr-article-layout amr-section"><aside className="amr-toc"><strong>In this article</strong>{sections.filter(x => !x.title.startsWith("Written by:")).map(x => <a key={x.title} href={`#amr-article-${sections.indexOf(x)}`}>{x.title}</a>)}</aside><article className="amr-article"><p className="amr-note">Reference article by Marcel Deer, originally published by Alchemize Technologies for Startups. Historical statistics, quotations, and product descriptions are retained from the supplied text, not independently updated. Original graphics are not available.</p>{sections.map((section,i) => <section id={`amr-article-${i}`} key={section.title}><h2>{section.title}</h2>{section.blocks.map((b,j) => b.type === "art" ? <div key={j} className="amr-inline-art"><span aria-hidden="true">✦</span><p>{b.text}</p></div> : b.type === "tool" ? <p key={j} className="amr-tool"><strong>{b.text.split(":")[0]}:</strong>{b.text.slice(b.text.indexOf(":")+1)}</p> : <p key={j}>{b.text}</p>)}</section>)}<ResourceBack /></article></div></main>
    <div className="am-page"><PageFooter /></div>
  </div>;
}
