# Ahmed Alhebshi — Portfolio Content

> هذا الملف هو المصدر الرئيسي لجميع معلومات البورتفوليو.  
> لا يلزم أن تكون الصياغة نهائية الآن. المهم إضافة المعلومات الصحيحة والتفاصيل الحقيقية.

---

# 1. Personal Information

## Full Name

Ahmed Alhebshi

## Arabic Name

أحمد الحبشي

## Professional Title

AI Engineer & Software Developer

## Alternative Titles

- Artificial Intelligence Engineer
- Full-Stack Developer
- Software Developer
- Automation Developer
- IT Engineer

## Current Location

Jeddah, Saudi Arabia

## Email

a.alhabshi2002@gmail.com

## Phone Number

+966 535744113

## LinkedIn

www.linkedin.com/in/ahmed-alhabshi


## GitHub

https://github.com/AhmedAlhabshi

## Portfolio Domain


- ahmedalhebshi.com
- ahmedalhebshi.dev

## CV File



Ahmed_Alhebshi_CV.pdf

## Languages

- Arabic: Native
- English: Fluent
- Turkish: Intermediate

---

# 2. Hero Section

هذا هو أول جزء يراه الزائر.

## Main Title

Ahmed Alhebshi

## Professional Headline

AI Engineer & Software Developer

## Short Introduction

I build practical AI-powered systems, web applications, and automation solutions that turn real-world business challenges into efficient digital products.

## Main Buttons

- View My Work
- About Me
- Experience
- Download CV
- Contact Me



## Main Availability Status

Open to AI & Software Development Opportunities

## Current Position

Currently working as an IT Engineer & Web Developer at Diamond Tools & Equipment.

## Project Availability

Available for selected freelance projects and collaborations.

# 3. About Me

## Short Version

اكتب نبذة قصيرة من 3 إلى 5 أسطر تشمل:

- تخصصك الجامعي
- مجالاتك التقنية
- نوع المشكلات التي تحب حلها
- ما الذي يميزك؟

مسودة أولية:

I am an Artificial Intelligence graduate from Bahçeşehir University with hands-on experience in software development, automation, and IT. I focus on building practical digital products that combine artificial intelligence, web technologies, and business problem-solving.

## Full Version

My interest in technology began with a curiosity about how software can be used to solve everyday problems and improve the way people and businesses work. This interest led me to study Artificial Intelligence Engineering at Bahçeşehir University, where I developed a foundation in machine learning, software engineering, data processing, and application development.

I chose artificial intelligence because it combines problem-solving, creativity, and technology. I was especially interested in its ability to understand complex information, automate repetitive processes, and support better decision-making. Over time, I expanded my skills beyond AI into full-stack web development, backend systems, APIs, databases, cloud technologies, and workflow automation.

Through my professional experience and personal projects, I learned that building a successful product requires more than writing code. It requires understanding the actual problem, identifying the needs of users and businesses, testing different approaches, and continuously improving the solution. Working on projects such as Misnad, the Diamond Tools e-commerce platform, and an automated booking system helped me gain experience in taking ideas from early concepts to functional digital products.

I am interested in building practical AI-powered products, scalable web platforms, backend systems, and automation solutions that provide clear value to their users. I enjoy working on projects where technology can simplify complicated processes, reduce manual work, organize information, or create a better user experience.

I am currently open to opportunities in artificial intelligence, software development, backend development, and digital automation. I am looking for roles and projects where I can continue learning, contribute to meaningful products, and work with teams focused on solving real-world challenges through technology.

## Personal Strengths

- Turning real-world problems and business requirements into practical technical solutions.
- Learning new technologies quickly and adapting to unfamiliar challenges.
- Combining technical implementation with an understanding of users and business needs.
- Taking ownership of projects from the initial idea through development, testing, and improvement.
- Breaking complex problems into clear and manageable steps.
- Researching, experimenting, and finding alternative solutions when the first approach does not work.
- Working across artificial intelligence, frontend, backend, databases, and automation.
- Paying attention to both functionality and the overall user experience.
- Communicating technical ideas in a clear and understandable way.
- Continuously improving products based on testing, feedback, and real usage.

---

