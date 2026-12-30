import React, {useEffect} from "react";
import {Link} from "react-router-dom";
const sections = [
  {
    "title": "",
    "blocks": [
      [
        "p",
        "Customer feedback is a fundamental pillar of success. And without a strong customer feedback loop, your customer service strategy is incomplete."
      ],
      [
        "p",
        "Think of it this way: 93% of customers are likely to make repeat purchases with companies that offer excellent customer service. But what qualifies as 'excellent' to your customers?"
      ],
      [
        "p",
        "If we don’t know what’s right, we can’t do more of it. If we don’t know what’s wrong, we can’t do less of it. Without customer feedback, we are destined to fail."
      ],
      [
        "p",
        "And the world's top business leaders agree:"
      ],
      [
        "image",
        "bill-gates"
      ],
      [
        "p",
        "Your most unhappy customers are your greatest source of learning."
      ],
      [
        "p",
        "Bill Gates"
      ],
      [
        "p",
        "Founder"
      ],
      [
        "p",
        "Microsoft"
      ],
      [
        "p",
        "On this page, we're discussing the importance of the customer feedback loop in more detail."
      ],
      [
        "p",
        "Keep reading or select one of the modules below to jump ahead:"
      ]
    ]
  },
  {
    "title": "Why is customer feedback important?",
    "blocks": [
      [
        "p",
        "Why is customer feedback important to your business? What's the benefit of gathering customer feedback?"
      ],
      [
        "p",
        "Well, loyal customers grow a business faster than sales or marketing."
      ],
      [
        "p",
        "If we never ask for customer feedback, we'll never understand what drives customer satisfaction. If we don't know what drives satisfied customers, it will be impossible to create customer loyalty."
      ],
      [
        "p",
        "Don’t believe it? Here are the facts:"
      ],
      [
        "p",
        "Consumers are 2.6x as likely to purchase more from a company after a 5-star experience."
      ],
      [
        "p",
        "For 94% of consumers, a good customer service experience heavily impacts positive recommendations."
      ],
      [
        "p",
        "Increasing customer retention rates by just 5% can increase profits by between 25% and 95%."
      ],
      [
        "p",
        "Returning customers, or customer loyalty, is what grows a business. Not a 30-second, $300,000 commercial on NBC."
      ],
      [
        "p",
        "Here are some other customer feedback benefits:"
      ],
      [
        "p",
        "Customer feedback helps you understand what you're doing right. What do your customers love and appreciate that keeps them coming back? Well, only your customers can tell you."
      ],
      [
        "p",
        "Customer feedback also helps you understand what you're doing wrong. This information can benefit your sales team, service and support agents, your customer success specialists — even your product design team. Have you been seeing lots of product returns or service refund requests? Are you struggling with churn or overall growth? Your customers can tell you why."
      ],
      [
        "p",
        "Customer feedback is your best copy. Use your customer's words and opinions to fuel your homepage or landing page copywriting, as it can best connect with what other customers may be looking for."
      ],
      [
        "p",
        "Customer feedback makes for great content marketing. You can repurpose customer feedback for blog posts, Q&As, and even knowledge base articles."
      ],
      [
        "p",
        "It all starts with gathering customer feedback. Before we talk about how to do that, let's unpack some types of customer feedback."
      ]
    ]
  },
  {
    "title": "Types of Customer Feedback",
    "blocks": [
      [
        "p",
        "Customer Loyalty Metrics"
      ],
      [
        "p",
        "Customer Satisfaction Feedback"
      ],
      [
        "p",
        "Sales Feedback"
      ],
      [
        "p",
        "Customer Service or Support Feedback"
      ],
      [
        "p",
        "Customer Preference Feedback"
      ],
      [
        "p",
        "Demographic Information"
      ],
      [
        "p",
        "All customer feedback is valuable. The type of feedback you collect, however, may vary based on what you're wanting to learn from your customers. Here are six types of customer feedback you may want to ask for."
      ],
      [
        "h3",
        "1. Customer loyalty metrics"
      ],
      [
        "p",
        "Customer loyalty metrics tell you how loyal your customers are to your brand and how likely they are to promote and advocate for it."
      ],
      [
        "p",
        "Collect this type of feedback through Net Promoter Score® (NPS®) surveys and similar measures."
      ],
      [
        "h3",
        "2. Customer satisfaction feedback"
      ],
      [
        "p",
        "Customer satisfaction feedback examines how satisfied your customers are with your products, services, and other interactions with your brand. This type of feedback looks at both functional and emotional metrics, e.g. answers to questions like \"How did you use...?\" and \"How did you feel about...?\""
      ],
      [
        "p",
        "Collect this type of feedback through comment boxes, pop-up forms, and post-purchase forms."
      ],
      [
        "h3",
        "3. Sales feedback"
      ],
      [
        "p",
        "Sales feedback allows customers to share how they felt about their experience with your sales team and throughout your sales process. This type of feedback is critical to helping your sales reps, training, and leadership improve and better connect with your leads and prospects."
      ],
      [
        "p",
        "Collect this type of feedback through direct, post-purchase phone or email surveys, as well as through follow-up with prospects who didn't close."
      ],
      [
        "h3",
        "4. Customer service or support feedback"
      ],
      [
        "p",
        "Customer service or support feedback is similar to sales feedback, but it instead examines a customer's experience with a service or support rep. It's critical to improving your customer service and support experience and can also provide unique feedback for your product teams regarding design, functionality, and use cases."
      ],
      [
        "p",
        "Collect this type of feedback through phone or email surveys following customer support tickets."
      ],
      [
        "h3",
        "5. Customer preference feedback"
      ],
      [
        "p",
        "Customer preference feedback simply tells you what products or services (either yours or your competitors') that your customer prefers. This information is helpful in understanding how to better position your products and better target your customers."
      ],
      [
        "p",
        "Collect this type of feedback by browsing online forums, holding focus groups, and monitoring purchase activity and trends."
      ],
      [
        "h3",
        "6. Demographic information"
      ],
      [
        "p",
        "You may not consider demographic information (such as geographical location) as feedback, but this data can be important for improving your sales and customer service as well as how you position and advertise your products. Demographic information may include location, gender, education level, marital status, and more."
      ],
      [
        "p",
        "Collect this information through website pop-up forms and post-purchase or post-service surveys."
      ],
      [
        "p",
        "Now, let's discuss how to collect customer feedback using the customer feedback loop."
      ]
    ]
  },
  {
    "title": "What is a customer feedback loop?",
    "blocks": [
      [
        "p",
        "There’s a strategic system for gathering and implementing customer feedback: The A.C.A.F. Customer Feedback Loop."
      ],
      [
        "image",
        "the a.c.a.f. customer feedback loop"
      ],
      [
        "p",
        "The customer feedback loop allows businesses to collect customer feedback and then use that feedback to improve the customer experience."
      ],
      [
        "p",
        "Here’s how it works:"
      ],
      [
        "p",
        "Ask for customer feedback"
      ],
      [
        "p",
        "Categorize the feedback"
      ],
      [
        "p",
        "Act on the feedback"
      ],
      [
        "p",
        "Follow-up with customers who shared feedback"
      ],
      [
        "p",
        "Before we dive into the specific steps, let's discuss some customer feedback loop best practices."
      ]
    ]
  },
  {
    "title": "Customer Feedback Loop Best Practices",
    "blocks": [
      [
        "p",
        "As you work to build out your customer feedback strategy, here are a few best practices for how to create a customer feedback loop that works."
      ],
      [
        "p",
        "Make sure you are using the right channels to reach your customers."
      ],
      [
        "p",
        "It's important to ensure you're meeting your customers where they are. After all, you're not going to get a lot of informative feedback if you're running your surveys on social media unless your customers are heavy social media users. If you don't know already, do some research to determine which platforms your audience use the most, and use that data to inform your customer feedback strategy."
      ],
      [
        "p",
        "Use customer feedback to improve your product or service."
      ],
      [
        "p",
        "When you collect feedback from your customers, it's important to actually act on that feedback. Customers want to feel like businesses are listening to what they have to say — and that you're invested in making the necessary changes to keep them happy."
      ],
      [
        "p",
        "Implement changes quickly."
      ],
      [
        "p",
        "Next, act on customer feedback with a sense of urgency. Try to address the low-hanging fruit (e.g., broken links on your website or outdated knowledge based articles) as quickly as possible. And where you can, be clear about timing for any of the big adjustments (e.g., product improvements or service additions) you're planning to make."
      ],
      [
        "p",
        "Communicate changes to customers."
      ],
      [
        "p",
        "Once you make improvements based on customer feedback, let them know. This is your chance to brag about how good you are at giving your customers a voice in their experience with your business."
      ],
      [
        "p",
        "And don't forget to communicate these changes on all the right channels."
      ],
      [
        "p",
        "OK, now let's dive into the customer feedback loop steps."
      ]
    ]
  },
  {
    "title": "Customer Feedback Loop Steps",
    "blocks": []
  },
  {
    "title": "Step One: Asking for Customer Feedback",
    "blocks": [
      [
        "p",
        "What questions should we ask? It depends on our goals."
      ],
      [
        "p",
        "Do we need to understand overall trends in our customer satisfaction over time?"
      ],
      [
        "p",
        "Do we need to identify customer service issues that frustrate customers?"
      ],
      [
        "p",
        "Do we need to uncover product issues to improve our product?"
      ],
      [
        "p",
        "In the following sections, we’ll uncover best practices for all scenarios."
      ],
      [
        "h3",
        "1. Questions to Understand Overall Trends in Customer Satisfaction Over Time"
      ],
      [
        "image",
        "the a.c.a.f. customer feedback loop asking for customer feedback questions to understand overall trends in customer satisfaction"
      ],
      [
        "h3",
        "1. Understanding overall trends in customer satisfaction over time"
      ],
      [
        "p",
        "To identify overall trends in customer satisfaction, we first have to get a benchmark on how happy (or unhappy) our customers are today. Then we can ask the same question at set intervals to understand how our customer satisfaction changes over time. This will help us identify trends and solve new customer issues."
      ],
      [
        "p",
        "The most popular ways to measure overall customer satisfaction trends are:"
      ],
      [
        "p",
        "Net Promoter Score (NPS)"
      ],
      [
        "p",
        "Customer Satisfaction Score (CSAT)"
      ],
      [
        "p",
        "Social media monitoring"
      ],
      [
        "p",
        "Let’s break down the pros and cons of each option."
      ],
      [
        "h3",
        "a) Net Promoter Score (NPS)"
      ],
      [
        "p",
        "Net Promoter Score (NPS) is growing in popularity for measuring the likelihood a person will recommend your product or service. It’s one question with a scale of 1 to 10:"
      ],
      [
        "image",
        "customer-feedback-nps-1"
      ],
      [
        "p",
        "Not gathering feedback today? Learn more about Alchemize Technologies Service Hub's customer feedback tool."
      ],
      [
        "p",
        "NPS is calculated by subtracting the percentage of detractors (customers who would not recommend you) from the percentage of promoters (customers who would recommend you). It’s commonly used as a tactic for measuring customer loyalty. In fact, customers who fall into the \"promoter\" category tend to have a customer lifetime value (LTV) that's 600% - 1400% higher than those in the “detractor” category."
      ],
      [
        "p",
        "In addition, according to data from Bain and Company, companies with the highest NPS in their industry tend to outgrow their competitors by at least 2x."
      ],
      [
        "p",
        "Here are the pros and cons of using NPS:"
      ],
      [
        "p",
        "The question isn’t about an emotion (i.e. how satisfied are you) but about an intention (i.e. how likely are you to refer us), which is easier to answer."
      ],
      [
        "p",
        "Easily understood by most survey respondents and by most in an organization."
      ],
      [
        "p",
        "Typically high response rates as it’s just one question."
      ],
      [
        "p",
        "Highly correlated to growth and customer loyalty."
      ],
      [
        "p",
        "Can be time-consuming to calculate without a customer feedback tool."
      ],
      [
        "p",
        "Cultural bias (ex. an “8” in America may mean something different than an “8” in Japan)."
      ],
      [
        "p",
        "Difficult to understand how good or bad a score is due to wide-ranging benchmark data."
      ],
      [
        "p",
        "Difficult to pull out themes from open-ended customer feedback."
      ],
      [
        "p",
        "Difficult to overlay this data with “more objective metrics” like usage data and CRM data so teams can understand how different cohorts of users/customers respond differently."
      ],
      [
        "p",
        "Biased based on the last touchpoint a customer had with our company and how they’re feeling in a given day."
      ],
      [
        "h3",
        "b) Customer Satisfaction Score (CSAT)"
      ],
      [
        "p",
        "Customer Satisfaction Score (CSAT) is a measurement of how satisfied a customer is with a specific interaction with a company. The question looks like this:"
      ],
      [
        "image",
        "Screen Shot 2019-05-31 at 11.23.33 AM"
      ],
      [
        "p",
        "Not gathering feedback today? Try Alchemize Technologies’s free customer feedback tool."
      ],
      [
        "p",
        "CSAT questions are often asked at the end of live chats or knowledge base articles to get an idea of how helpful the solution was for the customer. We've wrote extensively about the strategy for building a knowledge base, so we’re just skimming the surface here regarding measuring the performance."
      ],
      [
        "p",
        "Here are the pros and cons for using CSAT:"
      ],
      [
        "p",
        "Short and intuitive. It’s one simple question with clear answers."
      ],
      [
        "p",
        "The rating scale is adaptable. We can vary the answers depending on what works best for our audience (ex. emojis, text, stars, or numeric rating scales)"
      ],
      [
        "p",
        "High response rates since it’s just one question."
      ],
      [
        "p",
        "Cultural bias (a larger range is not always better, due to cultural differences in how people rate their satisfaction)."
      ],
      [
        "p",
        "Difficult to understand how good/bad a score is due to wide-ranging benchmark data."
      ],
      [
        "p",
        "Lack of actionable feedback in terms of understanding what we can improve upon as a company."
      ],
      [
        "p",
        "Difficult to overlay this data with “more objective metrics” like usage data and CRM data so teams can understand how different cohorts of users/customers respond differently."
      ],
      [
        "p",
        "Biased based on the last touchpoint a customer had with our company and how they’re feeling in a given day."
      ],
      [
        "h3",
        "c) Social media monitoring"
      ],
      [
        "p",
        "Outside of gathering data from NPS and CSAT surveys, you can also listen to what your customers are really thinking about you by using tools like Google Alerts or Mention. They help you identify social and forum mentions of your brand on websites like Facebook, Twitter, Quora, Yelp, TripAdvisor, and other third-party review sites."
      ],
      [
        "p",
        "We asked Joei Chan, Content Marketing Manager at Mention, for her take on why social media monitoring is so valuable:"
      ],
      [
        "p",
        "“People are talking about you and your competitors constantly. They could be asking for help, complaining about a bug, or raving about how much they love you. And you want to stay on top of all those conversations. Your customers' opinions matter, not just to PR & marketing, but to every team — from customer support to product development to sales."
      ],
      [
        "p",
        "But sifting through irrelevant posts on multiple channels is overwhelming and can be a huge time drain. Sometimes it's not even possible when they don't tag or link to you. That’s where monitoring comes in. Monitoring tools make it easy for you to find people talking about you, but not necessarily to you (when they don't @mention your account) — and reach out or take notes when necessary."
      ],
      [
        "p",
        "There are so many business opportunities to uncover if you know where to look.”"
      ],
      [
        "p",
        "Although there isn’t a specific survey question you can ask, it’s important to get a general pulse on what your customers are saying over time about your company."
      ],
      [
        "p",
        "Here are the pros and cons of social media monitoring:"
      ],
      [
        "p",
        "No burden on the customer to complete a survey as the \"mention\" is in their natural environment."
      ],
      [
        "p",
        "Get a true measure of what customers think about you as this method is entirely organic."
      ],
      [
        "p",
        "Difficult to measure and quantify which makes it nearly impossible to track performance over time."
      ],
      [
        "p",
        "Challenging to tie social media comments back to a CRM system at scale."
      ],
      [
        "p",
        "[VOTE] How do you monitor trends in customer satisfaction over time?"
      ],
      [
        "p",
        "What's the best way to measure trends in customer satisfaction over time? Vote to see the results from others:"
      ],
      [
        "p",
        "At Alchemize Technologies, we use NPS as our primary metric to measure customer satisfaction over time."
      ],
      [
        "p",
        "However, there are plenty of great arguments against NPS as well. It’s entirely up to weighing the pros and cons of each potential surveying method and figuring out which method works best for you. Regardless of the question we choose, it’s important to ask the same question at set intervals over time. At Alchemize Technologies, we choose to ask our NPS question monthly to keep a pulse on our customer happiness over time."
      ],
      [
        "p",
        "Asking on a the same question (i.e. NPS) on a consistent basis has two core benefits:"
      ],
      [
        "p",
        "It identifies specific pain-points in the customer journey."
      ],
      [
        "p",
        "It identifies common patterns in happy/unhappy customers."
      ],
      [
        "p",
        "First, asking the same question helps us spot pains during the customer journey. For example, let’s say after asking the same question we see these results:"
      ],
      [
        "image",
        "customer-feedback-customer-satisfaction-map"
      ],
      [
        "p",
        "The next question to ask is, “Why did customer satisfaction drop during onboarding?”"
      ],
      [
        "p",
        "However, if we didn’t consistently our customers via customer feedback surveys, we would NEVER realize that satisfaction dropped specifically during onboarding."
      ],
      [
        "p",
        "Second, asking the same question helps us identify common patterns in happy (or unhappy) customers. For example, let’s look at this fake NPS data:"
      ],
      [
        "image",
        "customer-feedback-average-nps"
      ],
      [
        "p",
        "Let’s say this company wanted to understand demographic patterns of the 3,643 NPS respondents who rated them a 9 or 10 (a.k.a. their NPS Promoters)."
      ],
      [
        "p",
        "They analyze their data and notice that 90% of their promoters were SaaS companies with 200+ employees. Now they use this data to inform their marketing & sales strategy, doubling down on companies that fit this demographic, and start seeing a 20% lift in close rates and a 54% lift in retention."
      ],
      [
        "p",
        "WABOOM!"
      ],
      [
        "p",
        "If they didn’t consistently ask for customer feedback they would not have uncovered these patterns."
      ],
      [
        "p",
        "Next, let’s narrow our customer feedback to identify trends from our customer service team."
      ],
      [
        "h3",
        "2. Questions to Identify Customer Service Issues That are Most Frustrating for Customers"
      ],
      [
        "image",
        "the a.c.a.f. customer feedback loop asking for customer feedback questions to identify customer service issues"
      ],
      [
        "p",
        "The next set of questions are for the customer support and/or customer success leader. They are focused on analyzing how their team is performing."
      ],
      [
        "p",
        "The most common questions, “How is my team doing at servicing our customers? Are our customers happy? Are we delivering fast, high quality service?”"
      ],
      [
        "p",
        "For example, after a support rep answers a question, is the customer satisfied? Here are the most common types of questions to ask to find out:"
      ],
      [
        "p",
        "Net Promoter Score (NPS)"
      ],
      [
        "p",
        "Customer Satisfaction Score (CSAT)"
      ],
      [
        "p",
        "Customer Effort Score (CES)"
      ],
      [
        "p",
        "Let’s break down the pros and cons of each option."
      ],
      [
        "h3",
        "a) Net Promoter Score (NPS)"
      ],
      [
        "p",
        "As a reminder, Net Promoter Score (NPS) measures the likelihood a person will recommend your product or service."
      ],
      [
        "image",
        "customer-feedback-nps-2"
      ],
      [
        "p",
        "Not gathering feedback today? Try Alchemize Technologies’s free customer feedback tool."
      ],
      [
        "p",
        "However, does this help us analyze the effectiveness of our support team? Is it an accurate measurement tool compared to other options out there?"
      ],
      [
        "p",
        "Potentially. Here are the pros and cons:"
      ],
      [
        "p",
        "Easily understood by most survey respondents and by most in an organization."
      ],
      [
        "p",
        "Typically high response rates as it's only one simple question."
      ],
      [
        "p",
        "Limited in the vast spectrum of emotions that one might feel after a service interaction."
      ],
      [
        "p",
        "Not all customers are created equal, some CSMs may manage a particularly challenging segment and naturally have deflated NPS responses."
      ],
      [
        "p",
        "Lack of clarity on what you’re asking or how it relates to their issue."
      ],
      [
        "p",
        "A rating scale must be universally understood — stars, thumbs, and numeric rating scales present challenges in analyzing customer feedback."
      ],
      [
        "h3",
        "b) Customer Satisfaction Score (CSAT)"
      ],
      [
        "p",
        "As a refresher, the Customer Satisfaction Score (CSAT) question measures how satisfied a customer is after a specific interaction with a company."
      ],
      [
        "image",
        "customer-feedback-csat-2"
      ],
      [
        "p",
        "Not gathering feedback today? Try Alchemize Technologies’s free customer feedback tool."
      ],
      [
        "p",
        "CSAT questions are often asked at the end of live chats or knowledge base articles to get an idea of how helpful the solution was for the customer."
      ],
      [
        "p",
        "This question shows how happy your customers were with the whole support interaction — from finding your contact information, how long it took for you to answer, the conversation they had with your team, and other follow-up conversations."
      ],
      [
        "p",
        "Here are the pros and cons:"
      ],
      [
        "p",
        "Short and intuitive. It’s one simple question with clear answers."
      ],
      [
        "p",
        "The rating scale is adaptable. We can vary the answers depending on what works best for our audience (ex. emojis, text, stars, or numeric rating scales)."
      ],
      [
        "p",
        "High response rates since it’s just one question."
      ],
      [
        "p",
        "Satisfaction is subjective and may mean different things to different people."
      ],
      [
        "p",
        "Lack of actionable feedback in terms of understanding what we can improve upon as a company."
      ],
      [
        "p",
        "Cultural bias — a larger range is not always better, due to cultural differences in how people rate their satisfaction."
      ],
      [
        "p",
        "Difficult to overlay this data with “more objective metrics” like usage data and CRM data so teams can understand how different cohorts of users/customers respond differently."
      ],
      [
        "p",
        "Biased based on the last touchpoint a customer had with our company and how they’re feeling in a given day."
      ],
      [
        "h3",
        "c) Customer Effort Score (CES)"
      ],
      [
        "p",
        "Customer Effort Score (CES) helps you measure how much effort was required by your customers to get their problem solved. Here’s the question:"
      ],
      [
        "image",
        "customer-feedback-ces"
      ],
      [
        "p",
        "Not gathering feedback today? Try Alchemize Technologies’s free customer feedback tool."
      ],
      [
        "p",
        "Measuring the difficulty of a problem resolution versus a customer’s satisfaction after the resolution is a slightly different modification to the standard CSAT question we discussed in the previous section. And unlike the NPS question, which emphasizes gaining “promoters” to recommend your business to others, the CES focuses on creating an “effortless experience” for customers."
      ],
      [
        "p",
        "Here are the pros and cons:"
      ],
      [
        "p",
        "Strongest predictor of future purchase behavior."
      ],
      [
        "p",
        "Strong predictor of referral likelihood as 81% of customers reporting high effort say they would speak negatively about the company to others."
      ],
      [
        "p",
        "Highly actionable compared to other terms such as CSAT or NPS."
      ],
      [
        "p",
        "Does not provide information regarding the customer’s overall relationship with your business. It's far more challenging to identity areas of improvement compared to all of the other options that are out there."
      ],
      [
        "p",
        "Lack of segmentation by type of customer."
      ],
      [
        "p",
        "[VOTE] How do YOU identify customer service issues that are most frustrating for customers?"
      ],
      [
        "p",
        "What's the best way to identify customer service issues that are most frustrating for customers? Vote to see the results from others:"
      ],
      [
        "p",
        "Whether you choose NPS, CSAT, or NPS, the key is asking for customer feedback after a support ticket and/or a live chat is closed."
      ],
      [
        "p",
        "This helps improve the response rate and reduce bias that could alter the response if the customer feedback survey is sent later."
      ],
      [
        "p",
        "Aside from improving the customer experience, it also gives Customer Success leaders insight into what team members are the highest performing. You can then reverse engineer qualities of top-performing CSMs to improve training and hire other top-performers."
      ],
      [
        "h3",
        "3. Questions to Uncover Product Issues to Improve Your Product"
      ],
      [
        "image",
        "the a.c.a.f. customer feedback loop asking for customer feedback questions to uncover product issues"
      ],
      [
        "p",
        "The final set of questions are typically for the founders, executive teams, and/or product team leaders."
      ],
      [
        "p",
        "The most common questions include, “How is my product doing at delivering value to our customers? Are they able to accomplish their goals with our product? How do they like X new feature? Are there any key features missing?”"
      ],
      [
        "p",
        "Success teams and their product counterparts also want to use feedback mechanisms to identify opportunities for improvement in their product. They can do this in a few ways:"
      ],
      [
        "p",
        "NPS"
      ],
      [
        "p",
        "In-app surveys"
      ],
      [
        "p",
        "Suggestion board"
      ],
      [
        "p",
        "Let’s break down the pros and cons of each option."
      ],
      [
        "h3",
        "a) Net Promoter Score (NPS)"
      ],
      [
        "p",
        "As a reminder, Net Promoter Score (NPS) measures the likelihood a person will recommend your product or service."
      ],
      [
        "image",
        "customer-feedback-nps-3"
      ],
      [
        "p",
        "Not gathering feedback today? Try Alchemize Technologies’s free customer feedback tool."
      ],
      [
        "p",
        "However, does this help us analyze product issues our customers are experiencing?"
      ],
      [
        "p",
        "Potentially. Let’s look at the pros and cons:"
      ],
      [
        "p",
        "Good high-level benchmark to help us understand how happy customers are with our product."
      ],
      [
        "p",
        "The question isn’t about an emotion (i.e. how satisfied are you) but about an intention (i.e. how likely are you to refer us), which is easier to answer."
      ],
      [
        "p",
        "Easily understood by most survey respondents and by most in an organization."
      ],
      [
        "p",
        "Typically high response rates as it’s just one question."
      ],
      [
        "p",
        "Highly correlated to growth and customer loyalty."
      ],
      [
        "p",
        "NPS is not a diagnostic — it doesn’t tell us what’s wrong with our product."
      ],
      [
        "p",
        "Hard to make actionable — we get very few pieces of qualitative feedback."
      ],
      [
        "p",
        "The biggest challenge is reaching out to these customers and getting them to expand upon the \"why\". We often have to follow up individually with ALL detractors and neutrals."
      ],
      [
        "p",
        "The biggest issue with NPS, however, is that it doesn’t dive deep enough into specific product issues. That’s where in-app product surveys can be helpful."
      ],
      [
        "h3",
        "b) In-App Surveys"
      ],
      [
        "p",
        "If you sell a software product, asking for feedback directly inside the app is a fantastic method for collecting product feedback."
      ],
      [
        "p",
        "It helps you narrow in on specific issues your customers are experiencing. However, it can also feel like paradox of choice since you can ask ANY question. Here are a few example questions that may be helpful to ask:"
      ],
      [
        "p",
        "“What is {insert product feature} helping you accomplish?”"
      ],
      [
        "p",
        "“What issues, if any, are you having with {insert product feature}?”"
      ],
      [
        "p",
        "“What features do you think we’re missing today for {insert product}?”"
      ],
      [
        "p",
        "Regardless of what questions you ask, in-app surveys often help support other commons surveys like NPS. For example, Steve Palmer, Customer Success & Growth at Knack, likes to combine a quantitative score from something like NPS with qualitative feedback, too:"
      ],
      [
        "p",
        "”NPS is important but we’re interested in more than just a quantitative score. For these reasons, we prefer the Net Promoter Score combined with custom survey questions.”"
      ],
      [
        "p",
        "There are hundreds of in-app questions you can ask. Here are the pros and cons:"
      ],
      [
        "p",
        "Lots of flexibility — you can ask whichever question you see fit, whether you’re evaluating a new design, gauging how customers feel about a new feature launch, etc."
      ],
      [
        "p",
        "Gives us access to the customer/user where they are in the app."
      ],
      [
        "p",
        "Gives us context on what the user/customer is looking at in the app right before their response."
      ],
      [
        "p",
        "Allows us to respond in-app so I can keep all of my feedback in one place."
      ],
      [
        "p",
        "Difficult to comb through open-ended responses and extract insights."
      ],
      [
        "p",
        "Low response rates."
      ],
      [
        "p",
        "No ability to throttle NPS based on if a user has recently responded to feedback — need to be able to suppress certain users."
      ],
      [
        "h3",
        "c) Feature Request Board"
      ],
      [
        "p",
        "A massive part of build a product is identifying new features customers desire. The easiest way to figure it out? Ask them!"
      ],
      [
        "p",
        "Creating a “feature request board” is a common tool for gauging product feedback from existing customers. For example, here’s the customer feedback board we use at Alchemize Technologies to help build our product."
      ],
      [
        "image",
        "customer-feedback-feature-request-board"
      ],
      [
        "p",
        "We’ve also seen other companies use Trello as a tool to publicly share their product roadmap. It’s an incredible way to crowdsource feature requests."
      ],
      [
        "p",
        "Here’s a great example from Loom — the Google Chrome extension for recording videos in seconds — who shares their roadmap publicly."
      ],
      [
        "image",
        "customer-feedback-loom"
      ],
      [
        "p",
        "According to Joe Thomas, a cofounder at Loom, publicly sharing the product roadmap has these benefits:"
      ],
      [
        "p",
        "\"There are two major reasons for publicly sharing what we plan to build for the people using Loom. First, it builds confidence with the people and companies using our software about what will be available and when. Second, it elicits more feedback from people using our software because they see what you're building which means they can agree or contest what is coming next.\""
      ],
      [
        "p",
        "Here are a few pros and cons:"
      ],
      [
        "p",
        "Customers feel that they’re an active part of building your product roadmap. It provides a place to make customers feel their voice is heard."
      ],
      [
        "p",
        "Builds a sense of community and heightened loyalty when you can collaborate with the company on ideas."
      ],
      [
        "p",
        "Provides a channel through which you can make users feel appreciated for their contributions by letting them know that you’re taking action on their suggestions."
      ],
      [
        "p",
        "Likely biased towards your highest-intent customers. The people who aren't using your product are much more likely to withhold feedback or product suggestions."
      ],
      [
        "p",
        "Low volume unless customers are explicitly prompted to suggest an idea in the board."
      ],
      [
        "p",
        "[VOTE] How do YOU gather customer feedback to improve your product?"
      ],
      [
        "p",
        "What's the best way to gather customer feedback that improves your product? Vote to see the results from others:"
      ],
      [
        "p",
        "We actually use a mixture of all three of these methods at Alchemize Technologies. But we’re always looking for new and interesting ways to gather customer feedback."
      ],
      [
        "p",
        "The next step in the A.C.A.F. Customer Feedback Loop is categorizing the feedback."
      ],
      [
        "p",
        "Get early access to free customer feedback software"
      ]
    ]
  },
  {
    "title": "Step Two: Categorizing Customer Feedback",
    "blocks": [
      [
        "image",
        "the a.c.a.f. customer feedback loop categorizing customer feedback"
      ],
      [
        "p",
        "Congrats! Now you’ve learned how to ask for customer feedback. The next step is finding a scalable system for categorizing the feedback."
      ],
      [
        "p",
        "If you don’t organize your feedback, it'll probably turn into an endlessly scrolling spreadsheet. Yikes, this hurts my brain just thinking about it."
      ],
      [
        "image",
        "customer-feedback-spreadsheet"
      ],
      [
        "p",
        "How do you organize your customer feedback? There are a typically three main categories you can bucket customer feedback into:"
      ],
      [
        "p",
        "Product feedback"
      ],
      [
        "p",
        "Customer service feedback"
      ],
      [
        "p",
        "Marketing & sales feedback"
      ],
      [
        "p",
        "You can also break down each macro category into different subcategories which we’ll cover below. It’s quickly worth noting you’ll save time by using customer feedback software to help with organizing your feedback — versus compiling data into spreadsheets and running time-consuming PivotTables and VLookups to dissect trends."
      ],
      [
        "p",
        "According to Scott Tran, founder of Support Driven, it's vital to factor in both positive and negative feedback (regardless of category)."
      ],
      [
        "p",
        "\"How can you make good decisions for the customer without listening to customers? You need to listen to the good, the bad, and the ugly feedback to make good decisions.\""
      ],
      [
        "h3",
        "1. Product Feedback"
      ],
      [
        "p",
        "After you ask for product feedback (the first step in the A.C.A.F. Customer Feedback Loop), you’ll get a massive spreadsheet of information."
      ],
      [
        "p",
        "However, you’ll want to bucket that into different subcategories. Here are a few of the most common ones:"
      ],
      [
        "p",
        "Major product bugs. These are extremely urgent issues that prevent users from getting the core value out of your product. For example, if you have an instant messaging product and users cannot send a message."
      ],
      [
        "p",
        "Minor product bugs. These are minor issues that don’t distract from the core product value. For example, using the same hypothetical messaging product, this would be if your users couldn’t insert a specific emoji into their message."
      ],
      [
        "p",
        "Feature requests. We covered feature requests extensively in the previous section of the A.C.A.F. Customer Feedback Loop framework. The next step is prioritizing feedback based on a mixture of volume of requests, potential impact of building that feature, and opportunity costs associated with each choice. Here’s a great guide from Trello on how to manage feature requests."
      ],
      [
        "p",
        "You can manually categorize this feedback using a spreadsheet, assigning labels to specific columns, then creating a PivotTable or V-Lookup … but this can be time-consuming."
      ],
      [
        "p",
        "An easier way is leveraging a customer feedback tool that helps you categorize the feedback by assigning smart tags and bucketing everything into categories automatically. Alchemize Technologies offers customer feedback tool to help with exactly this."
      ],
      [
        "h3",
        "2. Customer Service Feedback"
      ],
      [
        "p",
        "The next main category is getting feedback about your customer service. The three most common places to ask for feedback is:"
      ],
      [
        "p",
        "Live chat"
      ],
      [
        "p",
        "Knowledge base articles"
      ],
      [
        "p",
        "Email follow-up (after support case is closed)"
      ],
      [
        "p",
        "When you end a live chat you’ll often see a survey:"
      ],
      [
        "image",
        "customer-feedback-live-chat-software"
      ],
      [
        "p",
        "Or at the bottom of a knowledge base article when you’re done reading:"
      ],
      [
        "image",
        "customer-feedback-knowledge-base"
      ],
      [
        "p",
        "Or after you closed a support ticket and you get sent a follow-up email:"
      ],
      [
        "image",
        "customer-feedback-email-follow-up"
      ],
      [
        "p",
        "Regardless of how the feedback survey is sent, all the data will get aggregated into a central place to analyze your customer feedback."
      ],
      [
        "p",
        "This makes it easy to identify patterns in your reporting to find answers to these common questions:"
      ],
      [
        "p",
        "\"What are the most commonly asked questions?\""
      ],
      [
        "p",
        "\"What knowledge base articles don’t give users the answers they’re looking for?\""
      ],
      [
        "p",
        "\"What is our average response time in live chat?\""
      ],
      [
        "p",
        "\"During what stage in the customer journey do people get stuck?\""
      ],
      [
        "p",
        "Building a sustainable system for analyzing customer service is vital for our business growth. If we don’t know where people are frustrated, we can’t improve our customer service."
      ],
      [
        "p",
        "If we can’t improve our service, our customers will leave for another company who will."
      ],
      [
        "h3",
        "3. Marketing & Sales Feedback"
      ],
      [
        "p",
        "The final category of organizing customer feedback is focused on your marketing and sales."
      ],
      [
        "p",
        "Let’s say one of your sales reps mistakenly promised a feature that wasn’t ready for the next six months. After a customer signs a contract, or submits their first monthly payment, that will likely elicit this customer response:"
      ],
      [
        "image",
        "customer-feedback-1"
      ],
      [
        "p",
        "Your customer success team is now destined to get practice on dealing with angry customers. They were promised something by sales that didn’t deliver."
      ],
      [
        "p",
        "The same can happen with marketing. For example, pretend your marketing team mistakenly writes that your product is compatible with Microsoft Outlook on the website. A customer purchases your product, because it’s supposedly compatible with Microsoft Outlook, which they later learn is not true. That will cause massive headaches for your Support team later down the road."
      ],
      [
        "p",
        "If you have a tight customer feedback loop for your marketing and sales teams, these headaches will be entirely avoided."
      ],
      [
        "p",
        "Another strategy for categorizing customer feedback comes from Justin Wilcox of Customer Development Labs. He suggests using Post It Notes to visually categorize different buckets of feedback."
      ],
      [
        "p",
        "”The first thing I do is go through my notes and bold the salient points. Then I write up an (online) Post It note for each of the nuggets in one of my interviews. As I create the Post Its, I group common themes together. Once I’m finished creating the Post Its, I usually have quite a mess. To clean that up, I get rid of any Post It that was only mentioned by one customer and keep everything that was mentioned twice or more."
      ],
      [
        "p",
        "Next, I prioritize the groups of Post Its based on how many customers mentioned those concepts. Finally, I create a summary with the core concepts and screen shots of the Post Its. Now I have an easy to read report of the findings, in order of importance, complete with real customer quotes!\""
      ]
    ]
  },
  {
    "title": "Step Three: Customer Feedback Analysis",
    "blocks": [
      [
        "image",
        "the a.c.a.f. customer feedback loop customer feedback analysis"
      ],
      [
        "p",
        "Now that you’ve categorized your customer feedback, it’s time to act on it. The first step is sharing the feedback with these three teams:"
      ],
      [
        "p",
        "Product team"
      ],
      [
        "p",
        "Customer Support team"
      ],
      [
        "p",
        "Marketing and Sales team(s)"
      ],
      [
        "p",
        "You can either share feedback in real time by using email alerts or Slack alerts."
      ],
      [
        "image",
        "customer-feedback-slack"
      ],
      [
        "p",
        "Or you can share the customer feedback at set intervals such as daily, weekly, or monthly digests."
      ],
      [
        "p",
        "Regardless of when you share the feedback, it’s vital that you do share the feedback. We’ve found that too many times companies ask for feedback but don’t do anything with it."
      ],
      [
        "p",
        "Why ask for customer feedback if it’s just going to sit idle in a spreadsheet?"
      ],
      [
        "p",
        "We asked Ellie Wilkinson, Sr. Manager of Customer Success at Moz, how she implements customer feedback from surveys:"
      ],
      [
        "p",
        "”Customer satisfaction survey data is an invaluable source of new ideas to test as well as a great gauge at how to prioritize improvements. Having this kind of data helps us get into the mind of our customers, make a case to try something new, and even estimate the impact that an improvement will have on user experience.\""
      ],
      [
        "p",
        "The key is sharing it with the correct teams at intervals (real time, daily, weekly, monthly) they prefer ... regardless of whether it's a new product idea or making improvements on existing products."
      ],
      [
        "p",
        "Another consideration is who are the people filling out these surveys in the first place. Yes, we should always share customer feedback with the right teams, but sometimes the decision-maker isn't who ends up being surveyed. We asked Matt Hogan, Head of Customer Success at Intricately, to weigh in on this topic:"
      ],
      [
        "p",
        "“The #1 mistake is understanding who controls the power on your customer's end. The end users could be giving you 10's, but the decision-maker doesn't get surveyed and isn't seeing the ROI. The decision-maker ultimately makes decisions based on quantitative results and not the end-users feedback. The best way to handle this is to maintain the perspective that this could be happening, and use the end-user's feedback as leverage for getting on the phone with the decision-maker.”"
      ],
      [
        "p",
        "It's important to know who is making decisions on the customer’s side. All too often, we survey people who don’t hold decision-making power, which gives us a skewed view of our data and what we can do about it"
      ],
      [
        "p",
        "The final step is then following-up with customers that have provided feedback. That’s where most companies fall short."
      ]
    ]
  },
  {
    "title": "Step Four: Following Up on Feedback",
    "blocks": [
      [
        "image",
        "the a.c.a.f. customer feedback loop following up on customer feedback"
      ],
      [
        "p",
        "Regardless of what type of feedback we share with a company, we simply desire two things:"
      ],
      [
        "p",
        "That it's easy for us to give feedback"
      ],
      [
        "p",
        "That we feel like our voice is being heard"
      ],
      [
        "p",
        "The first can be solved with customer feedback software. The second is a little tougher."
      ],
      [
        "p",
        "What's the core problem? People don’t share feedback with companies because they feel like they’re talking to a wall. It's true: 53% of shoppers believe their feedback doesn't go to anyone who can actually act on it."
      ],
      [
        "p",
        "THAT IS CRAZY!"
      ],
      [
        "p",
        "If we don’t make our customers feel appreciated for their feedback, both positive and negative, they simply won’t give feedback. If we don’t get customer feedback we risk our business failing."
      ],
      [
        "p",
        "When asked Curtis Morris, CEO at Qualaroo, he agreed it’s vital to follow up with survey respondents:"
      ],
      [
        "p",
        "“Closing the loop with customers that complete your satisfaction survey is both the most important and most ignored step in a good customer satisfaction campaign. Ensuring that your team can acknowledge and thank anyone that completed the survey (close the loop) is critical to ensuring that customers will continue to provide you feedback.\""
      ],
      [
        "p",
        "If we don't routinely follow-up with customers, we risk losing trust with them. We asked Nils Vinje, VP of Customer Success at Rainforest QA, to elaborate on this topic:"
      ],
      [
        "p",
        "”Whether you use NPS or a general customer satisfaction survey, the most common mistake I see people make is doing a lot of work to put the system in place without doing the work to get teams/the company ready to act on the feedback that is collected. If a customer tells you the exact same feedback twice, meaning you didn't address the issue after they raised it in the first survey, you will lose credibility and they may not be willing to keep filling out your surveys in the future."
      ],
      [
        "p",
        "You can't act and deliver on every piece of feedback that comes through but you can address every piece of feedback that comes through in some way. Providing a response, even if what the customer is requesting is not something you will do, is always better than no response at all or 'it's on the roadmap.' Be very clear and you will build trust.\""
      ],
      [
        "p",
        "But what makes our customers feel like they're being heard?"
      ],
      [
        "p",
        "Well, first things first, they desire a prompt response time. We can do this by:"
      ],
      [
        "p",
        "Publishing a report with our customer feedback so far and how we’ve implemented it"
      ],
      [
        "p",
        "Using a public feature request Trello board (like this example from Loom)"
      ],
      [
        "p",
        "Mailing thank you letters to people who gave you incredible feedback"
      ],
      [
        "p",
        "Personalizing an email response (beyond a canned template) genuinely thanking them for taking time out of their busy schedules to give feedback"
      ]
    ]
  },
  {
    "title": "Closing the Customer Feedback Loop",
    "blocks": [
      [
        "p",
        "When customers feel like their voices are being heard — and that something will be done about it — they aren’t afraid to share their opinions."
      ],
      [
        "p",
        "It’s our responsibility as a business to follow up with customers who share feedback. If we don’t, they won’t share feedback later on, and we run a higher risk of business failure because we’re not capturing the good and bad feedback from our customers."
      ],
      [
        "p",
        "Additionally, if you have thoughts on gathering customer feedback, we’d love to hear from you. Send us a Tweet over at @HubSpot about how you gather customer feedback. Good luck!"
      ]
    ]
  },
  {
    "title": "Start Turning Customers Into Promoters",
    "blocks": [
      [
        "p",
        "Use Alchemize Technologies’s customer service software to connect with customers, and grow through their success."
      ],
      [
        "p",
        "Created By"
      ],
      [
        "p",
        "Scott Tousley"
      ],
      [
        "p",
        "Growth Marketing Team Lead @ Alchemize Technologies"
      ],
      [
        "p",
        "Scott Tousley: twitter"
      ],
      [
        "p",
        "Scott Tousley: linkedin"
      ]
    ]
  }
];
export default function FeedbackStrategy(){
 useEffect(()=>{window.scrollTo(0,0)},[]);
 return <main className="fbr-page"><div className="fbr-wrap fbr-crumb"><Link to="/service">Service Hub</Link> › <Link to="/feedbackmanagement">Customer Feedback Software</Link></div><header className="fbr-hero"><div className="fbr-wrap"><h1>Customer Feedback Strategy: The Only Guide You'll Ever Need</h1><p>How to gather, share, and implement customer feedback that will skyrocket your business growth by helping your customers succeed.</p></div></header><div className="fbr-wrap fbr-layout"><aside className="fbr-toc"><h3>Guide modules</h3>{sections.map((s,i)=>s.title&&<a key={i} href={`#feedback-section-${i}`}>{s.title}</a>)}<Link to="/customerfeedback">Creating feedback surveys</Link><Link to="/customersatisfactionsurvey">Free survey templates</Link></aside><article className="fbr-article">{sections.map((s,i)=><section key={i} id={`feedback-section-${i}`}>{s.title&&<h2>{s.title}</h2>}{s.blocks.map(([kind,value],j)=>kind==='image'?<div key={j} className="fbr-image" aria-label={value}/>:kind==='h3'?<h3 key={j}>{value}</h3>:<p key={j}>{value}</p>)}</section>)}<Link className="fbr-btn" to="/feedbackmanagement">Explore customer feedback software</Link></article></div></main>
}
