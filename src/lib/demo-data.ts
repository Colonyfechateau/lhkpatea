import { TimelineAnalysis } from "@/types/timeline";

export const DEMO_DATA: TimelineAnalysis = {
  topic: "The History of Artificial Intelligence",
  summary:
    "Artificial Intelligence has evolved from theoretical concepts in the 1950s to today's transformative technology reshaping every industry. Key milestones include the Dartmouth Conference, expert systems era, AI winters, deep learning revolution, and the rise of large language models.",
  events: [
    {
      id: "1",
      title: "Dartmouth Conference",
      date: "1956",
      description:
        'The term "Artificial Intelligence" was coined at the Dartmouth Conference, organized by John McCarthy, Marvin Minsky, and others. This event is widely considered the founding moment of AI as a field.',
      category: "milestone",
      importance: 1,
      location: { name: "Hanover, NH, USA", lat: 43.7022, lng: -72.2896 },
      tags: ["founding", "academia"],
    },
    {
      id: "2",
      title: "ELIZA Chatbot Created",
      date: "1966",
      description:
        "Joseph Weizenbaum at MIT created ELIZA, one of the first chatbot programs, simulating a psychotherapist. It demonstrated natural language processing possibilities.",
      category: "technology",
      importance: 2,
      location: { name: "Cambridge, MA, USA", lat: 42.3601, lng: -71.0942 },
      tags: ["NLP", "chatbot"],
    },
    {
      id: "3",
      title: "First AI Winter",
      date: "1974",
      description:
        "Funding and interest in AI research collapsed after failing to meet overly optimistic expectations. The Lighthill Report in the UK was particularly damaging to AI research funding.",
      category: "setback",
      importance: 1,
      location: { name: "London, UK", lat: 51.5074, lng: -0.1278 },
      tags: ["funding", "winter"],
    },
    {
      id: "4",
      title: "Expert Systems Rise",
      date: "1980",
      description:
        "Expert systems like XCON became commercially successful, reigniting interest in AI. These rule-based systems could mimic decision-making of human experts in specific domains.",
      category: "technology",
      importance: 2,
      location: { name: "Pittsburgh, PA, USA", lat: 40.4406, lng: -79.9959 },
      tags: ["commercial", "expert-systems"],
    },
    {
      id: "5",
      title: "Deep Blue Defeats Kasparov",
      date: "1997",
      description:
        "IBM's Deep Blue became the first computer to defeat a reigning world chess champion, Garry Kasparov, in a match under standard time controls.",
      category: "milestone",
      importance: 1,
      location: { name: "New York, NY, USA", lat: 40.7128, lng: -74.006 },
      tags: ["chess", "IBM"],
    },
    {
      id: "6",
      title: "ImageNet & Deep Learning Revolution",
      date: "2012",
      description:
        "AlexNet, a deep convolutional neural network, won the ImageNet competition by a huge margin, sparking the deep learning revolution that would transform AI.",
      category: "technology",
      importance: 1,
      location: { name: "Toronto, Canada", lat: 43.6532, lng: -79.3832 },
      tags: ["deep-learning", "computer-vision"],
    },
    {
      id: "7",
      title: "AlphaGo Defeats Lee Sedol",
      date: "2016",
      description:
        "Google DeepMind's AlphaGo defeated world Go champion Lee Sedol 4-1. Go was considered far more complex than chess, making this a landmark achievement.",
      category: "milestone",
      importance: 1,
      location: { name: "Seoul, South Korea", lat: 37.5665, lng: 126.978 },
      tags: ["DeepMind", "reinforcement-learning"],
    },
    {
      id: "8",
      title: "Transformer Architecture Published",
      date: "2017",
      description:
        'Google researchers published "Attention Is All You Need", introducing the Transformer architecture that would become the foundation for modern LLMs.',
      category: "technology",
      importance: 1,
      location: {
        name: "Mountain View, CA, USA",
        lat: 37.3861,
        lng: -122.0839,
      },
      tags: ["transformer", "NLP"],
    },
    {
      id: "9",
      title: "GPT-3 Released",
      date: "2020",
      description:
        "OpenAI released GPT-3 with 175 billion parameters, demonstrating remarkable language generation capabilities and few-shot learning abilities.",
      category: "technology",
      importance: 2,
      location: {
        name: "San Francisco, CA, USA",
        lat: 37.7749,
        lng: -122.4194,
      },
      tags: ["LLM", "OpenAI"],
    },
    {
      id: "10",
      title: "ChatGPT Launches",
      date: "2022-11",
      description:
        "OpenAI launched ChatGPT, which reached 100 million users in two months, becoming the fastest-growing consumer application in history and bringing AI into mainstream consciousness.",
      category: "milestone",
      importance: 1,
      location: {
        name: "San Francisco, CA, USA",
        lat: 37.7749,
        lng: -122.4194,
      },
      tags: ["ChatGPT", "consumer-AI"],
    },
    {
      id: "11",
      title: "GPT-4 and Multimodal AI",
      date: "2023-03",
      description:
        "GPT-4 introduced multimodal capabilities (text + image understanding) and showed significant improvements in reasoning, passing professional exams at expert level.",
      category: "technology",
      importance: 1,
      location: {
        name: "San Francisco, CA, USA",
        lat: 37.7749,
        lng: -122.4194,
      },
      tags: ["multimodal", "GPT-4"],
    },
    {
      id: "12",
      title: "AI Regulation Era Begins",
      date: "2024",
      description:
        "The EU AI Act became the world's first comprehensive AI regulation. Governments worldwide began implementing AI governance frameworks as the technology's societal impact grew.",
      category: "policy",
      importance: 2,
      location: { name: "Brussels, Belgium", lat: 50.8503, lng: 4.3517 },
      tags: ["regulation", "EU"],
    },
  ],
  insights: [
    "AI development follows cycles of hype and disillusionment (AI winters), but each cycle reaches higher peaks of capability.",
    "Geographic centers of AI research shifted from the US East Coast (MIT, Dartmouth) to the West Coast (Google, OpenAI) and became increasingly global.",
    "The transition from rule-based systems to neural networks fundamentally changed AI's approach from encoding human knowledge to learning from data.",
    "Commercial applications have been the primary driver of sustained AI development, from expert systems in the 1980s to LLM-powered products today.",
  ],
};
