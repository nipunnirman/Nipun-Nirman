export const projectsData = [
  {
    title: 'A/L BIOLOGY AI QUESTION ANSWER ASSISTANT',
    description: 'Multi-agent RAG system using a 3-agent LangGraph pipeline to answer A/L Biology questions with chunk-level citations.',
    highlights: [
      '3-agent LangGraph pipeline (Retrieval, Summarization, Verification) with hallucination detection.',
      'Biology textbook PDFs indexed into Pinecone vector database with Markdown formatted responses.',
      'Full stack deployment on Vercel with Python serverless backend and Vite built React chatbot UI.'
    ],
    tech: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'Pinecone', 'React', 'Vercel'],
    link: 'https://al-bio-question-answer-resource-boo.vercel.app'
  },
  {
    title: 'Multi-Agent RAG Knowledge Management System',
    description: 'Production-ready knowledge management system where users upload PDFs, index them into Pinecone, and get answers through a collaborative LangGraph multi-agent RAG workflow.',
    highlights: [
      'LangGraph workflow of Retrieval, Summarization and Verification agents that cross-checks drafts against context to remove hallucinations.',
      'Asynchronous FastAPI backend with /index-pdf and /qa endpoints for PDF ingestion and question answering, managed with uv.',
      'Responsive React + TypeScript chat interface with citation rendering and Framer Motion animations.'
    ],
    tech: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'OpenAI', 'Pinecone', 'React', 'TypeScript', 'Framer Motion']
  },
  {
    title: 'Astrosera — Astronomy Learning Platform',
    description: 'A hybrid Retrieval-Augmented Generation (RAG) system integrating 6+ NASA APIs for real-time space data access alongside a historical knowledge base.',
    highlights: [
      'Architected a hybrid RAG system combining vector search (ChromaDB) and BM25 keyword search with reciprocal rank fusion.',
      'Built an AI agent with tool-calling capabilities using LangChain.',
      'Deployed a full-stack chatbot with a Streamlit frontend and FastAPI backend, containerized with Docker on AWS Elastic Beanstalk.'
    ],
    tech: ['Python', 'LangChain', 'ChromaDB', 'OpenAI', 'Sentence Transformers', 'FastAPI', 'Docker', 'AWS']
  },
  {
    title: 'Dementia Risk Prediction Model',
    description: 'Binary classification model achieving 94.19% ROC-AUC for dementia prediction using 195,196 clinical records from NACC dataset.',
    highlights: [
      '94.19% ROC-AUC with minimal overfitting',
      '18 derived features through feature engineering',
      '90.16% accuracy with 83.27% F1-score'
    ],
    tech: ['Python', 'XGBoost', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib']
  },
  {
    title: 'Exoplanet Discovery using Kepler Data',
    description: 'XGBoost model trained on NASA Kepler Objects of Interest (KOI) data that predicts whether a detected signal is a real exoplanet or a false positive, with an interactive Streamlit app for real-time probability scores.',
    highlights: [
      'Binary XGBoost classifier on 15 astrophysical and false-positive-flag features (orbital period, transit depth, planetary radius, SNR, stellar properties).',
      'Evaluated with ROC-AUC, PR-AUC, precision and recall, with scientific preprocessing and feature scaling.',
      'SHAP explainability visualises each feature\'s impact; built for the 2025 NASA Space Apps Challenge.'
    ],
    tech: ['Python', 'XGBoost', 'Scikit-Learn', 'Pandas', 'SHAP', 'Streamlit']
  },
  {
    title: 'Ad Classification & Recommendation System (Research FYP)',
    description: 'Smart billboard advertisement system for shopping malls that classifies ads with machine learning and recommends the best-fit ad for target demographics and real-time weather.',
    highlights: [
      'Random Forest classifier predicts target age group, gender, mood and weather categories for new ad titles.',
      'Recommendation engine scores stored ads against each target profile (0–4 match score) and rotates the best fit every 3 seconds.',
      'Live weather integration via the OpenWeatherMap API, with modular classifier, weather and recommendation services over a CSV ad database.'
    ],
    tech: ['Python', 'Scikit-Learn', 'Random Forest', 'Pandas', 'OpenWeatherMap API'],
    link: 'https://github.com/nipunnirman/Research-FYP'
  },
  {
    title: 'Cricket Toss Analysis & Win Prediction System',
    description: 'Comprehensive cricket analytics platform analyzing 500+ matches across 7 Sri Lankan cricket grounds, predicting match outcomes with 75%+ accuracy.',
    highlights: [
      'Built machine learning pipeline using XGBoost and Random Forest for optimal toss decision classifier, match winner predictor, and score regression.',
      'Feature engineering incorporating ground characteristics, team form, and meteorological data.',
      'Deployed interactive Streamlit dashboard and FastAPI backend with Docker containerization on AWS.'
    ],
    tech: ['Python', 'XGBoost', 'Scikit-Learn', 'Pandas', 'NumPy', 'Streamlit', 'FastAPI', 'Docker', 'AWS'],
    link: 'https://keththarama-stadium-toss-and-powerp.vercel.app'
  },
  {
    title: 'React E-Commerce Website',
    description: 'Responsive online store with shopping cart, product filtering, and mobile-first design.',
    highlights: [
      'Responsive design for all devices',
      'Product filtering and search',
      'Shopping cart functionality'
    ],
    tech: ['React', 'CSS', 'JavaScript', 'PHP']
  },
  {
    title: 'OralScan AI – Oral Cancer Detector',
    description: 'Full-stack deep learning web app that assesses oral cancer risk from images, using a custom CNN served through a high-performance FastAPI backend and a responsive glassmorphic React UI.',
    highlights: [
      'Custom TensorFlow/Keras CNN analyses oral images and returns a cancer probability score, with Pillow and NumPy preprocessing.',
      'Live webcam/mobile camera capture and drag-and-drop upload (JPG, PNG, WEBP) with an animated SVG risk gauge.',
      'Split deployment: TensorFlow API on Render and Vite frontend on Vercel, with a vercel.json rewrite proxying /api/* to avoid CORS and serverless size limits.'
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'FastAPI', 'React', 'Vite', 'NumPy', 'Render', 'Vercel'],
    link: 'https://oral-cancer-detector-cnn-deep-learn.vercel.app'
  },
  {
    title: 'Monaragala District Development Projects Management System',
    description: 'Comprehensive full-stack web application to track, manage, and visualize development projects across the Monaragala District.',
    highlights: [
      'Responsive public interface featuring interactive project explorer, Leaflet.js map integration, and Recharts analytics dashboard.',
      'Secure administrative portal with Node.js, Express.js, and MongoDB, implementing JWT role-based authentication.',
      'Integrated Cloudinary for scalable media management and image hosting.'
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Leaflet.js', 'Recharts'],
    link: 'https://development-projects-web-applicatio.vercel.app'
  },
  {
    title: 'Through My Pencil Full Stack Art ECommerce Platform',
    description: 'Comprehensive full stack e-commerce and portfolio application featuring secure role-based authentication and persistent shopping cart.',
    highlights: [
      'Integrated an OpenAI powered virtual assistant with custom prompt engineering to automatically handle customer inquiries.',
      'Implemented a streamlined WhatsApp redirect checkout flow for direct order processing.',
      'Created a responsive, modern UI deployed to Vercel, supported by a RESTful Node.js/Express backend hosted on Render.'
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI', 'Vite', 'Vercel', 'Render'],
    link: 'https://art-e-commerce-nine.vercel.app'
  },
  {
    title: 'Enterprise Chat Session Feedback System',
    description: 'Multi-tenant full-stack SaaS platform for dynamic post-chat feedback collection, eliminating IDOR vulnerabilities via secure UUID tokenization.',
    highlights: [
      'Implemented decoupled frontend-backend architecture featuring 2 distinct UI portals (Admin and Customer) built with React.',
      'Engineered a high-performance MongoDB data layer utilizing an Upsert pattern for real-time form configuration.',
      'Established zero-redundancy state management with strict 24-hour expiration validation.'
    ],
    tech: ['Kotlin', 'Spring Boot', 'React', 'Vite', 'MongoDB']
  },
  {
    title: 'A/L Study Focus — Full-Stack Study Management Web Application',
    description: 'Full-stack study management platform for A/L students with JWT-secured user authentication, supporting subject-specific session tracking.',
    highlights: [
      'Designed and implemented a RESTful API across 3 resource layers using Node.js and Express with a MongoDB backend.',
      'Developed an interactive weekly analytics dashboard with stacked bar charts displaying study time by subject.',
      'Resolved production 500 errors on Vercel by replacing ephemeral file-based caching with direct MongoDB queries.'
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Recharts', 'Vite', 'Vercel'],
    link: 'https://a-l-study-focus.vercel.app'
  }
];