# 4. Featured Projects

اختر من 3 إلى 4 مشاريع فقط لتكون المشاريع الرئيسية.

المشاريع المقترحة:

1. Misnad
2. Diamond Tools E-commerce Platform
3. Automated Booking System
4. Froud Detection 

---

# Project 1 — Misnad

## Project Name

Misnad

## Arabic Name

مِسناد

## Category

Generative AI / FinTech / Contract Analysis

## Project Status

MVP — Finalist Project in AMAD FinTech Hackathon

## One-Line Description

اكتب وصفًا مختصرًا جدًا للمشروع.

مسودة:

An AI-powered financial contract analysis platform that helps users understand complex agreements by extracting key obligations, financial terms, and risks before signing.

## The Problem

Financial contracts often contain complex legal language and detailed financial obligations that are difficult for many users to fully understand before signing.

Important details such as fees, payment commitments, penalties, and early settlement conditions can be overlooked, which may lead to unexpected financial responsibilities or decisions made without full understanding.

Misnad targets individuals and businesses who need a clearer understanding of financial agreements, especially financing and loan-related contracts.

## The Solution

Misnad is an AI-powered contract analysis platform that helps users understand financial contracts by transforming complex documents into clear and structured insights.

Users can upload their contracts, and the system analyzes the document to extract important financial and contractual information. Misnad can process both regular PDF documents and scanned files using OCR technology.

The platform provides:

- Upload financial contracts for AI analysis.
- Process both digital PDFs and scanned documents using OCR.
- Extract important clauses, obligations, and financial information.
- Convert complex legal terms into simple explanations.
- Identify payments, fees, and financial commitments.
- Generate personalized financial insights.
- Support Arabic and English contracts.


## My Role


- Product ideation
- System architecture
- Frontend development
- Backend development
- AI integration
- Prompt engineering
- OCR integration
- Financial analysis logic
- UI/UX decisions
- Testing


## Main Features

- Contract upload and analysis
- OCR for scanned documents
- Financial terms extraction
- Clause simplification
- Arabic and English support
- Personalized financial analysis
- PDF contract viewer
- RAG-based legal information retrieval


## Technologies

### AI & Data
- Gemini
- OpenRouter
- OCR
- RAG

### Backend
- Node.js
- Express
- PostgreSQL
- Drizzle ORM

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS



## Challenges

1. Processing Scanned PDF Documents

Many financial contracts are provided as scanned documents rather than searchable PDFs. Extracting meaningful text from these files required handling image-based documents and converting them into usable text for further analysis.

2. Ensuring Reliable AI Output Structure

Large Language Models can generate responses in inconsistent formats. Ensuring that the AI output follows a predictable structure suitable for the application required careful schema design, validation, and error handling.

3. Preventing Hallucinated Financial Information

One of the biggest challenges was ensuring that the AI only extracts information that exists in the contract and does not generate unsupported amounts, fees, or obligations.

4. Accurate Extraction of Clauses and Financial Terms

Financial contracts contain different structures and writing styles. Extracting important clauses, payment details, fees, and obligations accurately required designing a robust extraction and validation process.

5. Supporting Arabic and English Contracts

Contracts can differ significantly between Arabic and English in terms of terminology, formatting, and writing style. The system needed to handle both languages while maintaining accurate extraction and explanations.

6. Managing AI Provider Limitations

Using external AI providers introduced challenges such as rate limits, failed requests, and provider availability. The system required fallback mechanisms and error handling to maintain reliability.

## How I Solved Them

Implemented OCR support to process scanned PDF documents and convert images into analyzable text.

Designed structured output schemas and validation layers to ensure consistent AI responses.

Added verification logic to reduce unsupported AI-generated information and ensure extracted values are based on the contract content.

Improved prompts and extraction workflows to focus on relevant clauses, financial amounts, and contractual obligations.

Designed bilingual processing to support both Arabic and English contracts.

Implemented provider fallback strategies and error handling to manage AI service limitations and improve system reliability.

Tested the system with different contract formats to identify extraction issues and improve accuracy.

## Result

Misnad was developed as an AI-powered MVP capable of analyzing financial contracts and transforming complex documents into structured financial insights.

