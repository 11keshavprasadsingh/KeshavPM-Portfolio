export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  tag: string;
  image: string;
  problem: string;
  context: string;
  approach: string;
  solution: string;
  impact: string;
  role?: string;
  duration?: string;
  timeline?: string;
  content?: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  impact: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "return-prevention-ai",
    title: "AI-Powered Return Prevention",
    description: "Predictive modeling and NLP system to optimize e-commerce margins by reducing returns by 15-20%.",
    tag: "AI / ML",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    problem: "High return rates are a major margin eroder for e-commerce. Identifying the root cause of returns (especially non-obvious ones) is complex and manual.",
    context: "Product Lead for Margin Optimization and Analytics platforms.",
    approach: "Built a platform using predictive models, NLP for return reason classification, and a decision engine to intervene at high-risk points.",
    solution: "Implemented an automated decision engine that analyzes user history and product NLP metadata to flag and prevent likely returns before purchase finalized.",
    impact: "15-20% reduction in e-commerce returns during concept validation, leading to direct margin improvement.",
    role: "Lead PM",
    duration: "6 Months",
    timeline: "Q2 2025",
    content: `# AI-Powered Return Prevention & Margin Recovery Platform

## Introduction of concept

- **Problem:** E-commerce return rates (25–40%) are hurting margins
- **Insight:** Most returns are predictable *before purchase*
- **Solution:** AI decision engine across pre-purchase, post-purchase, and warehouse stages
- **Impact:** ₹40–80 Cr annual savings potential + 15–20% return reduction

## Idea/Problem

E-commerce platforms have optimized for **processing returns**, not preventing them.

- Return rates: **25–40% (fashion category)**
- High reverse logistics cost
- Uniform handling of all returns
- Fraud detected too late

This creates a system that is **efficient but not intelligent**.

## Key Insight

Returns are not a logistics problem — they are a **decision problem**

Through behavioral analysis:

- Users intentionally order multiple sizes
- Size charts are ignored
- Product mismatch drives dissatisfaction

**Most returns are predictable before checkout**

## Goals & Metrics

**North Star:** Reduce return rate by **15–20%**

**Supporting Metrics:**

- Auto resolution rate → 70%
- Cost per return → ↓ 40%
- Keep-it acceptance → >30%

**Guardrails:**

- Maintain customer NPS
- Fraud false positives <2%

**Trade-off:**

- Accept slight conversion drop (1–2%)

## Solution

A system that introduces AI decision-making across 3 stages:

### 1. Pre-Purchase (Prevention Layer)

- Predict return probability
- Provide nudges:
    - Size recommendation
    - Product alternatives
    - Fit warnings

Goal: Prevent avoidable returns

### 2. Post-Purchase (Decision Layer)

- Classify return reason using NLP
- Detect fraud signals
- Evaluate:
    - Cost
    - Customer value
    - Product price

Output:

- Refund
- Exchange
- Keep-it offer

### 3. Warehouse (Verification Layer)

- Computer Vision ensures:
    - Color match
    - Pattern match
    - SKU accuracy

Goal: Eliminate mismatch-based returns

## Execution

System built using:

- Return Risk Prediction Model (ML)
- NLP Classifier for return reasons
- Decision Engine (rules + AI)
- Workflow orchestration system

**PM Role:**

- Defined decision points across journey
- Balanced cost vs experience trade-offs
- Designed feedback loop for continuous learning

## Impact

If implemented at scale:

- Return rate ↓ 15–20%
- Automation ↑ 70%
- Return cost ↓ 40%
- Keep-it adoption ~30%

Estimated savings: **₹40–80 Cr annually**

## Learnings

- Prevention drives highest ROI
- AI requires strong guardrails
- Personalization improves outcomes
- Systems must continuously learn`
  },
  {
    id: "ai-trust-copilot",
    title: "AI-Powered Trust Copilot",
    description: "Multi-agent system leveraging LLMs to guide user decisions on social media platforms in real-time.",
    tag: "AI / GenAI",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    problem: "Users on social media platforms struggle with complex trust and safety decisions. Traditional static guides often fail to address dynamic fraud patterns.",
    context: "Lead Product Manager focused on GenAI implementations for platform integrity and trust.",
    approach: "Designed a multi-agent architecture using LLM-based conversational agents. Integrated real-time fraud detection signals into the agent's decision-making loop.",
    solution: "Developed an AI-powered Copilot that simulates human-in-the-loop interactions, providing trust scoring and actionable guidance to users as they navigate the platform.",
    impact: "Successfully prototyped and validated real-time trust guidance, significantly reducing the gap between signal detection and user action.",
    role: "Lead PM",
    duration: "4 Months",
    timeline: "Q3 2023",
    content: `# AI Social Media Trust Copilot
Detecting AI-generated content, scam ads & misleading narratives

## Context

Social media has evolved from user-generated content platforms into ecosystems increasingly dominated by AI-generated media. Platforms like Meta (Instagram) and TikTok are witnessing a surge in synthetic images, videos, and AI-generated personas.

What makes this shift concerning is not just the volume of content — but its **believability**.

Users today face three key risks:

- **Financial Risk:** Scam ads mimicking real brands
- **Authenticity Risk:** AI-generated influencers
- **Misleading Content Risk:** Example — A realistic video showing a person jumping off an 8-story building and walking away unharmed

The problem is no longer fake vs real — it is **believably misleading vs trustworthy**

## Opportunity

Instead of treating this as a moderation problem, I reframed it as a **user decision problem**. What if users could verify content at the moment of doubt?

Every scroll is a decision moment:

- Should I trust this?
- Should I click this?
- Should I engage with this content?

Users are constantly validating content subconsciously — but without tools.

## Product Vision
A real-time Trust Copilot that helps users evaluate content before they engage.

## Key Insights

- Users trust visuals more than verification
- Fraud is no longer obvious — it blends into normal content
- Users feel doubt but lack tools to act
- Trust exists on a spectrum, not binary

**Build a system that enhances judgment — not replaces it**

## Why This Matters

- ~5M users/day exposed to risky content
- ~25,000 users/day fall for scams
- ~₹5 crore/day financial loss

### Behavioral Impact

- 200K–500K users/day influenced by misleading content
- Youth exposure to harmful narratives
- Gradual erosion of platform trust

## Solution

The solution introduces a **progressive, user-driven Trust Copilot**, where AI is triggered only when needed.

### 1. Neutral Default State
⚪ Neutral (not evaluated) - Ensures scalability by avoiding unnecessary AI computation

### 2. Long-Press Copilot
Users can long-press a post to trigger analysis:
- AI-generated probability
- Fraud risk
- Content risk
- Explanation

### 3. Conversational Copilot (@TrustAgent)
Users can ask: “@TrustAgent is this real?” System replies with authenticity, risk, and explanation.

### 4. Crowd Intelligence Layer
Trust signals emerge only after multiple users interact. System aggregates signals → generates classification.

### 5. Passive Trust Signals
🟢 Safe | 🟡 Caution | 🔴 High Risk indicators.

## Architecture
The system follows an **on-demand, event-driven architecture**. AI is triggered by **user intent, not content volume**.

### System Components
- Content Analysis Agent
- Fraud Risk Engine
- Reputation Engine
- Copilot (LLM)
- Crowd Intelligence Engine

## 🔧 Prototype
Built using **Streamlit**, **Python**, and AI-assisted development (ChatGPT) to validate:
- Neutral state transitions
- On-demand analysis accuracy
- Conversational @TrustAgent interaction

## Impact
- 10–15% reduction in scam engagement
- ₹100–200 Cr annual fraud prevention potential
- Improved trust perception through transparent explainability`
  },
  {
    id: "merchant-reporting-api",
    title: "Merchant Reporting API & SaaS",
    description: "Core reporting product for UK/EU merchants that increased engagement by 30% and saved $200k/year.",
    tag: "Fintech / SaaS",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    problem: "Merchants required business-critical reports but lacked efficient delivery mechanisms. Manual reporting was slow and operationally expensive.",
    context: "Product Manager at Paysafe, managing Fraud, Risk, and Reporting workflows.",
    approach: "Architected a Reporting API for UK/EU acquiring merchants. Wireframed and configured a Report Scheduler for automated delivery.",
    solution: "Launched a scalable SaaS reporting platform that allowed partners to automate reconciliations and receive insights via API.",
    impact: "30% increase in merchant engagement, ~$200k reduction in operational costs, and 2-week reduction in deployment time per request."
  },
  {
    id: "merchant-onboarding-optim",
    title: "Automated Merchant Onboarding",
    description: "Strategic analytics initiative that tripled automated onboarding rates from 20% to 60%.",
    tag: "Fintech / Analytics",
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=800&auto=format&fit=crop",
    problem: "High drop-off rates during merchant onboarding were stalling growth. The process was primarily manual and lacked visibility into friction points.",
    context: "Product Manager focused on Merchant Onboarding and Lifecycle flow.",
    approach: "Established North Star metrics for onboarding. Set up deep-funnel analytics to identify exactly where merchants were dropping off.",
    solution: "Redesigned onboarding steps based on drop-off data and implemented automated verification paths for low-risk segments.",
    impact: "Accelerated automated onboarding from 20% to 60%, significantly reducing Time-to-Live for new merchants."
  }
];

