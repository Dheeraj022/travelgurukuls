"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  Sparkles,
  RotateCcw,
  ArrowRight,
  MessageCircle,
  Phone,
  Volume2,
  VolumeX,
} from "lucide-react";
import { allDestinations } from "@/data/destinations";
import { googleReviewsSummary } from "@/data/reviews";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";

interface ChatAction {
  label: string;
  href: string;
  external?: boolean;
  variant?: "primary" | "whatsapp" | "outline";
}

interface ChatMessage {
  id: string;
  sender: "jasmine" | "user";
  text: string;
  actions?: ChatAction[];
  quickReplies?: string[];
  done?: boolean;
}

const JASMINE_AVATAR = "/images/jasmine-avatar.jpg";
const INITIAL_QUICK_REPLIES = [
  "Plan a holiday",
  "Popular destinations",
  "Honeymoon ideas",
  "Visa help",
  "Talk to our team",
];

/**
 * Plays a gentle, pleasant two-note notification chime using Web Audio API.
 * Returns true if playback succeeded, false if blocked by browser autoplay policy.
 */
function playGentleChime(): boolean {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const notes = [
      { freq: 587.33, start: 0, dur: 0.22, gain: 0.06 }, // D5
      { freq: 880, start: 0.14, dur: 0.34, gain: 0.05 }, // A5
    ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const vol = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      vol.gain.setValueAtTime(0.0001, now + n.start);
      vol.gain.exponentialRampToValueAtTime(n.gain, now + n.start + 0.025);
      vol.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

      osc.connect(vol);
      vol.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.04);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 800);

    return ctx.state === "running";
  } catch {
    return false;
  }
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome",
    sender: "jasmine",
    text: "Hi! I’m Jasmine, your travel assistant at Travel Gurukuls. Tell me where you’d like to go, ask about visas or budgets, or tap a quick option below.",
    quickReplies: INITIAL_QUICK_REPLIES,
    done: true,
  };
}

function getThinkingLabel(rawInput: string): string {
  const input = rawInput.toLowerCase();
  if (/(visa|passport|document|schengen|e-visa)/.test(input)) {
    return "Checking visa guidelines…";
  }
  if (/(price|cost|budget|quote|rate|package)/.test(input)) {
    return "Preparing budget guidance…";
  }
  if (/(review|rating|trust|google|verified)/.test(input)) {
    return "Checking Google reviews…";
  }
  if (/(honeymoon|couple|romantic)/.test(input)) {
    return "Curating romantic escapes…";
  }
  if (/(family|kids|children|parents)/.test(input)) {
    return "Finding family-friendly trips…";
  }
  if (/(contact|call|phone|address|office|team)/.test(input)) {
    return "Getting desk contact details…";
  }
  const matchedDest = allDestinations.find((d) =>
    input.includes(d.name.toLowerCase())
  );
  if (matchedDest) {
    return `Looking up ${matchedDest.name} details…`;
  }
  return "Jasmine is thinking…";
}