The system can:

- Analyze uploaded financial contracts.
- Process digital and scanned documents.
- Extract clauses and financial information.
- Explain contract terms in simpler language.
- Highlight financial obligations and commitments.
- Support Arabic and English users.

The project reached the final stage of the AMAD FinTech Hackathon, providing practical experience in designing and building AI solutions for real-world financial challenges.

Through this project, I gained hands-on experience in:

- Building AI products from idea to MVP.
- Designing LLM-based workflows.
- Integrating OCR and AI pipelines.
- Creating structured AI outputs.
- Handling reliability challenges in real-world AI applications.



### GitHub

https://github.com/AhmedAlhabshi/Misnad


## Project Images

- misnad-cover.png
- misnad-upload.png
- misnad-overview.png
- misnad-financial-summary.png
- misnad-personal-analysis.png
- misnad-chat-explanation.png

---

# Project 2 — Diamond Tools E-commerce Platform

## Project Name

Diamond Tools E-commerce Platform

## Category

Full-Stack Web Development / E-commerce

## Project Status

Production-Ready Platform

## One-Line Description

A bilingual e-commerce platform built for an industrial tools and equipment company, providing product management, online purchasing, and a scalable digital commerce experience.

## The Problem

Before developing the new platform, the company had a traditional informational website that was not designed for e-commerce operations.
The previous website had several limitations:
- It did not support online sales or order management.
- It was built using older technologies, making updates and maintenance difficult.
- Product information was incomplete, and many products were not available online.
- There was no search functionality, making it difficult for customers to find products.
- Managing hundreds of industrial products with different images, specifications, and variations was challenging.
- Product images were not optimized or organized properly, which affected website performance and loading speed.

The company needed a modern e-commerce platform that could organize its product catalog, improve customer experience, simplify internal management, and support future business growth.

## The Solution

I built a complete bilingual e-commerce platform designed specifically for an industrial tools and equipment company.
The platform provides:
- A modern online store experience in Arabic and English.
- Product catalog management with categories and brands.
- Product pages with detailed specifications and variations.
- Customer authentication and account management.
- Shopping cart and complete checkout workflow.
- Online payment integration through Moyasar.
- Order creation and management.
- Quote request system for customers.
- Advanced admin dashboard for internal operations.
- Product image management and organization.
- Product search by name and product code.
- Homepage sections and featured product management.

The platform was designed to handle a large industrial product catalog with flexible structures that support different product configurations and future expansion.

## My Role

Full-stack development.
System architecture design.
Database design.
Frontend development.
Backend implementation.
Admin dashboard development.
Product management workflows.
Product variant system design.
Authentication implementation.
Payment integration.
Email configuration.
Cloud deployment.
UI/UX decisions.
Business requirements analysis.

## Main Features

Bilingual e-commerce experience (Arabic / English).
Full RTL and LTR support.
Product catalog with categories and brands.
Advanced product variants and specifications.
Product search by name and product code.
Customer registration and authentication.
Shopping cart system.
Complete checkout process.
Moyasar payment gateway integration.
Order management system.
Quote request system.
Admin dashboard.
Product and image management.
Homepage content management.
Cloud-based deployment.

## Technologies

Frontend
- Next.js
- TypeScript
- Tailwind CSS
- Zustand
- next-intl
- TipTap Editor

Backend & Database
- Supabase
- PostgreSQL
- Supabase Storage
Supabase Auth
Services & Deployment
Resend
Moyasar Payment Gateway
Vercel

## Challenges

1. Managing a Large Product Catalog
The company had hundreds of industrial products with different images, specifications, and configurations. Creating a flexible structure was required to organize products efficiently.
2. Designing Flexible Product Variants
Industrial products often have different specifications depending on the use case. Creating a scalable variant system that supports different attributes was a major challenge.
3. Arabic and English Support
The platform needed to support both languages with proper RTL/LTR layouts and a consistent user experience.
4. Product Image Management
Managing a large number of product images while maintaining good performance required optimization and proper storage organization.
5. Authentication and Email Reliability
Implementing secure authentication and reliable transactional emails required integrating Supabase Auth with Resend.
6. Migrating from a Traditional Website
Moving from an old informational website into a modern e-commerce platform required understanding existing business workflows and transforming them into digital processes