export const EXPERIENCE: WorkExperience[] = [
  {
    company: "Paysafe",
    role: "Product Manager",
    period: "2017 - 2024",
    impact: [
      "Led product initiatives for Fraud, AML, and KYC, improving real-time transaction monitoring and risk decisioning for global payments.",
      "Accelerated the automated onboarding process of merchants from 20% to 60% through data-driven friction reduction.",
      "Founded the first analytics function at Paysafe India office, centralizing data and enabling scalable reporting.",
      "Managed and mentored a team of 2 PMs and 3 contractors, fostering cross-functional alignment across multiple business units."
    ]
  },
  {
    company: "Deloitte",
    role: "Consultant",
    period: "2013 - 2017",
    impact: [
      "Worked on strategic enterprise analytics and BI transformation programs for Fortune 500 clients in Pharma and BFSI.",
      "Designed and developed interactive dashboards in Tableau and SSRS to support executive decision-making.",
      "Developed and optimized complex SQL stored procedures and SAP HANA views for high-performance analytical reporting."
    ]
  },
  {
    company: "Polaris Financial Technology",
    role: "Consultant",
    period: "2011 - 2013",
    impact: [
      "Collaborated on technical implementations for financial services clients, focusing on data processing and reporting systems."
    ]
  }
];

export const SKILLS = {
  product: ["Product Strategy", "Market Analysis", "Agile & Scrum", "Product Lifecycle", "Roadmap Development", "Data-Driven PM", "SAFe 6.0"],
  tools: ["Tableau", "SQL", "Jira", "Confluence", "Mixpanel", "Figma", "Excel", "Crystal Reports"],
  tech: ["LLMs / GenAI", "Python", "Streamlit", "API Design", "Cloud Infrastructure", "SAP HANA", "SSRS"]
};

export const INDUSTRIES = ["Fintech", "BFSI", "Retail Banking", "Health Insurance", "Life Science"];

export const CERTIFICATIONS = [
  {
    name: "Post Graduate in Product Management",
    issuer: "Duke CE (upGrad)",
    period: "2019 - 2020"
  },
  {
    name: "SAFe 6.0 Agilist Certified",
    issuer: "SAFe",
    period: "2024"
  }
];

export const EDUCATION = {
  school: "NIT Rourkela",
  degree: "Bachelor of Technology",
  major: "Computer Science & Engineering",
  period: "2007 - 2011"
};

export const PERSONAL_INFO = {
  name: "Keshav Prasad Singh",
  title: "Product Manager",
  heroTitle: "Building AI-native products with data-driven precision.",
  heroSubtitle: "Fintech Product Manager (13+ years) specialized in Fraud, Risk, and AI-driven growth systems. Currently building LLM-powered copilots.",
  about: "Fintech Product Manager with 13+ years of experience in Merchant Reporting, Fraud & Risk, and Transaction Lifecycle. Proven ability to deliver high-impact features and streamline decision workflows. Now building AI-native products including LLM-powered copilots and multi-agent architectures."
};
