import type { Project } from "@/types/project";

/**
 * Single source of truth for projects, drawn from PORTFOLIO_CONTENT.md.
 * Components read from here — never hardcode project content in the UI.
 */
export const projects: Project[] = [
  {
    slug: "misnad",
    name: "Misnad",
    arabicName: "مِسناد",
    category: "Generative AI / FinTech / Contract Analysis",
    cardAchievement: "AMAD FinTech Hackathon Finalist",
    summary:
      "An AI-powered financial contract analysis platform that helps users understand complex agreements by extracting key obligations, financial terms, and risks before signing.",
    coverImage: "/images/projects/misnad/misnad-cover.png",
    cardImageFit: "contain",
    status: "MVP — Finalist Project in AMAD FinTech Hackathon",
    featured: true,
    problem:
      "Financial contracts often contain complex legal language and detailed financial obligations that are difficult for many users to fully understand before signing. Important details such as fees, payment commitments, penalties, and early settlement conditions can be overlooked, which may lead to unexpected financial responsibilities or decisions made without full understanding. Misnad targets individuals and businesses who need a clearer understanding of financial agreements, especially financing and loan-related contracts.",
    solution:
      "Misnad is an AI-powered contract analysis platform that helps users understand financial contracts by transforming complex documents into clear and structured insights. Users can upload their contracts, and the system analyzes the document to extract important financial and contractual information. Misnad can process both regular PDF documents and scanned files using OCR technology.",
    role: [
      "Product ideation",
      "System architecture",
      "Frontend development",
      "Backend development",
      "AI integration",
      "Prompt engineering",
      "OCR integration",
      "Financial analysis logic",
      "UI/UX decisions",
      "Testing",
    ],
    features: [
      "Contract upload and analysis",
      "OCR for scanned documents",
      "Financial terms extraction",
      "Clause simplification",
      "Arabic and English support",
      "Personalized financial analysis",
      "PDF contract viewer",
      "RAG-based legal information retrieval",
    ],
    technologies: [
      { category: "AI & Data", items: ["Gemini", "OpenRouter", "OCR", "RAG"] },
      {
        category: "Backend",
        items: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM"],
      },
      {
        category: "Frontend",
        items: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      },
    ],
    challenges: [
      "Processing scanned PDF documents that are image-based rather than searchable.",
      "Ensuring reliable and predictable AI output structure for the application.",
      "Preventing hallucinated financial information not present in the contract.",
      "Accurately extracting clauses and financial terms across varied contract styles.",
      "Supporting both Arabic and English contracts with different terminology and formatting.",
      "Managing external AI provider limitations such as rate limits and failed requests.",
    ],
    howSolved: [
      "Implemented OCR support to process scanned PDF documents and convert images into analyzable text.",
      "Designed structured output schemas and validation layers to ensure consistent AI responses.",
      "Added verification logic to reduce unsupported AI-generated information and ground values in the contract content.",
      "Improved prompts and extraction workflows to focus on relevant clauses, financial amounts, and obligations.",
      "Designed bilingual processing to support both Arabic and English contracts.",
      "Implemented provider fallback strategies and error handling to improve system reliability.",
      "Tested the system with different contract formats to identify extraction issues and improve accuracy.",
    ],
    result:
      "Misnad was developed as an AI-powered MVP capable of analyzing financial contracts and transforming complex documents into structured financial insights. The project reached the final stage of the AMAD FinTech Hackathon, providing practical experience in designing and building AI solutions for real-world financial challenges.",
    gallery: [
      "/images/projects/misnad/misnad-cover.png",
      "/images/projects/misnad/misnad-upload.png",
      "/images/projects/misnad/misnad-financial-summary.png",
      "/images/projects/misnad/misnad-personal-analysis.png",
      "/images/projects/misnad/misnad-chat-explanation.png",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/AhmedAlhabshi/Misnad" },
    ],
  },
  {
    slug: "dit-crm",
    name: "DIT WhatsApp CRM",
    category: "Business Automation / WhatsApp Integration",
    summary: "A read-only conversation monitoring and analytics platform that helps management oversee WhatsApp customer communication across branches and sales representatives.",
    coverImage: "",
    featured: true,
    status: "Deployed · employee onboarding in progress",
    problem: "Customer conversations were distributed across branch and employee WhatsApp numbers, making it difficult for management to oversee response times and communication consistently.",
    solution: "A centralized, bilingual dashboard integrates with the WhatsApp Business Platform to capture supported conversations and attachments, organize them by branch and representative, and provide conversation and response-time analytics.",
    role: ["Full-stack development", "System architecture", "Meta webhook integration", "Database design", "Deployment and operations"],
    features: ["Branch and representative management", "Read-only conversation explorer", "WhatsApp webhook integration", "Private media and attachment storage", "Response-time analytics", "One-year retention policy"],
    technologies: [{ category: "Application", items: ["Next.js", "TypeScript", "PostgreSQL"] }, { category: "Integration & operations", items: ["WhatsApp Business Platform", "Webhooks", "Linux", "Apache", "systemd"] }],
    result: "The platform is deployed on a VPS. Live inbound webhook and media processing were validated before employee onboarding. The initial release is deliberately read-only.",
  },
  {
    slug: "diamond-tools",
    name: "Diamond Tools E-commerce Platform",
    category: "Full-Stack Web Development / E-commerce",
    cardCategory: "Full-Stack Web Development / Industrial E-commerce",
    summary:
      "A bilingual e-commerce platform built for an industrial tools and equipment company, providing product management, online purchasing, and a scalable digital commerce experience.",
    coverImage: "/images/projects/diamond/diamond-cover.png",
    status: "Production-Ready Platform",
    featured: true,
    problem:
      "Before the new platform, the company had a traditional informational website not designed for e-commerce. It did not support online sales or order management, used older technologies that made maintenance difficult, had incomplete product information, lacked search functionality, and struggled to manage hundreds of industrial products with different images, specifications, and variations.",
    solution:
      "I built a complete bilingual e-commerce platform designed specifically for an industrial tools and equipment company. It provides a modern Arabic/English store experience, product catalog management, detailed product pages with variations, customer accounts, a full checkout workflow, online payments via Moyasar, order and quote management, and an advanced admin dashboard — all designed to handle a large product catalog and future expansion.",
    role: [
      "Full-stack development",
      "System architecture design",
      "Database design",
      "Frontend development",
      "Backend implementation",
      "Admin dashboard development",
      "Product management workflows",
      "Product variant system design",
      "Authentication implementation",
      "Payment integration",
      "Email configuration",
      "Cloud deployment",
      "UI/UX decisions",
      "Business requirements analysis",
    ],
    features: [
      "Bilingual e-commerce experience (Arabic / English)",
      "Full RTL and LTR support",
      "Product catalog with categories and brands",
      "Advanced product variants and specifications",
      "Product search by name and product code",
      "Customer registration and authentication",
      "Shopping cart system",
      "Complete checkout process",
      "Moyasar payment gateway integration",
      "Order management system",
      "Quote request system",
      "Admin dashboard",
      "Product and image management",
      "Homepage content management",
      "Cloud-based deployment",
    ],
    technologies: [
      {
        category: "Frontend",
        items: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Zustand",
          "next-intl",
          "TipTap Editor",
        ],
      },
      {
        category: "Backend & Database",
        items: [
          "Supabase",
          "PostgreSQL",
          "Supabase Storage",
          "Supabase Auth",
        ],
      },
      {
        category: "Services & Deployment",
        items: ["Resend", "Moyasar Payment Gateway", "Vercel"],
      },
    ],
    challenges: [
      "Managing a large catalog of hundreds of industrial products with varied images and specifications.",
      "Designing a flexible, scalable product variant system for different attributes.",
      "Supporting Arabic and English with proper RTL/LTR layouts and a consistent experience.",
      "Managing a large number of product images while maintaining performance.",
      "Implementing secure authentication and reliable transactional emails.",
      "Migrating from a traditional informational website into a modern e-commerce platform.",
    ],
    howSolved: [
      "Created a flexible catalog structure to organize products efficiently.",
      "Designed a scalable variant system supporting different product attributes.",
      "Implemented full RTL/LTR support with next-intl for a consistent bilingual experience.",
      "Optimized and organized product image storage for good performance.",
      "Integrated Supabase Auth with Resend for secure auth and reliable transactional email.",
      "Analyzed existing business workflows and transformed them into digital processes.",
    ],
    result:
      "The project resulted in a production-ready e-commerce platform that transforms the company's traditional website into a modern digital commerce system, capable of managing hundreds of products, supporting online purchasing and payment, and providing a scalable foundation for future growth. It has been fully developed and deployed on cloud infrastructure, ready for public launch.",
    gallery: ["/images/projects/diamond/diamond-cover.png"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/AhmedAlhabshi/diamond-tools-ecommerce",
      },
      // TODO: add live website URL once public
    ],
  },
  {
    slug: "purchase-order-management",
    name: "Purchase Order Management System",
    category: "Full-Stack Business Application / Procurement",
    cardCategory: "Business Operations / Procurement Automation",
    summary:
      "An internal procurement system that creates, sends, revises, and tracks purchase orders from supplier selection through partial delivery and warehouse arrival.",
    coverImage: "/images/projects/purchase-orders/purchase-orders-cover.png",
    status: "Internal Business Application",
    featured: true,
    problem:
      "Purchase order work can become fragmented across spreadsheets, manually prepared documents, email threads, supplier records, and delivery updates. The purchasing team needed one focused internal system that could maintain reliable PO numbering, generate consistent documents, preserve order history, and track item-level receiving without turning the workflow into a large enterprise platform.",
    solution:
      "I built a focused purchase order management application for Diamond Tools & Equipment. The system centralizes suppliers and preparers, generates supplier-specific PO numbers, creates and stores PDF documents, sends orders by email, supports drafts and controlled revisions, and follows every order through confirmation, expected shipping, expected arrival, partial receiving, and warehouse completion.",
    role: [
      "Product and workflow design",
      "Full-stack development",
      "System architecture",
      "Database schema design",
      "Purchase order numbering logic",
      "PDF document generation",
      "Email workflow integration",
      "Supplier and preparer management",
      "Revision workflow implementation",
      "Delivery and receiving logic",
      "Validation and error handling",
      "Deployment configuration",
    ],
    features: [
      "Searchable purchase order register",
      "Field-specific search and status filtering",
      "Supplier and preparer management",
      "Automatic supplier-based PO numbering",
      "Yearly per-supplier sequence reset",
      "Draft, preview, approval, and sending workflow",
      "Generated PDF preview and download",
      "Supplier email with PDF attachment",
      "Purchase order editing and revisions",
      "Preserved received quantities across revisions",
      "Expected shipping and arrival tracking",
      "Partial and multi-batch item receiving",
      "Automatic order status progression",
      "Timestamped update history",
    ],
    technologies: [
      {
        category: "Application",
        items: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Zod"],
      },
      {
        category: "Backend & Data",
        items: ["Next.js Route Handlers", "Prisma", "PostgreSQL", "Neon"],
      },
      {
        category: "Documents & Delivery",
        items: ["React PDF Renderer", "Nodemailer", "SMTP", "Vercel"],
      },
    ],
    challenges: [
      "Generating unique purchase order numbers with a supplier-specific sequence that resets each year.",
      "Producing a consistent PDF document on the server and preserving the exact sent version.",
      "Supporting edits and revisions without losing quantities already received against an order.",
      "Tracking partial deliveries across multiple batches and computing the correct order status.",
      "Keeping database writes, generated documents, and email outcomes consistent when a step fails.",
      "Protecting a lightweight internal tool without introducing a complex account system.",
    ],
    howSolved: [
      "Implemented transactional per-supplier counters and a structured PO number format tied to supplier and year.",
      "Generated PDFs server-side and stored the resulting bytes with the purchase order as a durable snapshot.",
      "Matched revised line items by item code and safely carried forward previously received quantities.",
      "Created item-level receipt records and centralized status calculation for partial and complete arrivals.",
      "Added shared Zod validation, explicit draft and preview modes, and clear email failure handling.",
      "Added an HTTP Basic Auth gate suitable for a focused internal application.",
    ],
    result:
      "The result is a working internal procurement application that brings purchase order creation, document generation, supplier communication, revisions, delivery tracking, and receiving into one focused workflow. It provides the purchasing team with a clear operational record while remaining lightweight enough for day-to-day use.",
    gallery: [
      "/images/projects/purchase-orders/purchase-orders-list.png",
      "/images/projects/purchase-orders/purchase-order-create.png",
      "/images/projects/purchase-orders/purchase-order-receiving.png",
      "/images/projects/purchase-orders/purchase-order-status.png",
      "/images/projects/purchase-orders/purchase-order-actions.png",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/AhmedAlhabshi/PurchaseOrderWebsite",
      },
    ],
  },
  {
    slug: "automated-booking-system",
    name: "Automated Booking and Customer Service System",
    category: "Automation / Workflow Development",
    cardCategory: "Automation / Business Workflow Systems",
    summary:
      "An automated booking and customer service workflow built using n8n, Telegram Bot API, Google APIs, and webhooks to streamline reservations and customer communication.",
    coverImage: "/images/projects/booking/booking-cover.png",
    status: "Automation Prototype",
    featured: true,
    problem:
      "Many businesses receive booking requests through messaging platforms, which creates manual work and increases the possibility of errors. Employees had to respond manually to repeated questions, check available times by hand, manage reservations across different platforms, follow up on payment confirmations and deposits, forward inquiries to the responsible employee, and update availability manually. The goal was to build an automated workflow that reduces manual effort, improves response speed, and creates a more organized booking process.",
    solution:
      "I developed an automated booking and customer service workflow using n8n as the automation engine, with an interactive Telegram bot that guides customers through the process. Implemented features include an automated welcome message, an interactive booking and inquiry menu, a new-booking flow, available-time display, inquiry and complaint handling, the option to connect with a human employee, email notifications, and Google Sheets integration for managing availability. Planned improvements include receiving payment proof, confirmation requests to the booking manager, automatic reservation confirmation, and synchronizing availability with external platforms such as Sanjab.",
    role: [
      "Designed the automation workflow",
      "Built n8n workflows",
      "Integrated the Telegram Bot API",
      "Implemented message routing and user interactions",
      "Connected Google Sheets for availability management",
      "Integrated the Gmail API for notifications",
      "Configured webhooks and external access",
      "Designed booking logic and future automation flow",
    ],
    features: [
      "Interactive Telegram customer flow",
      "Automated welcome message",
      "Booking and inquiry menu",
      "Available time selection",
      "Customer inquiry and complaint handling",
      "Connect-with-employee option",
      "Email notifications via Gmail API",
      "Google Sheets availability management",
    ],
    technologies: [
      {
        category: "Automation & APIs",
        items: [
          "n8n",
          "Telegram Bot API",
          "Google Sheets API",
          "Gmail API",
          "Webhooks",
          "Cloudflare Tunnel",
          "JavaScript",
        ],
      },
    ],
    challenges: [
      "Handling Telegram interactions, where button callbacks and normal messages use different data structures.",
      "Designing conditional workflow routing in n8n for booking, inquiries, and returning to the main menu.",
      "Managing multi-step conversation state, such as waiting for an inquiry before forwarding it to an employee.",
      "Exposing local services securely through Cloudflare Tunnel and configuring webhook URLs.",
      "Preventing the same booking time from being reserved by multiple customers simultaneously.",
      "Integrating with external booking platforms such as Sanjab, which depends on API availability.",
    ],
    howSolved: [
      "Built routing logic that distinguishes Telegram callback queries from normal messages.",
      "Designed clear conditional paths inside n8n for each user action.",
      "Maintained per-user state to support multi-step conversations.",
      "Used Cloudflare Tunnel to run and test the webhook-driven workflow locally.",
      "Integrated Google Sheets as the availability source to coordinate booking times.",
      "Structured the workflow so future payment verification and platform synchronization can be added.",
    ],
    result:
      "The project demonstrates an automated customer booking workflow capable of handling common booking interactions without manual intervention. Current implemented features include the Telegram customer flow, booking menu, available-time selection, inquiry handling, employee email notifications, and Google Sheets availability management. Planned improvements include payment verification, automatic booking confirmation, full synchronization with booking platforms, and production deployment with persistent hosting.",
    gallery: [],
    links: [],
  },
  {
    slug: "fraud-detection",
    name: "Fraud Detection using MLflow and Hyperopt",
    category: "Machine Learning / MLOps / Financial Technology",
    cardCategory: "Machine Learning / MLOps",
    summary:
      "An end-to-end fraud detection and MLOps system that tracks experiments, tunes machine learning models, serves real-time predictions, and monitors prediction history using MLflow, Hyperopt, and FastAPI.",
    coverImage: "/images/projects/fraud/fraud-detection-cover.png",
    status: "End-to-End MLOps Pipeline",
    featured: true,
    problem:
      "Credit card fraud detection is difficult because financial transaction datasets are highly imbalanced, with fraudulent transactions representing only a very small percentage of the data. Using an anonymized credit card dataset (features V1–V28, plus Time and Amount) with a fraud rate of roughly 0.17%, the challenge was not only to train a fraud detection model but also to build a complete workflow for tracking experiments, comparing model configurations, tuning hyperparameters, managing model versions, serving predictions, and recording prediction history for future monitoring.",
    solution:
      "I developed an end-to-end machine learning and MLOps workflow for detecting fraudulent credit card transactions. It covers data exploration and model training in a Jupyter notebook, hyperparameter tuning with Hyperopt, experiment tracking with MLflow (logging parameters, metrics, and artifacts), model versioning through the MLflow Model Registry, and model serving via MLflow. A FastAPI web application accepts Time, V1–V28, and Amount values through a form, returns a clear Fraud or Normal prediction, and logs prediction history for performance and drift monitoring.",
    role: [
      "Prepared and explored the credit card transaction dataset",
      "Developed the model training workflow",
      "Trained and evaluated fraud detection models",
      "Tuned model hyperparameters using Hyperopt",
      "Integrated MLflow experiment tracking",
      "Logged model parameters, metrics, and artifacts",
      "Used the MLflow Model Registry for version management",
      "Configured MLflow model serving",
      "Built the FastAPI prediction application",
      "Implemented real-time prediction logging",
    ],
    features: [
      "Experiment tracking with MLflow",
      "Hyperparameter tuning with Hyperopt",
      "Model versioning via MLflow Model Registry",
      "Model serving through MLflow",
      "FastAPI real-time prediction app",
      "Input form for Time, V1–V28, and Amount",
      "Clear Fraud / Normal prediction output",
      "Prediction-history logging for drift monitoring",
    ],
    technologies: [
      {
        category: "Machine Learning",
        items: ["Python", "Scikit-learn", "XGBoost", "Random Forest"],
      },
      {
        category: "MLOps",
        items: ["MLflow", "Hyperopt", "MLflow Model Registry", "Model Serving"],
      },
      {
        category: "Serving & Data",
        items: ["FastAPI", "Uvicorn", "Pandas", "NumPy", "Jupyter Notebook"],
      },
    ],
    challenges: [
      "Highly imbalanced data, where standard accuracy is an insufficient measure of model quality.",
      "Managing and comparing several model configurations, parameters, and metrics.",
      "Finding a suitable model configuration through automated hyperparameter search.",
      "Making the trained model accessible outside the training notebook for real-time predictions.",
      "Preserving prediction history so model behavior can be reviewed over time for drift.",
    ],
    howSolved: [
      "Evaluated models with F1, precision, and recall instead of raw accuracy to handle class imbalance.",
      "Used MLflow to track experiments and log parameters, metrics, and model artifacts for comparison.",
      "Applied Hyperopt for automated hyperparameter tuning with consistent experiment logging.",
      "Registered models in the MLflow Model Registry and served the selected model through MLflow.",
      "Built a FastAPI application for real-time predictions and logged each prediction for later monitoring.",
    ],
    result:
      "The best-performing model was an XGBoost classifier, achieving an F1 score of 0.806, precision of 0.844, and recall of 0.770 on the highly imbalanced dataset. Beyond the model, the project delivered a complete MLOps pipeline supporting experiment tracking, hyperparameter tuning, model registration, model serving, real-time predictions, and prediction-history monitoring — demonstrating the ability to move beyond model training to a full machine learning lifecycle from experimentation to deployment and monitoring.",
    // Gallery hidden until the screenshot files exist on disk. Re-add these paths
    // once the images are added under /public/images/projects/fraud/:
    //   fraud-web-form.png, fraud-normal-result.png, fraud-warning-result.png,
    //   fraud-mlflow-experiments.png, fraud-best-run.png
    gallery: [],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/AhmedAlhabshi/Fraud_detection_Mlflow",
      },
    ],
  },
];

/** Convenience helpers used by pages/components. */
export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