## Result

The project resulted in a production-ready e-commerce platform that transforms the company's traditional website into a modern digital commerce system.
The platform is capable of:
- Managing hundreds of industrial products.
- Supporting online purchasing and payment.
- Providing customers with a better product discovery experience.
- Allowing internal teams to manage products, orders, and content efficiently.
- Supporting Arabic and English customers.
- Providing a scalable foundation for future business expansion.

The platform has been fully developed and deployed on cloud infrastructure, ready for public launch.

Through this project, I gained practical experience in:
- Building full-stack applications for real business needs.
- Translating business requirements into technical solutions.
- Designing scalable database systems.
- Developing production-ready e-commerce workflows.
- Deploying and maintaining cloud-based applications.


### GitHub

https://github.com/AhmedAlhabshi/diamond-tools-ecommerce

## Project Images

- diamond-cover.png

---

# Project 3 — Automated Booking System

## Project Name

Automated Booking and Customer Service System

## Category

Automation / Workflow Development

## Project Status

Automation Prototype

## One-Line Description

An automated booking and customer service workflow built using n8n, Telegram Bot API, Google APIs, and webhooks to streamline reservations and customer communication.

## The Problem

Many businesses receive booking requests through messaging platforms, which creates manual work and increases the possibility of errors.
The existing process required employees to:
Respond manually to repeated customer questions.
Check available booking times manually.
Manage reservations across different platforms.
Follow up on payment confirmations and deposits.
Forward customer inquiries to the responsible employee.
Update booking availability manually after receiving requests.
The goal was to build an automated workflow that reduces manual effort, improves response speed, and creates a more organized booking process.

## The Solution

I developed an automated booking and customer service workflow using n8n as the automation engine.
The system provides an interactive Telegram bot that guides customers through the booking process.
Implemented workflow:
Automated welcome message when customers start a conversation.
Interactive menu with booking and inquiry options.
New booking flow.
Display available booking times.
Customer inquiry and complaint handling.
Option to connect with a human employee.
Sending customer inquiries through email notifications.
Integration with Google Sheets for managing available times.
Future workflow improvements:
Receiving payment proof (bank transfer screenshot).
Sending confirmation requests to the booking manager.
Automatically confirming reservations.
Synchronizing availability with external booking platforms such as Sanjab.

## My Role

Designed the automation workflow.
Built n8n workflows.
Integrated Telegram Bot API.
Implemented message routing and user interactions.
Connected Google Sheets for availability management.
Integrated Gmail API for notifications.
Configured webhooks and external access.
Designed booking logic and future automation flow.

## Technologies

- n8n
- Telegram Bot API
- Google Sheets API
- Gmail API
- Webhooks
- Cloudflare Tunnel
- JavaScript

## Challenges

1. Handling Telegram Interactions
Telegram messages and button interactions use different data structures. Managing callback queries and normal messages required proper routing logic.
2. Workflow Routing
Building conditional flows inside n8n required designing clear paths for different user actions such as booking, inquiries, and returning to the main menu.
3. Managing User State
Handling conversations that require multiple steps, such as waiting for a customer inquiry before forwarding it to an employee, required maintaining user states.
4. Local Webhook Configuration
Running automation workflows locally required exposing local services securely through Cloudflare Tunnel and configuring webhook URLs correctly.
5. Preventing Booking Conflicts
A future challenge is ensuring that the same booking time cannot be reserved by multiple customers simultaneously.
6. External Platform Integration
Connecting the automation workflow with external booking platforms such as Sanjab requires API availability and synchronization support.

## Result

The project successfully demonstrates an automated customer booking workflow capable of handling common booking interactions without manual intervention.
Current implemented features:
Telegram customer interaction flow.
Booking menu.
Available time selection.
Customer inquiry handling.
Employee notification through email.
Google Sheets integration for managing availability.
Future improvements:
Payment verification workflow.
Automatic booking confirmation.
Full synchronization with booking platforms.
Production deployment with persistent hosting.
Through this project, I gained practical experience in:
Building automation workflows.
Connecting different APIs together.
Designing event-driven systems.
Working with webhooks and integrations.
Translating manual business processes into automated solutions.

