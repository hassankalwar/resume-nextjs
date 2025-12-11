export interface Project {
    id: number
    title: string
    description: string
    image: string
    slug: string
    technologies?: string[]
    challenges?: string
    solutions?: string
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Car Auction Platform",
        slug: "car-auction-platform",
        description: "AI-enabled platform with live bidding, real-time updates via WebSocket, and price prediction models.",
        image: "/images/car-auction.jpg",
        technologies: ["Next.js", "Django", "WebSockets", "AI/ML", "Redis"],
        challenges: "Handling real-time bidding updates with low latency and integrating complex price prediction models.",
        solutions: "Implemented WebSockets for real-time communication and optimized the AI model inference pipeline."
    },
    {
        id: 2,
        title: "Shipping & Logistics System",
        slug: "shipping-logistics-system",
        description: "Automated shipment tracking and route optimization with real-time alerts using RAG & WebSocket.",
        image: "/images/vehicle-shipping.jpg",
        technologies: ["Django", "React", "PostgreSQL", "RAG", "Celery"],
        challenges: "Optimizing routes dynamically based on real-time traffic and shipment data.",
        solutions: "Used advanced algorithms for route optimization and RAG for intelligent alerting."
    },
    {
        id: 3,
        title: "Lawyers Chatbot",
        slug: "lawyers-chatbot",
        description: "AI-powered chatbot trained on legal data using RAG + OpenAI embeddings for answering queries.",
        image: "/images/car-auction.jpg",
        technologies: ["OpenAI API", "RAG", "Python", "Vector DB"],
        challenges: "Ensuring accuracy and context-awareness in legal query responses.",
        solutions: "Implemented RAG with a specialized legal knowledge base and fine-tuned prompts."
    },
    {
        id: 4,
        title: "AI Document Analyzer",
        slug: "ai-document-analyzer",
        description: "Tool to summarize and extract insights from legal/business documents using Django & Docker.",
        image: "/images/car-auction.jpg",
        technologies: ["Django", "Docker", "NLP", "OCR"],
        challenges: "Processing large and complex documents efficiently.",
        solutions: "Utilized asynchronous processing with Celery and optimized OCR pipelines."
    },
    {
        id: 5,
        title: "Disease Prediction System",
        slug: "disease-prediction-system",
        description: "ANN-based web app for disease risk analysis using clinical datasets.",
        image: "/images/car-auction.jpg",
        technologies: ["ANN", "Python", "Scikit-learn", "Flask"],
        challenges: "Achieving high accuracy with limited clinical datasets.",
        solutions: "Employed data augmentation techniques and optimized ANN architecture."
    },
]