function getJasmineReply(
  rawInput: string
): Omit<ChatMessage, "id" | "sender" | "done"> {
  const input = rawInput.trim().toLowerCase();

  if (
    /^(hi|hello|hey|namaste|good morning|good evening|good afternoon)\b/.test(
      input
    )
  ) {
    return {
      text: "Hello! Happy to help you plan your next international holiday. Which destination or travel style do you have in mind?",
      quickReplies: ["Maldives", "Bali", "Dubai", "Switzerland", "Plan a holiday"],
    };
  }

  if (/(thank|thanks|thank you|thx|bye|great|awesome)/.test(input)) {
    return {
      text: "You’re very welcome! Whenever you’re ready for exact dates and a custom quote, our Delhi desk is just a message away.",
      actions: [
        {
          label: "Start Free Quote",
          href: "/contact#enquiry-form",
          variant: "primary",
        },
        {
          label: "WhatsApp Team",
          href: buildWhatsAppUrl(),
          external: true,
          variant: "whatsapp",
        },
      ],
    };
  }

  const matchedDest = allDestinations.find((d) => {
    const name = d.name.toLowerCase();
    return input.includes(name) || input.includes(d.slug.replace(/-/g, " "));
  });

  if (matchedDest) {
    const details = [
      matchedDest.shortDescription,
      matchedDest.recommendedDuration
        ? `Ideal trip length: ${matchedDest.recommendedDuration}.`
        : "",
      matchedDest.bestTimeToVisit
        ? `Best time to visit: ${matchedDest.bestTimeToVisit}.`
        : "",
    ]
      .filter(Boolean)
      .join(" ");

    const actions: ChatAction[] = [];
    if (matchedDest.published) {
      actions.push({
        label: `Open ${matchedDest.name} Guide`,
        href: `/destinations/${matchedDest.slug}`,
        variant: "outline",
      });
    }
    actions.push({
      label: `Get ${matchedDest.name} Quote`,
      href: `/contact?destination=${encodeURIComponent(
        matchedDest.name
      )}#enquiry-form`,
      variant: "primary",
    });
    actions.push({
      label: "WhatsApp Us",
      href: buildWhatsAppUrl(
        matchedDest.whatsappMessage ||
          `Hi Travel Gurukuls, Jasmine helped me explore ${matchedDest.name}. Please share customized packages.`
      ),
      external: true,
      variant: "whatsapp",
    });

    return {
      text: `${matchedDest.name} is a great pick! ${details}`,
      actions,
      quickReplies: ["Visa help", "Budget guide", "Plan a holiday"],
    };
  }

  if (/(honeymoon|couple|romantic|anniversary|newlywed)/.test(input)) {
    return {
      text: "For honeymoons, our most requested picks are Maldives (overwater villas), Bali (Ubud pool villas + sunsets), Santorini, Paris & Switzerland, and Mauritius.",
      actions: [
        { label: "Honeymoon Ideas", href: "/honeymoon", variant: "outline" },
        {
          label: "Request Quote",
          href: "/contact?type=Honeymoon#enquiry-form",
          variant: "primary",
        },
      ],
      quickReplies: ["Maldives", "Bali", "Greece", "Switzerland"],
    };
  }

  if (/(family|kids|children|parents|senior)/.test(input)) {
    return {
      text: "Families love Singapore, Dubai, Thailand, Switzerland, Japan, and Australia for their comfortable stays, easy transport, and sightseeing suited to all ages.",
      actions: [
        { label: "Family Holidays", href: "/family-holidays", variant: "outline" },
        {
          label: "Plan Family Trip",
          href: "/contact?type=Family%20Vacation#enquiry-form",
          variant: "primary",
        },
      ],
      quickReplies: ["Singapore", "Dubai", "Thailand", "Australia"],
    };
  }

  if (/(luxury|5 star|five star|villa|private|premium)/.test(input)) {
    return {
      text: "We design private, slower-paced luxury trips with boutique resorts, private transfers, and tailored experiences across Maldives, Switzerland, France, Italy, Japan, and Mauritius.",
      actions: [
        { label: "Luxury Holidays", href: "/luxury-holidays", variant: "outline" },
        {
          label: "Custom Quote",
          href: "/contact?type=Luxury%20Holiday#enquiry-form",
          variant: "primary",
        },
      ],
    };
  }

  if (/(adventure|trek|hike|safari|mountain|thrill)/.test(input)) {
    return {
      text: "For scenic adventure, look at New Zealand, South Africa safaris, Cappadocia in Turkey, Georgia, Bali’s Mount Batur, or Sri Lanka’s tea hills.",
      actions: [
        { label: "Adventure Holidays", href: "/adventure-holidays", variant: "outline" },
        { label: "Plan Trip", href: "/contact#enquiry-form", variant: "primary" },
      ],
    };
  }

  if (/(group|friends|corporate|team|offsite)/.test(input)) {
    return {
      text: "We coordinate custom group trips starting from 6–8 travellers — Dubai, Thailand, Vietnam, Azerbaijan, Turkey, and Singapore are popular picks.",
      actions: [
        { label: "Group Tours", href: "/group-tours", variant: "outline" },
        {
          label: "Group Quote",
          href: "/contact?type=Corporate#enquiry-form",
          variant: "primary",
        },
      ],
    };
  }

  if (/(visa|passport|document|schengen|e-visa|evisa)/.test(input)) {
    return {
      text: "We help with clear visa checklists, timelines, and aligned flight/hotel itineraries. Start 6–8 weeks ahead for Schengen, UK, Japan, or Australia, and 2–4 weeks for Dubai, Vietnam, or Sri Lanka e-visas.",
      actions: [
        { label: "Visa Assistance Guide", href: "/visa-assistance", variant: "outline" },
        {
          label: "Ask on WhatsApp",
          href: buildWhatsAppUrl(
            "Hi Travel Gurukuls, I need visa documentation guidance for my upcoming trip."
          ),
          external: true,
          variant: "whatsapp",
        },
      ],
      quickReplies: ["Plan a holiday", "Popular destinations"],
    };
  }

  if (/(price|cost|budget|quote|rate|package|cheap|expensive|₹|rs)/.test(input)) {
    return {
      text: "International holiday prices change based on your exact travel dates, flight fares, and hotel category — so we share fresh verified quotes instead of guesswork. Tell us your destination and rough budget per person in our quick form!",
      actions: [
        { label: "Get Custom Quote", href: "/contact#enquiry-form", variant: "primary" },
        { label: "Sample Packages", href: "/packages", variant: "outline" },
      ],
      quickReplies: ["Maldives", "Bali", "Dubai", "Thailand"],
    };
  }

  if (/(review|rating|trust|google|verified|genuine)/.test(input)) {
    return {
      text: `Travel Gurukuls is rated ${googleReviewsSummary.rating.toFixed(1)} out of 5 on Google based on ${googleReviewsSummary.totalReviews} verified reviews from travellers across India.`,
      actions: [
        {
          label: "View Google Reviews",
          href: googleReviewsSummary.googleMapsUrl,
          external: true,
          variant: "outline",
        },
        { label: "Plan a Holiday", href: "/contact#enquiry-form", variant: "primary" },
      ],
    };
  }

  if (
    /(contact|call|phone|number|email|address|office|delhi|team|agent|human|talk)/.test(
      input
    )
  ) {
    return {
      text: `Reach our Delhi desk directly at ${siteConfig.phone.display} or ${siteConfig.email.display}. Office: ${siteConfig.address.full}.`,
      actions: [
        {
          label: `Call ${siteConfig.phone.display}`,
          href: siteConfig.phone.href,
          external: true,
          variant: "outline",
        },
        {
          label: "WhatsApp",
          href: buildWhatsAppUrl(),
          external: true,
          variant: "whatsapp",
        },
        { label: "Enquiry Form", href: "/contact#enquiry-form", variant: "primary" },
      ],
    };
  }

  if (/(popular|best|destination|where|suggest|recommend|europe|asia)/.test(input)) {
    return {
      text: "Right now our travellers ask most about Maldives, Bali, Dubai, Thailand, Singapore, Japan, Switzerland, France, Greece, and Turkey. Tap one below!",
      quickReplies: ["Maldives", "Bali", "Switzerland", "Japan", "Dubai", "Thailand"],
      actions: [{ label: "All Destinations", href: "/destinations", variant: "outline" }],
    };
  }

  if (/(plan|trip|holiday|vacation|book|itinerary)/.test(input)) {
    return {
      text: "Let’s get started! Our 6-step enquiry takes about a minute — share your destination, month, traveller count, and budget range, and our team will prepare a custom quote.",
      actions: [
        { label: "Start 6-Step Enquiry", href: "/contact#enquiry-form", variant: "primary" },
        {
          label: "WhatsApp",
          href: buildWhatsAppUrl(),
          external: true,
          variant: "whatsapp",
        },
      ],
      quickReplies: ["Honeymoon ideas", "Family trip", "Visa help"],
    };
  }

  return {
    text: "I can help with destination tips, trip lengths, visa timelines, and getting a custom quote from our Delhi desk. Try asking about a country (like Bali, Dubai, or Switzerland) or connect with us directly!",
    quickReplies: ["Popular destinations", "Visa help", "Budget guide", "Talk to our team"],
    actions: [
      { label: "Open Enquiry Form", href: "/contact#enquiry-form", variant: "primary" },
      {
        label: "WhatsApp Team",
        href: buildWhatsAppUrl(),
        external: true,
        variant: "whatsapp",
      },
    ],
  };
}