## Images

booking-cover.png

---

# Project 4 — Fraud Detection

## Project Name

Fraud Detection using MLflow and Hyperopt

## Category

Machine Learning / MLOps / Financial Technology

## One-Line Description

An end-to-end fraud detection and MLOps system that tracks experiments, tunes machine learning models, serves real-time predictions, and monitors prediction history using MLflow, Hyperopt, and FastAPI.

## The Problem

Credit card fraud detection is difficult because financial transaction datasets are highly imbalanced, with fraudulent transactions representing only a very small percentage of the total data.

The project used an anonymized credit card transaction dataset containing features V1 to V28, in addition to Time and Amount. The fraud rate in the dataset was approximately 0.17%.

The main challenge was not only to train a fraud detection model, but also to create a complete workflow for:

- Tracking experiments.
- Comparing model configurations.
- Tuning hyperparameters.
- Managing trained model versions.
- Serving predictions through an application.
- Recording prediction history for future performance monitoring.

## The Solution

I developed an end-to-end machine learning and MLOps workflow for detecting fraudulent credit card transactions.

The system includes:

- Data exploration and model training through a Jupyter notebook.
- Machine learning model training for fraud classification.
- Hyperparameter tuning using Hyperopt.
- Experiment tracking with MLflow.
- Logging model parameters, metrics, and artifacts.
- Managing model versions using MLflow Model Registry.
- Serving the selected model using MLflow Model Serving.
- A FastAPI web application for real-time fraud predictions.
- A user form that accepts Time, V1–V28, and Amount values.
- A clear prediction result showing whether the transaction is Fraud or Normal.
- Saving prediction history for performance and drift monitoring.

## My Role

- Prepared and explored the credit card transaction dataset.
- Developed the model training workflow.
- Trained and evaluated fraud detection models.
- Tuned model hyperparameters using Hyperopt.
- Integrated MLflow experiment tracking.
- Logged model parameters, metrics, and model artifacts.
- Used MLflow Model Registry for model version management.
- Configured MLflow model serving.
- Built the FastAPI prediction application.
- Implemented real-time prediction logging.
- Structured and documented the complete project.

## Technologies

- Python
- Machine Learning
- Random Forest
- MLflow
- Hyperopt
- FastAPI
- Pandas
- NumPy
- Scikit-learn
- Jupyter Notebook
- Uvicorn
- CSV-based prediction monitoring

## Dataset

Kaggle Credit Card Fraud Detection Dataset.

Dataset characteristics:

- Anonymized transaction features from V1 to V28.
- Additional Time and Amount fields.
- Highly imbalanced classification problem.
- Fraud rate of approximately 0.17%.

## Challenges

### 1. Highly Imbalanced Data

Fraudulent transactions represented only a very small percentage of the complete dataset, making standard accuracy an insufficient way to evaluate model quality.

### 2. Experiment Management

Training and tuning several model configurations required a structured way to compare parameters, metrics, and saved models.

### 3. Hyperparameter Tuning

Finding a suitable model configuration required automated hyperparameter search and consistent experiment logging.

### 4. Model Deployment

The trained model needed to be accessible outside the training notebook for real-time predictions.

### 5. Prediction Monitoring

The system needed to preserve prediction history so model behavior could be reviewed over time and later used for drift monitoring.

## Result

The completed workflow produced a fraud detection model with a final Random Forest F1 score of approximately 0.77.

The project also delivered a complete MLOps pipeline that supports:

- Experiment tracking.
- Hyperparameter tuning.
- Model registration.
- Model serving.
- Real-time predictions.
- Prediction-history monitoring.

The project demonstrates the ability to move beyond model training and build a complete machine learning lifecycle from experimentation to deployment and monitoring

## Links

https://github.com/AhmedAlhabshi/Fraud_detection_Mlflow

## Images

fraud-cover.png

---

# 5. Work Experience

## Experience 1

### Company

Diamond Tools & Equipment

### Position

IT Engineer & Web Developer

### Location

Jeddah, Saudi Arabia

### Start Date

January 2026

