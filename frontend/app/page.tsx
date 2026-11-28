"use client";

import React, { useState } from "react";
import { 
  Sparkles, 
  Calendar, 
  Cpu, 
  Code2, 
  Rocket, 
  Send, 
  MessageSquare, 
  CheckCircle, 
  ArrowRight,
  GraduationCap,
  Zap,
  Radio,
  Terminal,
  Mail,
  MapPin,
  Clock,
  Phone,
  Linkedin,
  Instagram,
  Layers,
  ExternalLink,
  ImageIcon
} from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function HomePage() {
  // AI Chat Assistant State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "System initialized. ⚡ I'm the EliteElectra Cyber Guide powered by Claude. Ask me about our upcoming hackathons, circuit workshops, robotics labs, or how to join our core crew!"
    }
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  // Gallery Filter State
  const [galleryFilter, setGalleryFilter] = useState("All");

  // Join Club Form State
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    department: "Electrical & Computer Eng", 
    year: "1st Year (Freshman)", 
    interest: "Embedded Systems & IoT" 
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Contact Form State
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: ""
  });
  const [isContactSent, setIsContactSent] = useState(false);

  // Sample Events
  const events = [
    {
      id: 1,
      title: "Circuitron 2026: IoT & Hardware Hackathon",
      date: "Dec 12-14, 2026",
      location: "Main Tech Auditorium",
      category: "Hardware & IoT",
      description: "36-hour sprint where students build autonomous robotics, smart microcontrollers, and IoT telemetry systems with industry mentors.",
      badge: "Flagship"
    },
    {
      id: 2,
      title: "Modern Embedded & AI Masterclass",
      date: "Dec 20, 2026",
      location: "Circuit Lab Hall B",
      category: "Workshop",
      description: "Hands-on session interfacing ESP32/Raspberry Pi microcontrollers with Java Spring backend services and cloud telemetry.",
      badge: "Hands-on"
    },
    {
      id: 3,
      title: "VLSI, PCB Design & Open Hardware",
      date: "Jan 08, 2027",
      location: "Robotics Arena, Block 4",
      category: "Circuit Design",
      description: "Master schematic capture, KiCAD PCB routing, and high-speed signal integrity for production-grade electronic circuits.",
      badge: "Free Entry"
    }
  ];

  // Executive Members (Leadership)
  const executiveMembers = [
    { 
      name: "Akshat Anand Singh", 
      role: "President & AI Lead", 
      branch: "ECE '27", 
      initials: "AS", 
      image: null 
    },
    { 
      name: "Ankit kumar", 
      role: "Vice President & Systems", 
      branch: "EEE '27", 
      initials: "AK", 
      image: null 
    },
    { 
      name: "Subha pain", 
      role: "Hardware & IoT Director", 
      branch: "CSE '28", 
      initials: "SP", 
      image: null 
    },
   
  ];

  // Core Members (8 Technical Leads & Coordinators)
  const coreMembers = [
    {
      name: "Aman Verma",
      role: "Embedded Firmware Lead",
      branch: "ECE '28",
      initials: "AV",
      image: null
    },
    {
      name: "Sneha Kumari",
      role: "PCB & Hardware Fabrication",
      branch: "EEE '28",
      initials: "SK",
      image: null
    },
    {
      name: "Vikram Rao",
      role: "Autonomous Drone Systems",
      branch: "Robotics '28",
      initials: "VR",
      image: null
    },
    {
      name: "Riya Gupta",
      role: "IoT Cloud & Telemetry",
      branch: "CSE '28",
      initials: "RG",
      image: null
    },
    {
      name: "Pooja Sharma",
      role: "VLSI & Circuit Simulation",
      branch: "ECE '29",
      initials: "PS",
      image: null
    },
    {
      name: "Tanmay Agarwal",
      role: "ROS & Edge Computing",
      branch: "Robotics '29",
      initials: "TA",
      image: null
    },
    {
      name: "Nikhil Singh",
      role: "Hackathon & Lab Coordinator",
      branch: "EEE '29",
      initials: "NS",
      image: null
    },
    {
      name: "Ananya Das",
      role: "Technical PR & Outreach",
      branch: "CSE '29",
      initials: "AD",
      image: null
    }
  ];

  // Gallery Showcase Items
  const galleryItems = [
    {
      id: 1,
      title: "Autonomous Obstacle Rover",
      category: "Robotics & AI",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=700&auto=format&fit=crop&q=80",
      description: "LiDAR-based SLAM robot navigating complex campus maze in under 45 seconds."
    },
    {
      id: 2,
      title: "WORKSHAP ON VLSI & IOT",
      category: "Hackathons",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700&auto=format&fit=crop&q=80",
      description: "360+ campus developers collaborating on IoT telemetry and edge AI controllers."
    },
    {
      id: 3,
      title: "Precision SMT & PCB Soldering",
      category: "Circuit Labs",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&auto=format&fit=crop&q=80",
      description: "Student engineers assembling 4-layer custom STM32 micro-flight controller boards."
    },
    {
      id: 4,
      title: "Custom Drone Telemetry Array",
      category: "Robotics & AI",
      image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=700&auto=format&fit=crop&q=80",
      description: "Quadcopter flight test telemetry synced live with Java Spring telemetry sockets."
    },
    {
      id: 5,
      title: "Embedded Microcontroller Workshop",
      category: "Workshops",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=700&auto=format&fit=crop&q=80",
      description: "Hands-on ESP32 firmware lab introducing freshman cohorts to hardware registers."
    },
    {
      id: 6,
      title: "High-Frequency Antenna & RF Lab",
      category: "Circuit Labs",
      image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=700&auto=format&fit=crop&q=80",
      description: "Spectrum analyzer tuning for LoRa mesh nodes deployed across college buildings."
    }
  ];

  const filteredGallery = galleryFilter === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === galleryFilter);

  // Handle Claude Chat
  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoadingAi) return;

    const newMessages: ChatMessage[] = [...messages, { role: "user", content: textToSend }];
    setMessages(newMessages);
    setInputQuery("");
    setIsLoadingAi(true);

    try {
      const response = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend }),
      });

      if (!response.ok) throw new Error("Failed to get response");
      const data = await response.json();
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setTimeout(() => {
        let reply = "EliteElectra conducts weekly hardware hack nights, competitive robotics labs, and microcontroller bootcamps. All students are welcome regardless of background!";
        if (textToSend.toLowerCase().includes("event") || textToSend.toLowerCase().includes("hackathon") || textToSend.toLowerCase().includes("circuit")) {
          reply = "Our flagship event is 'Circuitron 2026' on Dec 12-14 in the Main Tech Auditorium! Registrations are open under the Events section.";
        } else if (textToSend.toLowerCase().includes("join") || textToSend.toLowerCase().includes("membership")) {
          reply = "You can enroll right now via the Join form below. All departments are eligible!";
        }
        setMessages([...newMessages, { role: "assistant", content: reply }]);
      }, 600);
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsContactSent(true);
  };

  return (
    <div className="space-y-32 pb-24 overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative pt-16 md:pt-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#0B0B2B]/90 border border-cyan-400/40 text-cyan-300 shadow-[0_0_15px_rgba(0,191,255,0.25)] mb-8 backdrop-blur-md">
          <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>Circuitron TechXpo & Membership Open • Fall 2026</span>
        </div>

        <h1 className="text-4xl sm:text-7xl lg:text-8xl font-black tracking-tight max-w-5xl mx-auto leading-tight sm:leading-none font-tech">
          CIRCUITS. CODE. <br className="hidden sm:inline" />
          <span className="gradient-text drop-shadow-[0_0_35px_rgba(0,191,255,0.4)]">
            NEXT-GEN TECH.
          </span>
        </h1>

        <p className="mt-8 text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
          The university’s vanguard electronics, robotics, and intelligent systems club. Build custom PCBs, program edge AI devices, and compete in global hackathons.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="#join"
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] text-slate-950 font-black text-sm tracking-wider uppercase font-tech shadow-[0_0_20px_rgba(0,191,255,0.5)] hover:shadow-[0_0_35px_rgba(0,255,255,0.8)] transition-all flex items-center justify-center gap-2 hover:scale-105"
          >
            Join EliteElectra
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </a>
          <a
            href="#events"
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-[#0B0B2B]/80 hover:bg-[#131342] text-cyan-300 font-bold text-sm tracking-wider uppercase font-tech border border-cyan-400/40 hover:border-cyan-300 transition-all flex items-center justify-center gap-2 backdrop-blur-md shadow-[0_0_15px_rgba(0,191,255,0.15)]"
          >
            Explore Events
          </a>
        </div>

        {/* Stats Grid */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 bg-[#0B0B2B]/75 backdrop-blur-md p-8 rounded-2xl border border-cyan-400/20 shadow-[0_0_30px_rgba(0,191,255,0.1)] max-w-5xl mx-auto">
          <div className="border-r border-cyan-400/10 last:border-none">
            <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-tech">750+</div>
            <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mt-1">Engineers & Coders</div>
          </div>
          <div className="border-r border-cyan-400/10 last:border-none">
            <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-tech">50+</div>
            <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mt-1">Hardware Labs</div>
          </div>
          <div className="border-r border-cyan-400/10 last:border-none">
            <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-tech">$30K+</div>
            <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mt-1">Hackathon Bounty</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-tech">100%</div>
            <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mt-1">Hands-On Tech</div>
          </div>
        </div>
      </section>

      {/* 2. Technical Domains Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-tech">
            TECHNICAL <span className="gradient-text">DOMAINS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] rounded-full mx-auto mt-4"></div>
          <p className="mt-5 text-slate-300 text-base sm:text-lg">
            High-tech divisions engineered to transform theoretical campus knowledge into working hardware & code.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#0B0B2B]/70 backdrop-blur-md p-8 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/60 transition-all hover:shadow-[0_0_25px_rgba(0,191,255,0.25)] hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 flex items-center justify-center mb-6 shadow-[0_0_12px_rgba(0,191,255,0.3)]">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-tech text-white">VLSI, Circuits & IoT</h3>
            <p className="mt-3 text-slate-300 text-sm leading-relaxed">
              Design multi-layer PCBs, program microcontrollers (ESP32, STM32), and build telemetry nodes communicating with Java cloud backends.
            </p>
          </div>

          <div className="bg-[#0B0B2B]/70 backdrop-blur-md p-8 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/60 transition-all hover:shadow-[0_0_25px_rgba(0,191,255,0.25)] hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-cyan-300 border border-blue-400/30 flex items-center justify-center mb-6 shadow-[0_0_12px_rgba(0,191,255,0.3)]">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-tech text-white">Full-Stack & Cloud Systems</h3>
            <p className="mt-3 text-slate-300 text-sm leading-relaxed">
              Architect high-throughput reactive Java Spring Boot microservices and modern Next.js dashboards deployed globally to Vercel.
            </p>
          </div>

          <div className="bg-[#0B0B2B]/70 backdrop-blur-md p-8 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/60 transition-all hover:shadow-[0_0_25px_rgba(0,191,255,0.25)] hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-cyan-300 border border-purple-400/30 flex items-center justify-center mb-6 shadow-[0_0_12px_rgba(0,191,255,0.3)]">
              <Rocket className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-tech text-white">Robotics & Edge AI</h3>
            <p className="mt-3 text-slate-300 text-sm leading-relaxed">
              Build autonomous rovers, drones, and computer-vision sorting platforms using ROS, OpenCV, and embedded deep neural networks.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Claude AI Interactive Terminal */}
      <section id="ai-assistant" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-[#0B0B2B]/90 backdrop-blur-xl rounded-3xl border border-cyan-400/40 p-6 sm:p-10 shadow-[0_0_50px_rgba(0,191,255,0.2)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-cyan-400/20 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(0,191,255,0.4)]">
                <Terminal className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-tech tracking-wider flex items-center gap-2">
                  ELITEELECTRA NEURAL TERMINAL
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-900/60 border border-cyan-400/50 text-cyan-300 uppercase tracking-widest font-mono">
                    Online
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">Claude 3.5 Sonnet • Java Spring AI Gateway</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 bg-cyan-950/40 px-3 py-1.5 rounded-lg border border-cyan-400/30">
              <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
              <span>telemetry_active</span>
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => handleSendMessage("When is the next hardware hackathon?")}
              className="text-xs bg-[#080820] hover:bg-cyan-950/80 text-cyan-300 border border-cyan-400/30 hover:border-cyan-400/80 px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 font-mono"
            >
              <Sparkles className="w-3 h-3 text-cyan-400" />
              Next Hackathon?
            </button>
            <button
              onClick={() => handleSendMessage("What electronics lab equipment can I use?")}
              className="text-xs bg-[#080820] hover:bg-cyan-950/80 text-cyan-300 border border-cyan-400/30 hover:border-cyan-400/80 px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 font-mono"
            >
              <Cpu className="w-3 h-3 text-cyan-400" />
              Lab Gear Access?
            </button>
            <button
              onClick={() => handleSendMessage("How do I join the core team?")}
              className="text-xs bg-[#080820] hover:bg-cyan-950/80 text-cyan-300 border border-cyan-400/30 hover:border-cyan-400/80 px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 font-mono"
            >
              <Rocket className="w-3 h-3 text-cyan-400" />
              Join Core Crew
            </button>
          </div>

          {/* Chat Messages */}
          <div className="space-y-4 max-h-72 overflow-y-auto mb-6 pr-2 scrollbar-thin">
            {messages.map((m, index) => (
              <div
                key={index}
                className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-cyan-950/40 border border-cyan-400/30 ml-8 text-cyan-100"
                    : "bg-[#080820]/80 border border-cyan-400/20 mr-8 text-slate-300 font-mono"
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                  {m.role === "user" ? (
                    <>
                      <span>You (Cadet)</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Claude Cyber Assistant</span>
                    </>
                  )}
                </div>
                <div>{m.content}</div>
              </div>
            ))}
            {isLoadingAi && (
              <div className="p-4 rounded-2xl bg-[#080820]/80 border border-cyan-400/20 mr-8 text-cyan-300 text-sm font-mono flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                Processing query via Claude AI model...
              </div>
            )}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-3"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask anything about EliteElectra, circuits, workshops..."
              className="flex-1 bg-[#080820] border border-cyan-400/30 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 font-mono"
            />
            <button
              type="submit"
              disabled={isLoadingAi || !inputQuery.trim()}
              className="bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] hover:opacity-95 disabled:opacity-50 text-slate-950 font-bold px-6 py-3 rounded-xl transition shadow-[0_0_15px_rgba(0,191,255,0.4)] flex items-center justify-center font-tech"
            >
              <Send className="w-4 h-4 text-slate-950" />
            </button>
          </form>
        </div>
      </section>

      {/* 4. Featured Events Section */}
      <section id="events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-tech">
            FEATURED <span className="gradient-text">EVENTS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] rounded-full mx-auto mt-4"></div>
          <p className="mt-5 text-slate-300 text-base sm:text-lg">
            Compete in 36-hour hardware hacks, attend hands-on workshops, and earn certificates.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((evt) => (
            <div 
              key={evt.id} 
              className="bg-[#0B0B2B]/75 backdrop-blur-md rounded-2xl border border-cyan-400/20 p-7 flex flex-col justify-between hover:border-cyan-400/60 hover:shadow-[0_0_30px_rgba(0,191,255,0.25)] transition-all hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-400/30 text-cyan-300">
                    {evt.category}
                  </span>
                  <span className="text-xs font-bold text-slate-950 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] px-2.5 py-0.5 rounded-full font-tech">
                    {evt.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-tech">{evt.title}</h3>
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">{evt.description}</p>
              </div>

              <div className="border-t border-cyan-400/15 pt-5 space-y-2.5 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  <span>{evt.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-cyan-400" />
                  <span>{evt.location}</span>
                </div>
                <a 
                  href="#join"
                  className="w-full mt-4 bg-transparent hover:bg-gradient-to-r hover:from-[#00BFFF] hover:to-[#00FFFF] text-cyan-300 hover:text-slate-950 border border-cyan-400/50 font-bold py-2.5 rounded-full transition-all text-xs tracking-wider uppercase font-tech shadow-[0_0_12px_rgba(0,191,255,0.15)] hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] flex items-center justify-center"
                >
                  Register Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Campus Gallery Section */}
      <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-950/60 border border-cyan-400/30 text-cyan-300 mb-4 font-mono">
            <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span>Visual Archive & Lab Moments</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-tech">
            CAMPUS <span className="gradient-text">GALLERY</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] rounded-full mx-auto mt-4"></div>
          <p className="mt-5 text-slate-300 text-base sm:text-lg">
            Glimpses of robotics arenas, prototype testing, PCB fabrications, and late-night hackathon sprints.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {["All", "Robotics & AI", "Circuit Labs", "Hackathons", "Workshops"].map((category) => (
              <button
                key={category}
                onClick={() => setGalleryFilter(category)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all font-tech ${
                  galleryFilter === category
                    ? "bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] text-slate-950 shadow-[0_0_15px_rgba(0,191,255,0.6)] scale-105"
                    : "bg-[#0B0B2B]/80 text-cyan-300 border border-cyan-400/30 hover:border-cyan-400 hover:bg-[#131342]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="group relative bg-[#0B0B2B]/80 backdrop-blur-md rounded-2xl border border-cyan-400/20 overflow-hidden hover:border-cyan-400/70 hover:shadow-[0_0_30px_rgba(0,191,255,0.25)] transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B2B] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                <span className="absolute top-3 left-3 text-[11px] font-bold px-3 py-1 rounded-full bg-[#0B0B2B]/90 border border-cyan-400/40 text-cyan-300 font-mono shadow-md backdrop-blur-md">
                  {item.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white font-tech group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Team Section (Executive Members & Core Members) */}
      <section id="team" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-tech">
            MEET THE <span className="gradient-text">TEAM</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] rounded-full mx-auto mt-4"></div>
          <p className="mt-5 text-slate-300">
            Student directors, engineers, and technical specialists driving innovation at EliteElectra.
          </p>
        </div>

        {/* Part 1: Executive Members */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-tech tracking-wide inline-flex items-center justify-center gap-2">
              EXECUTIVE <span className="gradient-text">MEMBERS</span>
            </h3>
            <div className="w-16 h-1 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] rounded-full mx-auto mt-2.5 mb-2"></div>
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Leadership & Core Directorate
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {executiveMembers.map((member, index) => (
              <div 
                key={index} 
                className="bg-[#0B0B2B]/75 backdrop-blur-md p-6 rounded-2xl border border-cyan-400/20 text-center hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(0,191,255,0.2)] transition-all hover:-translate-y-1 flex flex-col items-center justify-between"
              >
                <div className="w-full flex flex-col items-center">
                  <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-24 h-24 rounded-full object-cover ring-2 ring-cyan-400 shadow-[0_0_20px_rgba(0,191,255,0.45)]"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-950/80 to-[#0B0B2B] border-2 border-cyan-400/70 flex items-center justify-center text-cyan-300 font-black text-2xl font-tech shadow-[0_0_20px_rgba(0,191,255,0.35)]">
                        {member.initials}
                      </div>
                    )}
                  </div>
                  <h4 className="text-base font-bold text-white font-tech">{member.name}</h4>
                  <p className="text-xs font-semibold text-cyan-400 mt-1">{member.role}</p>
                </div>
                <span className="text-[11px] text-slate-400 block mt-3 font-mono border-t border-cyan-400/15 pt-2 w-full">
                  {member.branch}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Core Members */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-tech tracking-wide inline-flex items-center justify-center gap-2">
              CORE <span className="gradient-text">MEMBERS</span>
            </h3>
            <div className="w-16 h-1 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] rounded-full mx-auto mt-2.5 mb-2"></div>
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              8 Technical Specialists & Coordinators
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {coreMembers.map((member, index) => (
              <div 
                key={index} 
                className="bg-[#0B0B2B]/75 backdrop-blur-md p-6 rounded-2xl border border-cyan-400/20 text-center hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(0,191,255,0.2)] transition-all hover:-translate-y-1 flex flex-col items-center justify-between"
              >
                <div className="w-full flex flex-col items-center">
                  <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-24 h-24 rounded-full object-cover ring-2 ring-cyan-400 shadow-[0_0_20px_rgba(0,191,255,0.45)]"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-950/80 to-[#0B0B2B] border-2 border-cyan-400/70 flex items-center justify-center text-cyan-300 font-black text-2xl font-tech shadow-[0_0_20px_rgba(0,191,255,0.35)]">
                        {member.initials}
                      </div>
                    )}
                  </div>
                  <h4 className="text-base font-bold text-white font-tech">{member.name}</h4>
                  <p className="text-xs font-semibold text-cyan-400 mt-1">{member.role}</p>
                </div>
                <span className="text-[11px] text-slate-400 block mt-3 font-mono border-t border-cyan-400/15 pt-2 w-full">
                  {member.branch}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Join the Club Section */}
      <section id="join" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-[#0B0B2B]/85 backdrop-blur-xl rounded-3xl border border-cyan-400/30 p-8 sm:p-12 shadow-[0_0_40px_rgba(0,191,255,0.15)]">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-tech">
              JOIN <span className="gradient-text">ELITEELECTRA</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] rounded-full mx-auto mt-3"></div>
            <p className="mt-4 text-slate-300 text-sm">
              Open to all university students across all departments. Register your spot below!
            </p>
          </div>

          {isSubmitted ? (
            <div className="text-center py-10">
              <CheckCircle className="w-16 h-16 text-cyan-400 mx-auto mb-4 animate-bounce" />
              <h3 className="text-2xl font-bold text-white font-tech">REGISTRATION CONFIRMED</h3>
              <p className="text-slate-300 text-sm mt-3 max-w-md mx-auto">
                Welcome to EliteElectra, {formData.name}! Check your email ({formData.email}) for Discord server access, hardware lab orientation, and kickoff details.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-6 text-cyan-400 text-sm font-semibold hover:underline font-mono"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-cyan-300 uppercase mb-2 font-mono">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Maya Chen"
                    className="w-full bg-[#080820] border border-cyan-400/30 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-cyan-300 uppercase mb-2 font-mono">University Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@university.edu"
                    className="w-full bg-[#080820] border border-cyan-400/30 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-cyan-300 uppercase mb-2 font-mono">Academic Year</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full bg-[#080820] border border-cyan-400/30 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option>1st Year (Freshman)</option>
                    <option>2nd Year (Sophomore)</option>
                    <option>3rd Year (Junior)</option>
                    <option>4th Year (Senior)</option>
                    <option>Graduate / Postgrad</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-cyan-300 uppercase mb-2 font-mono">Technical Track</label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full bg-[#080820] border border-cyan-400/30 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option>VLSI, Microcontrollers & IoT</option>
                    <option>Full-Stack Web & Java Systems</option>
                    <option>Robotics, Drones & Edge AI</option>
                    <option>PCB Design & Open Hardware</option>
                    <option>Hackathon Squad & Event PR</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-6 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] hover:opacity-95 text-slate-950 font-black py-4 rounded-full transition shadow-[0_0_20px_rgba(0,191,255,0.4)] hover:shadow-[0_0_35px_rgba(0,255,255,0.7)] text-xs tracking-wider uppercase font-tech"
              >
                Submit Application
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 8. Contact Us Section (Get in Touch) */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-[#0B0B2B]/90 backdrop-blur-xl rounded-3xl border border-cyan-400/30 p-8 sm:p-14 shadow-[0_0_50px_rgba(0,191,255,0.15)] relative overflow-hidden">
          {/* Subtle Cyber Grid Background Accent */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid lg:grid-cols-12 gap-12 items-start relative z-10">
            {/* Left Column: Get in Touch & Message Form */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-[#00FFFF] font-tech tracking-tight">
                  Get in Touch
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] rounded-full mt-2.5 mb-5"></div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                  Have questions about TechXpo 2026? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
              </div>

              {isContactSent ? (
                <div className="bg-[#080820]/80 border border-cyan-400/40 rounded-2xl p-8 text-center space-y-4">
                  <CheckCircle className="w-14 h-14 text-cyan-400 mx-auto animate-bounce" />
                  <h3 className="text-xl font-bold text-white font-tech">TRANSMISSION RECEIVED</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Thank you, {contactData.name}! Your message has been routed to the EliteElectra team. We'll reply to <span className="text-cyan-300 font-mono">{contactData.email}</span> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsContactSent(false);
                      setContactData({ name: "", email: "", subject: "General Inquiry", message: "" });
                    }}
                    className="text-cyan-400 text-xs font-semibold hover:underline font-mono"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={contactData.name}
                      onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full bg-[#080820]/90 border border-cyan-500/30 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={contactData.email}
                      onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                      placeholder="Enter your email address"
                      className="w-full bg-[#080820]/90 border border-cyan-500/30 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={contactData.message}
                      onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                      placeholder="Tell us about your inquiry..."
                      className="w-full bg-[#080820]/90 border border-cyan-500/30 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 resize-none transition"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-9 py-3.5 rounded-xl bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] hover:opacity-95 text-slate-950 font-black text-xs uppercase tracking-wider font-tech shadow-[0_0_20px_rgba(0,191,255,0.4)] hover:shadow-[0_0_35px_rgba(0,255,255,0.7)] transition-all flex items-center justify-center gap-2"
                  >
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5 text-slate-950" />
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Contact Information Cards & Socials */}
            <div className="lg:col-span-5 space-y-7">
              <h3 className="text-2xl font-bold text-white font-tech tracking-wide">
                Contact Information
              </h3>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#092238] border border-cyan-400/40 text-cyan-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,191,255,0.25)]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-tech">Email</h4>
                  <a href="mailto:eliteelectra.rvscet@gmail.com" className="text-sm text-cyan-300 font-mono hover:underline block mt-0.5">
                    eliteelectra.rvscet@gmail.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#092238] border border-cyan-400/40 text-cyan-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,191,255,0.25)]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-tech">Address</h4>
                  <p className="text-sm text-slate-200 mt-0.5">RVSCET, Jamshedpur</p>
                  <p className="text-sm text-slate-300">Jharkhand, India</p>
                  <p className="text-xs text-slate-400 font-mono mt-1">Room 112A, B3 Admission Building</p>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#092238] border border-cyan-400/40 text-cyan-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,191,255,0.25)]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-tech">Phone</h4>
                  <a href="tel:+918019741521" className="text-sm text-cyan-300 font-mono hover:underline block mt-0.5">
                    +91 9835715789
                  </a>
                  <a href="tel:+918002923994" className="text-sm text-cyan-300 font-mono hover:underline block mt-0.5">
                    +91 8002923994
                  </a>
                </div>
              </div>

              {/* Social Channels (LinkedIn & Instagram) */}
              <div className="pt-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-3">
                  Connect on Socials
                </h4>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://linkedin.com/company/eliteelectra-rvscet"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#092238] border border-cyan-400/40 text-cyan-300 hover:text-white hover:border-cyan-300 hover:bg-[#0e3455] transition text-xs font-semibold font-mono shadow-[0_0_12px_rgba(0,191,255,0.15)]"
                  >
                    <Linkedin className="w-4 h-4 text-cyan-400" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href="https://www.instagram.com/eliteelectra.rvscet"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#092238] border border-cyan-400/40 text-cyan-300 hover:text-white hover:border-cyan-300 hover:bg-[#0e3455] transition text-xs font-semibold font-mono shadow-[0_0_12px_rgba(0,191,255,0.15)]"
                  >
                    <Instagram className="w-4 h-4 text-pink-400" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>

              {/* View Full Contact Page / Campus Map Button */}
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=RVS+College+of+Engineering+and+Technology+Jamshedpur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-cyan-400/70 hover:border-cyan-300 text-cyan-300 hover:text-white hover:bg-cyan-950/50 text-xs font-bold tracking-wider uppercase font-tech transition shadow-[0_0_15px_rgba(0,191,255,0.2)]"
                >
                  <span>View Full Contact Page & Map</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Embedded Campus Map Mini Preview */}
              <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-cyan-400/30 shadow-[0_0_20px_rgba(0,191,255,0.2)] bg-[#080820]">
                <iframe
                  title="RVS College of Engineering and Technology Location Map"
                  src="https://maps.google.com/maps?q=R.V.S.+College+of+Engineering+and+Technology,+Jamshedpur&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 filter contrast-125 opacity-85 hover:opacity-100 transition-opacity"
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
