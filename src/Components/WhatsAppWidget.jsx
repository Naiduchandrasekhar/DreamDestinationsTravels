import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaTimes, FaPaperPlane } from "react-icons/fa";
import { buildWhatsAppUrl, siteConfig } from "../utils/siteConfig";

const quickReplies = [
  { label: "Book a car", message: "Hi, I would like to book a chauffeur-driven car in Vizag." },
  { label: "Airport pickup", message: "Hi, I need a Vizag airport pickup quote." },
  { label: "Tour packages", message: "Can you share details for Araku / Lambasingi tour packages?" },
];

const WhatsAppWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: "bot",
      text: `Hi! Welcome to ${siteConfig.shortName}. How can we plan your ride today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const panelRef = useRef(null);
  const bodyRef = useRef(null);

  // Auto-scroll chat body smoothly whenever messages update or panel opens
  useEffect(() => {
    if (open && bodyRef.current) {
      bodyRef.current.scrollTo({
        top: bodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, open]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const openWhatsApp = (message) => {
    const url = buildWhatsAppUrl(message || siteConfig.defaultWhatsappMessage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const sendMessage = (text) => {
    const trimmed = text?.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { id: Date.now(), from: "user", text: trimmed }]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: "bot",
          text: 'Got it! Tap "Open in WhatsApp" below to send this directly to our team.',
        },
      ]);
    }, 350);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    sendMessage(text);
    openWhatsApp(text);
  };

  const lastUserMessage = [...messages].reverse().find((m) => m.from === "user")?.text;

  return (
    <div className="whatsapp-widget" ref={panelRef}>
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-chat-panel"
            className="whatsapp-panel"
            role="dialog"
            aria-label="WhatsApp quick chat"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <div className="whatsapp-header">
              <div className="whatsapp-header-info">
                <span className="whatsapp-avatar" aria-hidden="true">
                  <FaWhatsapp size={20} />
                </span>
                <div>
                  <h2 className="whatsapp-title">Dream Destinations</h2>
                  <p className="whatsapp-subtitle">Chat with us on WhatsApp</p>
                </div>
              </div>
              <button
                type="button"
                className="dd-close-btn whatsapp-close-btn"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp chat"
              >
                <FaTimes size={14} />
              </button>
            </div>

            <div className="whatsapp-body" ref={bodyRef} aria-live="polite" data-lenis-prevent>
              {messages.map((msg) => (
                <div key={msg.id} className={`whatsapp-message ${msg.from}`}>
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="whatsapp-quick-section">
              <div className="whatsapp-quick">
                {quickReplies.map((reply) => (
                  <button
                    key={reply.label}
                    type="button"
                    className="whatsapp-quick-btn"
                    onClick={() => sendMessage(reply.message)}
                  >
                    {reply.label}
                  </button>
                ))}
              </div>
            </div>

            <form className="whatsapp-input" onSubmit={handleSubmit}>
              <label htmlFor="wa-chat-input" className="sr-only">
                Type your trip details
              </label>
              <input
                id="wa-chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your trip details..."
              />
              <button type="submit" className="whatsapp-send" aria-label="Send message on WhatsApp">
                <FaPaperPlane size={14} style={{ transform: "translate(-1px, 1px)" }} />
              </button>
            </form>

            <div className="whatsapp-direct-wrap">
              <button
                type="button"
                className="whatsapp-direct"
                onClick={() => openWhatsApp(lastUserMessage || siteConfig.defaultWhatsappMessage)}
              >
                <FaWhatsapp size={17} aria-hidden="true" />
                Open in WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`whatsapp-fab ${open ? "is-open" : ""}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        aria-expanded={open}
        aria-controls="whatsapp-chat-panel"
      >
        {open ? <FaTimes size={22} /> : <FaWhatsapp />}
      </button>
    </div>
  );
};

export default WhatsAppWidget;