### End Date

Present

### Short Description

Responsible for supporting the company’s IT operations while developing and improving its digital platforms. My work combines technical support, web development, product data management, and building internal and customer-facing systems that support the company’s daily operations and digital growth.

### Responsibilities

- Develop and improve the company’s existing website.
- Build a new bilingual e-commerce platform for industrial tools and equipment.
- Manage IT-related tasks, systems, and technical issues.
- Support employees with hardware, software, and access problems.
- Organize and maintain product information, images, categories, and digital content.
- Develop internal solutions that support business operations.
- Coordinate technical requirements with operational and business needs.
- Maintain and improve website features, customer journeys, and administrative tools.

### Main Achievements

- Developed a full-stack e-commerce platform for Diamond Tools & Equipment using Next.js, TypeScript, Supabase, and Tailwind CSS.
- Built customer-facing features including product browsing, search, authentication, cart, checkout, and order management.
- Developed an administrative dashboard for managing products, categories, brands, orders, companies, and quotation requests.
- Implemented bilingual Arabic and English support across the platform.
- Organized and migrated product data, images, categories, brands, and technical specifications into a structured digital system.
- Improved the company’s existing website by updating products, business information, branch details, contact information, and supplier content.
- Supported employees and resolved daily IT issues related to systems, devices, accounts, and access.
- Built digital workflows that reduced reliance on unstructured manual product and content management.

## Experience 2

### Company

Saudi Airlines

### Position

IT Help Desk Intern

### Location

Jeddah, Saudi Arabia

### Period

June 2025 — July 2025

### Description

Completed an IT Help Desk internship in a professional corporate environment, supporting users with common hardware, software, and access-related issues while gaining practical experience in technical support and day-to-day IT operations.

### Responsibilities

- Supported users with basic hardware and software issues.
- Assisted with troubleshooting common technical problems.
- Helped with day-to-day IT support tasks.
- Escalated issues when they required higher-level technical support.
- Learned how support requests are handled in a professional work environment.
- Communicated with users to understand and resolve technical issues.
- Followed internal procedures and support workflows.

### Main Achievement

The internship was originally planned for one month and was extended for an additional month after I adapted quickly to the work environment and responsibilities.

### What I Learned

- How IT support operates in a professional organization.
- How to communicate clearly with users facing technical problems.
- How to troubleshoot issues step by step.
- How to work within structured support processes and escalation paths.
- The importance of reliability, documentation, and user-focused support.

# 6. Education

## University

Bahçeşehir University

## Degree

Bachelor of Science in Artificial Intelligence Engineering

## Location

Istanbul, Türkiye

## Period

2021 - 2025

## Relevant Topics

اكتب المواد أو المجالات المهمة:

- Machine Learning
- Deep Learning
- Natural Language Processing
- Computer Vision
- Data Science
- Software Development
- Algorithms
- Databases



## Graduation Project

### Project Name

Smart Home Heating Automation System

### Category

Smart Home / Embedded Systems / Energy Efficiency

### Description

A multidisciplinary graduation project developed by Artificial Intelligence and Electrical Engineering students to automate residential heating and reduce unnecessary energy consumption.

The system used temperature readings to control home heating automatically. It was designed to maintain a comfortable indoor temperature while limiting unnecessary operation, reducing energy waste, and helping lower household heating costs.

### The Problem

Traditional home heating systems may continue operating when heating is no longer required, leading to:

- Unnecessary energy consumption.
- Higher household heating expenses.
- Overheating and inconsistent indoor comfort.
- Frequent manual control.
- Energy waste when the desired temperature has already been reached.

### The Solution

We developed an Arduino-based automated heating prototype that:

- Monitored indoor temperature through a temperature sensor.
- Compared the current temperature with a predefined target range.
- Automatically activated heating when the temperature dropped below the required level.
- Deactivated heating after reaching the target temperature.
- Reduced unnecessary heating operation.
- Demonstrated how automation can improve comfort and energy efficiency in residential environments.

### My Role

- Contributed to the system concept and automation logic.
- Helped define how temperature readings would control the heating system.
- Collaborated with Electrical Engineering students on integrating the control logic with the electronic components.
- Participated in assembling, testing, and evaluating the prototype.
- Helped analyze how automated temperature control could reduce energy waste and household expenses.

