import PdfAnalyzer from './pdf-analyzer/PdfAnalyzer';
import AIContest from './ai-productivity-challenge/AIContest';
import WebScrapingBlog from './ai-powered-web-scraping-and-reporting/WebScrapingBlog';
import ShadowLightBlog from './shadowlight/ShadowLightBlog';
import AzureSandboxBlog from './azure-sandbox/AzureSandboxBlog';
import StrapiBlog from './strapi-blog/StrapiBlog';
import AgenticAIBlog from './agentic-ai/AgenticAIBlog';
import DocExtractBlog from './doc-extract-research/DocExtractBlog';
import AnalyticsToAIBlog from './analytics-to-ai/AnalyticsToAIBlog';
import LessonsFromBuildingWebsites from './website-building/LessonsFromBuildingWebsites';
import FrontendDebuggingBlog from './frontend-debugging/FrontendDebuggingBlog';

export const blogs = [
{
    id: 1,
    file: 'pdf-analyzer',
    category: 'ai',
    title: 'Financial Analyzer: From PDFs to Interactive Insights',
    excerpt: 'Turn messy financial PDFs into analyzable, interactive insights. Upload a PDF, extract structured metrics via LLM Model, visualize trends, preview the exact PDF page for each data point, and ask contextual questions with a RAG-backed chat.',
    date: 'October 28, 2025',
    author: '',
    tags: ['Financial Analysis', 'AI Chatbot', 'PDF Processing'],
    component: PdfAnalyzer,
}, {
    id: 2,
    file: 'ai-productivity-challenge',
    category: 'team',
    title: 'AI Productivity Challenge: Empowering Innovation',
    excerpt: 'Celebrating our team\'s journey in harnessing AI for enhanced productivity. Discover innovative solutions from our winners - from AI Decision Memory Systems to intelligent workflow automation - and how our team is building an AI-integrated future.',
    date: 'January 19, 2026',
    author: '',
    tags: ['AI', 'Productivity', 'Innovation', 'Team Learning'],
    component: AIContest,
}, {
    id: 3,
    file: 'ai-powered-web-scraping-and-reporting',
    category: 'ai',
    linkedinUrl: 'https://www.linkedin.com/pulse/ai-powered-web-scraping-why-real-challenge-collecting-u7mff',
    linkedinTitle: 'AI-Powered Web Scraping: Why the Real Challenge Is Not Collecting Data',
    title: 'Building an AI-Powered Web Scraping & Report Generation System',
    excerpt: 'A comprehensive technical deep dive into combining async web crawling, document parsing, and LLM integration. Learn how to solve engineering challenges like async-sync context handling, model fallbacks, and smart content extraction in a Streamlit application.',
    date: 'February 2, 2026',
    author: '',
    tags: ['Web Scraping', 'AI', 'LLM', 'Python', 'Streamlit'],
    component: WebScrapingBlog,
}, {
    id: 4,
    file: 'shadowlight',
    category: 'team',
    title: 'ShadowLight: AI-Powered Accessibility in Record Time',
    excerpt: 'How our intern team leveraged AI to build a production-ready Chrome extension in just 2 weeks. Discover the technical architecture, AI-accelerated development workflow achieving 50% faster build time, and the four powerful features built by our talented intern team.',
    date: 'February 16, 2026',
    author: 'FlairMinds Intern Team',
    tags: ['AI', 'Chrome Extension', 'Accessibility', 'React', 'TypeScript', 'Intern Project'],
    component: ShadowLightBlog,
}, {
    id: 5,
    file: 'azure-sandbox',
    category: 'cloud',
    title: 'Inside Azure App Service Sandboxing: How Microsoft Secures Multi-Tenant Cloud Applications',
    excerpt: 'A deep-dive into the sandboxing mechanism that makes Azure App Service secure and reliable for multi-tenant workloads. Discover how Microsoft enforces isolation, governs shared resources, and eliminates the noisy-neighbor problem at cloud scale.',
    date: 'March 2, 2026',
    author: 'FlairMinds',
    tags: ['Azure', 'App Service', 'Cloud Security', 'Multi-Tenant', 'PaaS', 'DevOps'],
    component: AzureSandboxBlog,
}, {
    id: 6,
    file: 'strapi-blog',
    category: 'web',
    title: 'Decoupling Content from Code: Strapi-Powered CMS Architecture',
    excerpt: 'How we implemented Strapi as a headless CMS to decouple content management from frontend code — enabling faster content publishing, zero-deployment updates, and scalable content workflows for the entire team.',
    date: 'March 13, 2026',
    author: 'FlairMinds',
    tags: ['Strapi', 'CMS', 'Headless CMS', 'API', 'Content Architecture', 'GraphQL'],
    component: StrapiBlog,
}, {
    id: 7,
    file: 'agentic-ai',
    category: 'ai',
    title: 'From Chatbots to Digital Employees: The Rise of Agentic AI & Multi-Agent Systems',
    excerpt: 'Explore the architectural shift from passive Generative AI to autonomous Agentic Systems. A deep technical guide covering the ReAct reasoning loop, Multi-Agent System architecture, decision frameworks, reliability engineering, and key implementation considerations.',
    date: 'March 18, 2026',
    author: 'FlairMinds Team',
    tags: ['Agentic AI', 'Multi-Agent Systems', 'LLM', 'ReAct', 'AI Architecture', 'RAG', 'LangGraph'],
    component: AgenticAIBlog,
}, {
    id: 8,
    file: 'doc-extract-research',
    category: 'ai',
    title: 'Benchmarking Modern Document Intelligence: OCR, VLMs, and Layout Parsers',
    excerpt: 'A comprehensive benchmarking study comparing PaddleOCR, LlamaParse, Gemini Vision, PyMuPDF4LLM, MinerU, and Azure Document Intelligence across various document types. We evaluate their performance on digital text, scanned images, complex tables, charts, and handwritten notes.',
    date: 'April 23, 2026',
    author: 'FlairMinds Research',
    tags: ['Document Intelligence', 'OCR', 'RAG', 'VLM', 'AzureDI'],
    component: DocExtractBlog,
}, {
    id: 9,
    file: 'analytics-to-ai',
    category: 'ai',
    layout: 'light',
    title: 'Beyond Dashboards: From Business Intelligence to AI',
    excerpt: '12 years in analytics and what machine learning is changing. Three real examples - predictive modelling that challenged an assumption, semantic search for intelligent data matching, and AI-assisted customer intelligence - show how analytics is moving from reporting to decision-making.',
    date: 'October 30, 2026',
    author: 'Rashmi Deolasi',
    tags: ['Business Intelligence', 'Data Analytics', 'Machine Learning', 'Artificial Intelligence', 'Generative AI', 'Data Science', 'NLP'],
    component: AnalyticsToAIBlog,
}, {
    id: 10,
    file: 'lessons-from-building-client-websites',
    category: 'web',
    linkedinUrl: 'https://www.linkedin.com/pulse/9-lessons-from-building-websites-real-clients-flairmindssoftware-gyycc',
    linkedinTitle: '9 Lessons from Building Websites for Real Clients',
    title: 'Lessons from Building Websites for Real Clients',
    excerpt: 'What working on real client websites taught me about content, feedback, responsive design and why a design the client dislikes isn\'t always a bad one.',
    date: 'October 5, 2026',
    author: 'Manish',
    tags: ['Website Design', 'Client Work', 'Design Process', 'Responsive Design'],
    component: LessonsFromBuildingWebsites,
}, {
    id: 11,
    file: 'frontend-bugs-hard-to-debug',
    category: 'web',
    layout: 'light',
    title: 'Why Frontend Bugs Are the Hardest to Chase Down',
    excerpt: 'Why are frontend bugs so hard to find? The bugs that cost the most time, from race conditions to hydration errors, and a 5-step method to debug and fix them.',
    date: 'November 20, 2026',
    author: 'Gaurav Singh',
    tags: ['frontend debugging', 'React', 'race condition', 'Chrome DevTools', 'Playwright'],
    component: FrontendDebuggingBlog,
}
];