export function JasmineChatbot() {
  const [open, setOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [input, setInput] = useState("");
  const [thinkingLabel, setThinkingLabel] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(),
  ]);

  const endRef = useRef<HTMLDivElement | null>(null);
  const thinkTimerRef = useRef<number | null>(null);
  const streamTimerRef = useRef<number | null>(null);
  const chimePlayedRef = useRef(false);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const busy = thinkingLabel !== null || isStreaming;

  // Allow any button across the site (e.g. Hero "Meet Jasmine" pill) to open Jasmine
  useEffect(() => {
    const handleOpenEvent = () => {
      setShowTeaser(false);
      setOpen(true);
    };
    window.addEventListener("open-jasmine", handleOpenEvent);
    return () => window.removeEventListener("open-jasmine", handleOpenEvent);
  }, []);

  // Pop up greeting bubble + soft chime after ~3.5s on visit
  useEffect(() => {
    const teaserTimer = window.setTimeout(() => {
      setShowTeaser((prev) => (open ? prev : true));
      if (soundEnabledRef.current && !chimePlayedRef.current) {
        const played = playGentleChime();
        if (played) {
          chimePlayedRef.current = true;
        }
      }
    }, 3500);

    // Fallback: if browser blocked autoplay before gesture, play softly on first click
    const unlockOnGesture = () => {
      if (soundEnabledRef.current && !chimePlayedRef.current) {
        chimePlayedRef.current = true;
        playGentleChime();
      }
      window.removeEventListener("pointerdown", unlockOnGesture);
    };
    window.addEventListener("pointerdown", unlockOnGesture, { once: true });

    return () => {
      window.clearTimeout(teaserTimer);
      window.removeEventListener("pointerdown", unlockOnGesture);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinkingLabel, open]);

  const clearTimers = () => {
    if (thinkTimerRef.current) {
      window.clearTimeout(thinkTimerRef.current);
      thinkTimerRef.current = null;
    }
    if (streamTimerRef.current) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
  };

  useEffect(() => clearTimers, []);

  const streamReply = (reply: Omit<ChatMessage, "id" | "sender" | "done">) => {
    const id = `j-${Date.now()}`;
    const fullText = reply.text;
    let cursor = 0;

    setIsStreaming(true);
    setMessages((prev) => [
      ...prev,
      {
        id,
        sender: "jasmine",
        text: "",
        actions: reply.actions,
        quickReplies: reply.quickReplies,
        done: false,
      },
    ]);

    streamTimerRef.current = window.setInterval(() => {
      cursor += Math.random() > 0.65 ? 3 : 2;
      if (cursor >= fullText.length) {
        clearTimers();
        setMessages((prev) =>
          prev.map((m) =>
            m.id === id ? { ...m, text: fullText, done: true } : m
          )
        );
        setIsStreaming(false);
        return;
      }

      const slice = fullText.slice(0, cursor);
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, text: slice } : m))
      );
    }, 22);
  };

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean || busy) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: clean,
      done: true,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinkingLabel(getThinkingLabel(clean));

    thinkTimerRef.current = window.setTimeout(() => {
      setThinkingLabel(null);
      const reply = getJasmineReply(clean);
      streamReply(reply);
    }, 620);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleOpenToggle = () => {
    setShowTeaser(false);
    setOpen((prev) => !prev);
  };

  const handleReset = () => {
    clearTimers();
    setThinkingLabel(null);
    setIsStreaming(false);
    setMessages([createWelcomeMessage()]);
  };

  return (
    <>
      {/* Animated Luxury Concierge Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="jasmine-window"
            role="dialog"
            aria-label="Chat with Jasmine, Travel Gurukuls Concierge"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[138px] right-3 sm:right-6 md:bottom-[92px] z-50 w-[calc(100vw-24px)] max-w-[385px] h-[535px] max-h-[74vh] rounded-2xl bg-white border border-[#E8E6E2] shadow-[0_24px_70px_rgba(15,29,43,0.22)] flex flex-col overflow-hidden origin-bottom-right"
          >
            {/* Clean Light Editorial Header */}
            <div className="bg-white border-b border-[#E8E6E2] px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#F07828]/30 shrink-0 bg-[#F2EEE6]">
                  <Image
                    src={JASMINE_AVATAR}
                    alt="Jasmine, Travel Gurukuls Concierge"
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-white"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-lg leading-tight text-[#172B3D] flex items-center gap-1.5">
                    <span>Jasmine</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#F07828]" />
                  </p>
                  <p className="text-[11px] text-[#70757A] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                    <span>
                      {thinkingLabel
                        ? "Thinking…"
                        : isStreaming
                        ? "Typing…"
                        : "Travel Assistant · Online"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setSoundEnabled((prev) => !prev)}
                  title={soundEnabled ? "Mute chime" : "Enable chime"}
                  aria-label={soundEnabled ? "Mute chime" : "Enable chime"}
                  className="w-8 h-8 rounded-full hover:bg-[#FAF8F4] flex items-center justify-center text-[#70757A] hover:text-[#172B3D] transition-colors"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  title="Restart chat"
                  aria-label="Restart chat"
                  className="w-8 h-8 rounded-full hover:bg-[#FAF8F4] flex items-center justify-center text-[#70757A] hover:text-[#172B3D] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="w-8 h-8 rounded-full hover:bg-[#FAF8F4] flex items-center justify-center text-[#70757A] hover:text-[#172B3D] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Canvas */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#FAF8F4]">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex gap-2.5 ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "jasmine" && (
                    <div className="relative w-7 h-7 rounded-full overflow-hidden shrink-0 mt-0.5 bg-[#E8E6E2]">
                      <Image
                        src={JASMINE_AVATAR}
                        alt=""
                        fill
                        sizes="28px"
                        className="object-cover object-top"
                      />
                    </div>
                  )}

                  <div
                    className={`flex flex-col max-w-[82%] ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-[#172B3D] text-white rounded-br-sm"
                          : "bg-white border border-[#E8E6E2] text-[#252525] rounded-tl-sm shadow-[0_2px_10px_rgba(23,43,61,0.04)]"
                      }`}
                    >
                      <span>{msg.text}</span>
                      {msg.sender === "jasmine" && !msg.done && (
                        <span
                          aria-hidden="true"
                          className="inline-block w-[2px] h-[14px] bg-[#F07828] ml-0.5 align-middle animate-pulse"
                        />
                      )}
                    </div>

                    {/* Action buttons reveal after streaming */}
                    {msg.done && msg.actions && msg.actions.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-2 flex flex-wrap gap-1.5"
                      >
                        {msg.actions.map((action) => {
                          const cls =
                            action.variant === "primary"
                              ? "bg-[#F07828] text-white hover:bg-[#D96518]"
                              : action.variant === "whatsapp"
                              ? "bg-[#25D366] text-white hover:bg-[#1FB858]"
                              : "bg-white border border-[#E8E6E2] text-[#172B3D] hover:border-[#172B3D]";

                          if (action.external) {
                            return (
                              <a
                                key={action.label}
                                href={action.href}
                                target={
                                  action.href.startsWith("http")
                                    ? "_blank"
                                    : undefined
                                }
                                rel={
                                  action.href.startsWith("http")
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${cls}`}
                              >
                                {action.variant === "whatsapp" && (
                                  <MessageCircle className="w-3 h-3" />
                                )}
                                {action.href.startsWith("tel:") && (
                                  <Phone className="w-3 h-3" />
                                )}
                                <span>{action.label}</span>
                              </a>
                            );
                          }

                          return (
                            <Link
                              key={action.label}
                              href={action.href}
                              onClick={() => setOpen(false)}
                              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${cls}`}
                            >
                              <span>{action.label}</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}

                    {/* Quick Reply Chips */}
                    {msg.done && msg.quickReplies && msg.quickReplies.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: 0.06 }}
                        className="mt-2 flex flex-wrap gap-1.5"
                      >
                        {msg.quickReplies.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => sendMessage(chip)}
                            disabled={busy}
                            className="rounded-full border border-[#F07828]/40 bg-[#FEF3EA] hover:bg-[#F07828] hover:text-white px-3 py-1 text-[11px] font-medium text-[#172B3D] disabled:opacity-50 transition-colors"
                          >
                            {chip}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* AI Thinking Indicator */}
              {thinkingLabel && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2.5"
                >
                  <div className="relative w-7 h-7 rounded-full overflow-hidden shrink-0 bg-[#E8E6E2]">
                    <Image
                      src={JASMINE_AVATAR}
                      alt=""
                      fill
                      sizes="28px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="bg-white border border-[#E8E6E2] rounded-2xl rounded-tl-sm px-3.5 py-2.5 flex items-center gap-2 shadow-sm text-xs text-[#70757A]">
                    <Sparkles className="w-3.5 h-3.5 text-[#F07828] animate-pulse shrink-0" />
                    <span>{thinkingLabel}</span>
                  </div>
                </motion.div>
              )}
              <div ref={endRef} />
            </div>

            {/* Sleek Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="bg-white border-t border-[#E8E6E2] px-3 py-2.5 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Bali, visas, budget..."
                aria-label="Message Jasmine"
                className="flex-1 bg-[#FAF8F4] border border-[#E8E6E2] rounded-full px-4 py-2 text-sm text-[#252525] placeholder:text-[#70757A] focus:border-[#F07828] focus:bg-white outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#F07828] text-white flex items-center justify-center shrink-0 hover:bg-[#D96518] disabled:opacity-40 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auto-Appearing Greeting Teaser Bubble (after 3.5s) */}
      <AnimatePresence>
        {showTeaser && !open && (
          <motion.div
            key="jasmine-teaser"
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[134px] right-3 md:bottom-[86px] md:right-[76px] z-50 max-w-[240px] bg-white rounded-2xl rounded-br-sm border border-[#E8E6E2] shadow-[0_14px_38px_rgba(15,29,43,0.16)] p-3.5"
          >
            <button
              type="button"
              onClick={() => setShowTeaser(false)}
              aria-label="Dismiss greeting"
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#172B3D] text-white flex items-center justify-center shadow hover:bg-[#F07828] transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={handleOpenToggle}
              className="text-left block w-full"
            >
              <p className="text-[11px] font-semibold text-[#F07828] flex items-center gap-1.5">
                <span className="rounded-sm bg-[#F07828] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                  New
                </span>
                <span>Meet Jasmine</span>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#172B3D]">
                Try our new travel assistant — ask for destination tips, visa help, or a quick quote!
              </p>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Refined Floating Launcher with Real Portrait Avatar */}
      <button
        type="button"
        onClick={handleOpenToggle}
        aria-expanded={open}
        aria-label={open ? "Close Jasmine assistant" : "Chat with Jasmine"}
        className="group fixed bottom-[72px] right-3 md:bottom-6 md:right-6 z-50 flex items-center gap-2.5 rounded-full bg-white text-[#172B3D] pl-1.5 pr-4 py-1.5 shadow-[0_12px_34px_rgba(15,29,43,0.20)] border border-[#E8E6E2] hover:border-[#F07828]/60 hover:-translate-y-0.5 transition-all duration-200"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="absolute -top-2 right-2 rounded-full bg-[#F07828] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white shadow-sm"
          >
            New
          </span>
        )}
        <span className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#F07828]/50 shrink-0 bg-[#F2EEE6]">
          {open ? (
            <span className="w-full h-full bg-[#172B3D] text-white flex items-center justify-center">
              <X className="w-5 h-5" />
            </span>
          ) : (
            <Image
              src={JASMINE_AVATAR}
              alt="Jasmine"
              fill
              sizes="44px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </span>
        {!open && (
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 left-[38px] w-3 h-3 rounded-full bg-[#22C55E] border-2 border-white"
          />
        )}
        <span className="text-left leading-tight">
          <span className="block font-serif text-[15px] font-medium text-[#172B3D]">
            {open ? "Close" : "Jasmine"}
          </span>
          {!open && (
            <span className="block text-[10px] font-medium text-[#70757A] flex items-center gap-1">
              <span>Ask anything</span>
            </span>
          )}
        </span>
      </button>
    </>
  );
}