### Technologies

- Arduino
- Temperature Sensors
- Embedded Systems
- Electronic Components
- Smart Home Automation
- Automated Control Logic
- Prototype Testing

### Result

The project produced a functional prototype that automatically controlled heating based on indoor temperature readings.

It demonstrated how a simple embedded automation system could maintain indoor comfort while reducing unnecessary energy usage and heating costs.


# 7. Skills

## Artificial Intelligence

- Machine Learning
- Deep Learning
- LLM Integration
- RAG
- OCR
- Prompt Engineering
- TensorFlow
- Data Processing


## Frontend Development

- React
- Next.js
- TypeScript
- JavaScript
- Tailwind CSS
- Responsive Design
- RTL Interfaces

## Backend Development

- Node.js
- Express
- FastAPI
- REST APIs
- Authentication
- API Integration

## Databases

- PostgreSQL
- Supabase
- Drizzle ORM
- Database Design

## Automation

- n8n
- Webhooks
- Telegram Bots
- Google APIs
- Workflow Automation

## Tools and Deployment

- Git
- GitHub
- Vercel
- Cloudflare
- VS Code


---

# 8. Achievements

## AMAD FinTech Hackathon

### Event Name

AMAD FinTech Hackathon

### Organizer

Tuwaiq Academy

### Date

July 2026

### Achievement

Reached the final stage of the AMAD FinTech Hackathon with Misnad, a Generative AI-powered platform designed to help users understand financial contracts before signing.

During the hackathon, I contributed to building an end-to-end financial contract analysis system that:

- Extracts text from digital and scanned contracts.
- Uses OCR for image-based PDF files.
- Identifies and explains important contractual clauses.
- Extracts stated financial amounts, fees, rates, and durations.
- Presents complex financial information in a simplified Arabic and English interface.
- Uses large language models and retrieval-augmented generation to provide grounded contract explanations.
- Helps users recognize financial obligations and important terms before making a decision.

The experience strengthened my ability to:

- Build under tight deadlines.
- Turn a financial problem into a practical technology product.
- Develop and test Generative AI workflows.
- Work across frontend, backend, OCR, and AI integration.
- Present a technical product to a non-technical audience.
- Improve a product based on testing and feedback.

### Project

Misnad — AI-Powered Financial Contract Analysis Platform

### Result

- Reached the final stage of the hackathon.
- Developed a functional MVP.
- Built a bilingual Arabic and English product experience.
- Gained practical experience in Generative AI for financial technology.
- Completed and presented the project as part of the hackathon.

---

# 9. Certifications and Courses

## Certificate 1

### Certificate Name

Exploratory Data Analysis for Machine Learning

### Issuer

IBM

### Date

November 2024

### Credential Link

https://www.coursera.org/account/accomplishments/verify/HIK6J0AXIFMS

## Certificate 2

### Certificate Name

Elements of AI for Business

### Issuer

University of Helsinki

### Date

December 2025

### Credential Link

https://courses.minnalearn.com/certificate/en/elements-of-ai-for-business/c9f4c1c1-cbda-4b1e-a9a6-99495e7fe813


## Certificate 3

### Certificate Name

Calculus for Machine Learning and Data Science

### Issuer

DeepLearning.AI

### Date

November 2024

### Credential Link

https://www.coursera.org/account/accomplishments/verify/K48H0Q5M2KU6
### Certificate Image


## Certificate 4

### Certificate Name

Linear Algebra for Machine Learning and Data Science

### Issuer

DeepLearning.AI

### Date

November 2024

### Credential Link

https://www.coursera.org/account/accomplishments/verify/5NL0T6LDJP5B


## Certificate 5

### Certificate Name

Python Classes and Inheritance

### Issuer

University of Michigan

### Date

December 2025

### Credential Link

http://coursera.org/account/accomplishments/verify/YZ8VG2BDUUES


## Certificate 6

### Certificate Name

Python Functions, Files, and Dictionaries

### Issuer

University of Michigan

### Date

December 2024

### Credential Link

