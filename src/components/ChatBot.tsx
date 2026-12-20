import { useState, useRef, useEffect } from "react";
import "./UI/ChatBot.css";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

// Match terms at the start of a word, so "hi" no longer matches "which" or
// "this", while "project" still matches "projects".
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const matches = (text: string, ...terms: string[]) =>
  terms.some((t) => new RegExp(`\\b${escapeRegExp(t)}`, "i").test(text));
const matchesWord = (text: string, ...terms: string[]) =>
  terms.some((t) => new RegExp(`\\b${escapeRegExp(t)}\\b`, "i").test(text));

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! 👋 I'm Onkar's portfolio assistant. Ask me about his iOS work at ixigo (the Hotels SDK and Rewards SDK), his projects, skills, or education at IIT Jodhpur!",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateResponse(inputValue.toLowerCase());
      const botMessage: Message = {
        id: Date.now(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const generateResponse = (userInput: string): string => {
    // Topic answers come first; a plain greeting is handled at the end
    if (
      matches(userInput, "name") ||
      matches(userInput, "who are you") ||
      matches(userInput, "who is")
    ) {
      return "This is Onkar Singh Rajput's portfolio! He's a Software Development Engineer 1 (iOS) at ixigo and a BTech graduate from IIT Jodhpur (2021-2025). He built ixigo's native Hotels booking funnel and shipped it as an SDK used across ixigo's apps.";
    }
    if (
      matches(userInput, "skill") ||
      matches(userInput, "technology") ||
      matches(userInput, "tech stack")
    ) {
      return "Onkar's skills: iOS (SwiftUI, UIKit, MVVM, Combine, Swift Concurrency, Lottie, Swift Package Manager, XCTest/XCUITest), languages (Swift, C, C++, Python, JavaScript, TypeScript, HTML, CSS), web & other (React, Next.js, Django, Firestore, PostgreSQL, pandas, NumPy, scikit-learn, OpenCV), and tools (Git, GitLab, Docker, Xcode).";
    }
    if (
      matches(userInput, "agentic") ||
      matches(userInput, "agent") ||
      matches(userInput, "multi-agent")
    ) {
      return "Onkar is an expert in Agentic AI! He's built autonomous multi-agent systems using LangChain, LangGraph, and Autogen, including a self-replicating AI system with 20+ parallel agents and sophisticated coordination patterns.";
    }
    if (matches(userInput, "langchain") || matches(userInput, "langgraph")) {
      return "Onkar extensively uses LangChain and LangGraph to build sophisticated agentic systems. His Sidekick project uses these frameworks to create autonomous agents with memory persistence and web automation!";
    }
    if (
      matches(userInput, "hotel") ||
      matches(userInput, "sdk") ||
      matches(userInput, "reward")
    ) {
      return "Onkar built ixigo's native Hotels booking funnel in SwiftUI (Home, Search Results with a map view, Hotel Detail, Room Selection, Booking Review and Confirmation) and shipped it as a multi-host SDK that's live in the Flights, Trains, ConfirmTkt and AbhiBus apps. As an intern he built the ixigo Rewards SDK from scratch as a reusable module.";
    }
    if (matches(userInput, "project")) {
      return "Onkar's work at ixigo: 1) the Hotels SDK (native booking funnel, live in 4 apps), 2) the Rewards SDK, 3) Flights UI automation & Spotlight onboarding. Personal projects: 4) Weather App (SwiftUI), 5) Online Voting System (React + Django), plus AI projects (Sidekick, AI Trading Floor, Distributed Agent Network) and an e-commerce site. Check the Work section!";
    }
    if (
      matches(userInput, "ios") ||
      matches(userInput, "swift") ||
      matches(userInput, "swiftui") ||
      matches(userInput, "weather")
    ) {
      return "iOS is Onkar's main focus! At ixigo he builds the Hotels SDK with SwiftUI, UIKit, Swift Concurrency and MVVM, and earlier built the Rewards SDK and Flights UI automation with XCUITest. He also built a SwiftUI Weather App with real-time, location-based forecasts.";
    }
    if (
      matches(userInput, "ecommerce") ||
      matches(userInput, "e-commerce") ||
      matches(userInput, "mern")
    ) {
      return "The E-Commerce Website is a full-stack MERN application with JWT/OAuth authentication, role-based access control, search filters, and personalized recommendations built with React, Node.js, Express, MongoDB, Tailwind CSS & Material-UI!";
    }
    if (matches(userInput, "voting")) {
      return "The Online Voting System helps people vote from outside their hometown. Features OTP-based authentication, officer dashboard for real-time tracking, and voter dashboard. Built with React, Django, TypeScript, PostgreSQL, Material-UI & Tailwind CSS!";
    }
    if (matches(userInput, "sidekick")) {
      return "Sidekick is Onkar's multi-agent personal assistant built with LangGraph and LangChain. It features Worker and Evaluator agents, can browse the web with Playwright, execute Python scripts, and has memory persistence with SQLite!";
    }
    if (matches(userInput, "trading") || matches(userInput, "trading floor")) {
      return "The AI Trading Floor is a multi-model stock trading simulation developed under RAID Society at IIT Jodhpur. It uses MCP (Model Context Protocol) architecture with a Gradio dashboard for real-time portfolio tracking and performance analytics!";
    }
    if (
      matches(userInput, "distributed") ||
      matches(userInput, "self-replicating")
    ) {
      return "The Distributed Agent Network is groundbreaking! It's a self-replicating AI system where agents autonomously generate other agents with unique personalities. Uses gRPC for communication, supports 20+ parallel agents with emergent behavior, and features meta-programming where AI writes code to spawn new agents!";
    }
    if (
      matches(userInput, "experience") ||
      matches(userInput, "work") ||
      matches(userInput, "intern")
    ) {
      return "Onkar's experience: 1) Software Development Engineer 1 (iOS) at ixigo, Gurugram (Jan 2026 - Present) - built the native Hotels booking funnel and Hotels SDK. 2) Software Development Intern (iOS) at ixigo (Jun 2025 - Jan 2026) - built the Rewards SDK, Flights UI automation (+30% testing efficiency) and Spotlight onboarding (+15% new-user retention). 3) Software Development Intern at KbCloudtech (May - Jul 2024, Remote) - built a Mandir Management System with React, Next.js and Firestore.";
    }
    if (matches(userInput, "ixigo")) {
      return "Onkar has been at ixigo in Gurugram since June 2025: as an iOS intern he built the Rewards SDK, Flights UI automation and Spotlight onboarding, and since January 2026 as SDE 1 (iOS) he has built the native Hotels booking funnel, shipped as an SDK live in the Flights, Trains, ConfirmTkt and AbhiBus apps.";
    }
    if (
      matches(userInput, "mandir") ||
      matches(userInput, "temple") ||
      matches(userInput, "kbcloudtech")
    ) {
      return "At KbCloudtech (May-July 2024, Remote), Onkar developed a Mandir Management System for temple operations including event management, donation tracking, and volunteer coordination. Firestore real-time sync gave a 25% performance boost, and role-based access with optimized API calls improved scalability by 20%.";
    }
    if (
      matches(userInput, "education") ||
      matches(userInput, "college") ||
      matches(userInput, "iit") ||
      matches(userInput, "degree")
    ) {
      return "Onkar completed his BTech at IIT Jodhpur (2021-2025). His coursework includes DSA, AI, Machine Learning, Deep Learning, AI in Healthcare, Probability & Stochastic Processes, and Linear Algebra.";
    }
    if (
      matches(userInput, "contact") ||
      matches(userInput, "email") ||
      matches(userInput, "reach") ||
      matches(userInput, "phone")
    ) {
      return "You can reach Onkar at: 📧 onkar.singh.rajput.10@gmail.com or 📱 +91 7266998538. Find him on GitHub and LinkedIn! Check the Contact section for all details.";
    }
    if (
      matches(userInput, "github") ||
      matches(userInput, "linkedin") ||
      matches(userInput, "social")
    ) {
      return "Connect with Onkar on GitHub (github.com/onkar-singh-rajput-23) and LinkedIn (linkedin.com/in/onkar-singh-rajput-b47135229)! Links are in the Contact section.";
    }
    if (matches(userInput, "about") || matches(userInput, "background")) {
      return "Onkar Singh Rajput is an iOS engineer at ixigo with 1.5 years of experience building production SwiftUI and UIKit features. He built ixigo's native Hotels booking funnel and Rewards SDK, and graduated from IIT Jodhpur (2021-2025). He also builds web apps with React, Next.js and Django.";
    }
    if (
      matches(userInput, "leadership") ||
      matches(userInput, "secretary") ||
      matches(userInput, "kabaddi") ||
      matches(userInput, "position")
    ) {
      return "Onkar held multiple leadership positions: Secretary of Kabaddi Club (Sep 2022-Apr 2023), Intra Societal Secretary of Frame-X Film Society (Sep 2022-Apr 2023), and Assistant Head at Varchas Event (Winter 2022) at IIT Jodhpur!";
    }
    if (
      matches(userInput, "machine learning") ||
      matchesWord(userInput, "ml") ||
      matchesWord(userInput, "ai") ||
      matches(userInput, "data science")
    ) {
      return "Onkar specializes in Agentic AI and Data Science! He has coursework in AI, ML, Deep Learning, and works with Pandas, NumPy, scikit-learn, and OpenCV. His main focus is building autonomous multi-agent systems with LangChain, LangGraph, and Autogen.";
    }
    if (matches(userInput, "python") || matches(userInput, "programming")) {
      return "Onkar is highly proficient in Python (his primary language for AI/ML) along with C, C++, SQL, JavaScript, HTML, and CSS. He uses Python extensively for building agentic systems, data science, and automation!";
    }
    if (
      matches(userInput, "react") ||
      matches(userInput, "web") ||
      matches(userInput, "frontend")
    ) {
      return "Alongside iOS, Onkar builds web apps with React, Next.js and TypeScript. At KbCloudtech he built a Mandir Management System with React, Next.js, Firestore, MUI and Tailwind CSS, and his Online Voting System uses React with Django.";
    }
    if (
      matches(userInput, "testimonial") ||
      matches(userInput, "recommendation")
    ) {
      return "You can find recommendations for Onkar on his LinkedIn profile (linkedin.com/in/onkar-singh-rajput-b47135229). His work at ixigo includes the Hotels SDK, the Rewards SDK and the Flights UI automation suite.";
    }
    if (
      matches(userInput, "certificate") ||
      matches(userInput, "certification")
    ) {
      return "Onkar has 3 certifications: 1) Agentic AI from Udemy (July 25, 2023) - covering autonomous agents & multi-agent architectures, 2) Responsive Web Design from freeCodeCamp (2023) - HTML, CSS, responsive design, flexbox, grid & accessibility, 3) International Conference in Brain Science participation (Jan 23-26, 2023).";
    }
    if (matches(userInput, "raid") || matches(userInput, "society")) {
      return "Onkar works with RAID Society at IIT Jodhpur where he developed the AI Trading Floor project - a multi-model stock trading simulation using MCP architecture with real-time portfolio tracking!";
    }
    if (matchesWord(userInput, "hello", "hi", "hey")) {
      return "Hello! I'm here to help you learn about Onkar Singh Rajput - an iOS engineer at ixigo and IIT Jodhpur graduate. He builds production SwiftUI and UIKit features for a large-scale travel app!";
    }
    return "That's a great question! Ask me about Onkar's work at ixigo (the Hotels SDK, Rewards SDK and UI automation), his projects (Weather App, Voting System, AI projects), skills (SwiftUI, UIKit, React), or IIT Jodhpur education!";
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        className={`chat-toggle ${isOpen ? "open" : ""}`}
        onClick={toggleChat}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        )}
      </button>

      {/* Chat Window */}
      <div className={`chat-window ${isOpen ? "open" : ""}`}>
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div>
              <h3>Portfolio Assistant</h3>
              <span className="chat-status">Online</span>
            </div>
          </div>
          <button
            className="chat-close"
            onClick={toggleChat}
            aria-label="Close chat"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`message ${
                message.sender === "user" ? "user-message" : "bot-message"
              }`}
            >
              <div className="message-content">
                <p>{message.text}</p>
                <span className="message-time">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message bot-message">
              <div className="message-content typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-container" onSubmit={handleSendMessage}>
          <input
            ref={inputRef}
            type="text"
            className="chat-input"
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            aria-label="Chat message input"
          />
          <button
            type="submit"
            className="chat-send-btn"
            disabled={!inputValue.trim()}
            aria-label="Send message"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
    </>
  );
};

export default ChatBot;
