import { useState, useRef, useEffect } from "react";

import {
  BrainCircuit,
  Send,
  Trash2,
  User,
  History as HistoryIcon,
} from "lucide-react";

import { PageHeading, Panel } from "../components/UI.jsx";

const API_URL = "http://localhost:5000/api/ai-chat";

const welcomeMessage = {
  id: 1,
  role: "assistant",
  content:
    "Hello! Welcome to ApexHealth AI. Describe your symptoms and I will help you understand general health information.",
};

const quickSymptoms = [
  "🤒 Fever",
  "🤕 Headache",
  "😷 Cough and cold",
  "🤢 Stomach pain",
  "😮‍💨 Tiredness",
  "🤧 Sore throat",
];

const SECTION_STYLES = {
  "🩺": "border-indigo-200 bg-indigo-50 text-indigo-900",
  "🏠": "border-green-200 bg-green-50 text-green-900",
  "💊": "border-amber-200 bg-amber-50 text-amber-900",
  "👨": "border-rose-200 bg-rose-50 text-rose-900",
  "👩": "border-rose-200 bg-rose-50 text-rose-900",
};

function AssistantText({ content }) {
  const sections = [];
  const extra = [];
  let footer = "";
  let current = null;

  for (const raw of content.split("\n")) {
    const line = raw.trim();
    if (!line) continue;

    if (line.toLowerCase().startsWith("general information only")) {
      footer = line;
      continue;
    }

    const key = Object.keys(SECTION_STYLES).find((k) => line.startsWith(k));
    if (key) {
      current = { key, title: line, body: [] };
      sections.push(current);
    } else if (current) {
      current.body.push(line);
    } else {
      extra.push(line);
    }
  }

  // Greeting ya normal text ho to waise hi dikhao
  if (sections.length === 0) return <>{content}</>;

  return (
    <div className="space-y-2.5">
      {extra.map((line, i) => (
        <p key={i}>{line}</p>
      ))}

      {sections.map((s, i) => (
        <div
          key={i}
          className={`rounded-xl border p-3 ${SECTION_STYLES[s.key]}`}
        >
          <p className="text-sm font-bold">{s.title}</p>
          {s.body.map((line, j) => (
            <p key={j} className="mt-1 text-sm font-normal text-slate-700">
              {line}
            </p>
          ))}
        </div>
      ))}

      {footer && <p className="pt-1 text-xs text-slate-400">{footer}</p>}
    </div>
  );
}

function getToken() {
  return localStorage.getItem("token");
}

function forceLogin() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/login";
}

export default function SymptomChecker() {
  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // History
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [openId, setOpenId] = useState(null);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  async function loadHistory() {
    setHistoryLoading(true);
    try {
      const res = await fetch(`${API_URL}/history`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      if (res.status === 401) {
        forceLogin();
        return;
      }

      const data = await res.json();
      setHistory(data.history || []);
    } catch (error) {
      console.error("History load error:", error);
    } finally {
      setHistoryLoading(false);
    }
  }

  function toggleHistory() {
    const next = !showHistory;
    setShowHistory(next);
    setOpenId(null);
    if (next) loadHistory();
  }

  async function clearHistory() {
    if (!window.confirm("Delete all your saved symptom history?")) return;

    try {
      const res = await fetch(`${API_URL}/history`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      if (res.status === 401) {
        forceLogin();
        return;
      }

      setHistory([]);
    } catch (error) {
      console.error("History delete error:", error);
    }
  }

  async function sendMessage(e) {
    e.preventDefault();

    const text = input.trim();

    if (!text || loading) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          message: text,
          history: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        forceLogin();
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || data.message || "API request failed");
      }

      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: data.reply || "Sorry, no response received.",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("AI API Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "Unable to connect to AI. Please check your backend and internet connection. Error: " +
            error.message,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    if (loading) return;

    setMessages([welcomeMessage]);
    setInput("");
  }

  return (
    <div>
      <PageHeading
        eyebrow="AI Healthcare Assistant"
        title="AI Chat Symptom Checker"
        description="Describe your symptoms naturally using the chat interface."
      />

      <Panel className="overflow-hidden p-0">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white p-5">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <BrainCircuit size={24} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">
                ApexHealth AI Assistant
              </h2>

              <p className="text-xs text-green-600">
                AI Health Assistant
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleHistory}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium ${
                showHistory
                  ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
              title="View my past searches"
            >
              <HistoryIcon size={16} />
              {showHistory ? "Back to chat" : "History"}
            </button>

            {!showHistory && (
              <button
                onClick={clearChat}
                disabled={loading}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                title="Clear chat"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        </div>

        {showHistory ? (
          /* ---------- HISTORY VIEW ---------- */
          <div className="h-[450px] space-y-3 overflow-y-auto whitespace-pre-wrap bg-slate-50 p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">
                Your Past Symptom Searches
              </h3>

              {history.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="text-xs font-medium text-red-600 hover:underline"
                >
                  Delete all
                </button>
              )}
            </div>

            {historyLoading && (
              <p className="text-sm text-slate-500">Loading...</p>
            )}

            {!historyLoading && history.length === 0 && (
              <p className="text-sm text-slate-500">
                No saved searches yet. Ask something in the chat and it will
                appear here.
              </p>
            )}

            {history.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenId(openId === item.id ? null : item.id)
                  }
                  className="flex w-full items-start justify-between gap-3 p-3 text-left"
                >
                  <span className="text-sm font-medium text-slate-800">
                    {item.user_message}
                  </span>
                  <span className="shrink-0 text-xs text-slate-400">
                    {new Date(item.created_at).toLocaleString()}
                  </span>
                </button>

                {openId === item.id && (
                  <div className="border-t border-slate-100 p-3 text-sm text-slate-700">
                    <AssistantText content={item.ai_reply} />
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* ---------- CHAT VIEW ---------- */}
            <div className="h-[450px] space-y-5 overflow-y-auto bg-slate-50 p-5">

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                      <BrainCircuit size={18} />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                      message.role === "user"
                        ? "rounded-tr-sm bg-indigo-600 text-white"
                        : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {message.role === "assistant" ? (
                      <AssistantText content={message.content} />
                    ) : (
                      message.content
                    )}
                  </div>

                  {message.role === "user" && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                      <User size={18} />
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                    <BrainCircuit size={18} />
                  </div>

                  <div className="rounded-xl border bg-white px-4 py-3 text-sm text-slate-500">
                    ApexHealth AI is thinking...
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* API Status */}
            <div className="border-t border-green-100 bg-green-50 px-5 py-3">
              <p className="flex items-center gap-2 text-xs text-green-800">
                <BrainCircuit size={15} />
                AI-powered health information assistant.
              </p>
            </div>

            {/* Quick symptom buttons */}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-white px-4 pt-4">
                {quickSymptoms.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      setInput(`I have ${item.slice(3).toLowerCase()}`)
                    }
                    className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={sendMessage}
              className="border-t border-slate-200 bg-white p-4"
            >
              <div className="flex items-end gap-3">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Describe your symptoms here..."
                  rows={2}
                  maxLength={2000}
                  disabled={loading}
                  className="max-h-36 min-h-14 flex-1 resize-y rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-indigo-400 disabled:bg-slate-100"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                  title="Send message"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </>
        )}

        {/* Disclaimer */}
        <div className="border-t border-slate-100 bg-white px-5 py-3">
          <p className="text-center text-xs text-slate-400">
            ApexHealth AI provides educational information only.
            It does not replace professional medical advice,
            diagnosis, or treatment.
          </p>
        </div>

      </Panel>
    </div>
  );
}