https://www.coursera.org/account/accomplishments/verify/K8CZMVKC4R4X


## Certificate 7

### Certificate Name

Python Basics

### Issuer

University of Michigan

### Date

November 2024

### Credential Link

https://www.coursera.org/account/accomplishments/verify/MQAQ1PV9HKLU


# 10. Contact Section

## Contact Message

I’m open to opportunities in artificial intelligence, software development, and digital automation. Feel free to contact me to discuss a role, project, or collaboration.

## Email

a.alhabshi2002@gmail.com

## LinkedIn

www.linkedin.com/in/ahmed-alhabshi

## GitHub

https://github.com/AhmedAlhabshi
## Phone

+966535744113

## Location

Jeddah, Saudi Arabia



# 11. Portfolio Design Direction

## General Style

Dark premium technology portfolio.

## The Website Should Feel

- Modern
- Premium
- Clean
- Creative
- Organized
- Easy to scan
- Professional
- Technically impressive

## The Website Should Not Feel

- Generic
- Crowded
- Repetitive
- Like a ready-made template
- Over-animated
- Difficult to navigate
- Like a traditional CV page

## Preferred Colors

ضع اقتراحاتك:

- Background:
- Main text:
- Secondary text:
- Accent color:
- Card background:
- Borders:

## Font Style

- Modern
- Clean
- Highly readable
- Strong headings

## Animation Level

Subtle and polished.

## Important Design Rules

- The visitor should understand who Ahmed is within 30 seconds.
- Projects must appear near the top.
- All content must be accessible by scrolling.
- Hero buttons are shortcuts, not gates.
- Do not hide important information behind interactions.
- Avoid repeating the same card design in every section.
- Use whitespace and strong visual hierarchy.
- The mobile version must feel intentionally designed.
- Animations should support the content, not distract from it.

---

# 12. Website Structure

## Navigation

- Home
- Work
- About
- Experience
- Skills
- Achievements
- Contact

## Homepage Sections

1. Hero
2. Selected Projects
3. About Me
4. Experience and Education
5. Skills
6. Achievements
7. Contact

## Individual Project Pages

Each featured project should have its own page containing:

1. Project introduction
2. Project image
3. Problem
4. Solution
5. My role
6. Main features
7. Technologies
8. Challenges
9. How the challenges were solved
10. Result
11. Screenshots
12. GitHub or live link

---

# 13. Assets Checklist

## Personal Assets

- Profile photo
- CV PDF
- LinkedIn URL
- GitHub URL
- Email
- Phone number if displayed

## Misnad Assets

- Cover image
- Upload page
- Analysis results
- Your Money page
- Personalized analysis
- Mobile screenshot
- GitHub link
- Hackathon certificate

## Diamond Tools Assets

- Homepage
- Products page
- Product details
- Admin dashboard
- Mobile view
- Live website URL
- Company logo

## Booking System Assets

- Telegram menu
- Available times
- Inquiry menu
- n8n workflow
- Email notification
- Booking confirmation flow

## General Assets

- University logo if permitted
- Saudi Airlines logo if permitted
- Diamond Tools logo if permitted
- Technology icons
- Certificates
- QR Code لاحقًا

---

# 14. Missing Information

اكتب هنا أي معلومات تحتاج أن تبحث عنها أو تتأكد منها:

- تواريخ الدراسة.
- تاريخ بداية العمل.
- تواريخ التدريب.
- الرابط النهائي لموقع Diamond Tools.
- رابط LinkedIn.
- الإيميل المستخدم في البورتفوليو.
- رقم الهاتف وهل سيظهر للعامة.
- قائمة الشهادات.
- مشروع جامعي رابع.
- صور المشاريع بجودة جيدة.
- مستوى اللغات.
- رابط نسخة CV النهائية.

---

# 15. Private Information

لا تضف إلى الموقع معلومات حساسة مثل:

- رقم الهوية.
- العنوان المنزلي.
- وثائق خاصة.
- كلمات المرور.
- API keys.
- بيانات العملاء.
- معلومات داخلية سرية للشركة.
- مستودعات خاصة لا تريد مشاركتها.
- أرقام أو بيانات أعمال غير مصرح بنشرها.