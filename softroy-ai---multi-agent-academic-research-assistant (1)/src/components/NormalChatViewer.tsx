import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, UploadedDocInfo } from "../types";
import { Bot, User, Copy, Check, Trash2, Sparkles, Send, FileText, RefreshCw, MessageSquare } from "lucide-react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface NormalChatViewerProps {
  messages: ChatMessage[];
  isChatLoading: boolean;
  onClearChat: () => void;
  onSendFollowUp: (text: string) => void;
}

export const NormalChatViewer: React.FC<NormalChatViewerProps> = ({
  messages,
  isChatLoading,
  onClearChat,
  onSendFollowUp,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inputVal, setInputVal] = useState<string>("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isChatLoading]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isChatLoading) return;
    onSendFollowUp(inputVal.trim());
    setInputVal("");
  };

  const quickPrompts = [
    "Explain quantum entanglement simply",
    "Write a Python script to parse JSON data",
    "Compare supervised vs unsupervised learning",
    "Draft a concise summary of machine learning trends",
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col h-[650px]">
      {/* Chat Header */}
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-sm">SoftRoy AI — Normal Chat</h3>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Direct Conversational Mode
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Instant conversational replies • No multi-agent research pipeline overhead
            </p>
          </div>
        </div>

        <button
          onClick={onClearChat}
          className="px-3 py-1.5 text-xs text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 rounded-lg transition-colors flex items-center gap-1.5 font-medium"
          title="Clear chat history"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-slate-50/40">
        {messages.map((msg) => {
          const isUser = msg.sender === "user";
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-4xl ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold shadow-2xs ${
                  isUser
                    ? "bg-slate-900 text-white"
                    : "bg-indigo-600 text-white"
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Content */}
              <div
                className={`flex flex-col space-y-1.5 max-w-[85%] sm:max-w-[80%] ${
                  isUser ? "items-end" : "items-start"
                }`}
              >
                <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium px-1">
                  <span>{isUser ? "You" : "SoftRoy AI"}</span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>

                {/* Attached Files Preview */}
                {msg.filesAttached && msg.filesAttached.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-1">
                    {msg.filesAttached.map((file) => (
                      <span
                        key={file.id}
                        className="inline-flex items-center gap-1 bg-indigo-50 border border-indigo-200 text-indigo-700 text-[11px] px-2 py-0.5 rounded-md font-medium"
                      >
                        <FileText className="w-3 h-3" />
                        {file.name}
                      </span>
                    ))}
                  </div>
                )}

                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-2xs ${
                    isUser
                      ? "bg-indigo-600 text-white rounded-tr-none font-medium"
                      : "bg-white text-slate-800 border border-slate-200 rounded-tl-none"
                  }`}
                >
                  {isUser ? (
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  ) : (
                    <div className="prose prose-xs sm:prose-sm max-w-none prose-slate prose-p:my-1.5 prose-headings:my-2 prose-ul:my-1 prose-code:text-indigo-600 prose-code:bg-slate-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded">
                      <Markdown remarkPlugins={[remarkGfm]}>{msg.text}</Markdown>
                    </div>
                  )}

                  {!isUser && (
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-medium text-slate-400">SoftRoy Assistant</span>
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:text-indigo-600 flex items-center gap-1 transition-colors font-medium"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-600">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing Loading State */}
        {isChatLoading && (
          <div className="flex gap-3 max-w-4xl mr-auto">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 text-xs shadow-2xs">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-2xs flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
              <span>SoftRoy AI is thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Bar */}
      <div className="px-4 py-2 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto">
        <span className="text-[11px] text-slate-400 font-medium shrink-0">Quick Prompt:</span>
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => onSendFollowUp(prompt)}
            disabled={isChatLoading}
            className="text-[11px] text-slate-600 hover:text-indigo-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full whitespace-nowrap transition-colors font-medium shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Embedded Input Bar */}
      <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Ask a question in Normal Chat mode..."
          disabled={isChatLoading}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:bg-white transition-all"
        />
        <button
          type="submit"
          disabled={!inputVal.trim() || isChatLoading}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 disabled:text-slate-400 text-white font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 shrink-0"
        >
          {isChatLoading ? (
            <Sparkles className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};
