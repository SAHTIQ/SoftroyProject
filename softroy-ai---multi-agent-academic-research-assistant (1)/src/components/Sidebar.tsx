import React from "react";
import { ChatSession } from "../types";
import {
  MessageSquare,
  Plus,
  Trash2,
  X,
  BookOpen,
  Sparkles,
  Store,
  ChevronRight,
  Clock,
  Bot,
  KeyRound,
  Workflow
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  chatSessions: ChatSession[];
  activeSessionId: string;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  activeViewTab: "report" | "chat" | "plugins" | "api_keys";
  onSelectViewTab: (tab: "report" | "chat" | "plugins" | "api_keys") => void;
  connectedPluginsCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  chatSessions = [],
  activeSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  activeViewTab,
  onSelectViewTab,
  connectedPluginsCount = 5,
}) => {
  if (!isOpen) return null;

  return (
    <aside className="fixed inset-y-0 left-0 w-80 bg-white border-r border-slate-200 z-50 flex flex-col shadow-xl">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-slate-900 text-sm">SoftRoy AI</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 overflow-y-auto space-y-6">
        {/* New Chat Primary Action */}
        <div>
          <button
            onClick={() => {
              onNewChat();
              onClose();
            }}
            className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-2xs transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>+ New Chat</span>
          </button>
        </div>

        {/* Navigation & Modes */}
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
            Modes & Tools
          </span>
          <div className="space-y-1">
            {/* Chat Mode */}
            <button
              onClick={() => {
                onSelectViewTab("chat");
                onClose();
              }}
              className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                activeViewTab === "chat"
                  ? "bg-indigo-50 border-indigo-200 text-indigo-900 font-semibold"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-medium"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-indigo-600" />
                <span className="text-xs">Chat (Normal LLM)</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                Direct
              </span>
            </button>

            {/* Deep Research */}
            <button
              onClick={() => {
                onSelectViewTab("report");
                onClose();
              }}
              className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                activeViewTab === "report"
                  ? "bg-indigo-50 border-indigo-200 text-indigo-900 font-semibold"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-medium"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span className="text-xs">Deep Research Workspace</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200">
                Multi-Agent
              </span>
            </button>

            {/* Plugin Marketplace */}
            <button
              onClick={() => {
                onSelectViewTab("plugins");
                onClose();
              }}
              className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                activeViewTab === "plugins"
                  ? "bg-indigo-50 border-indigo-200 text-indigo-900 font-semibold"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-medium"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Store className="w-4 h-4 text-indigo-600" />
                <span className="text-xs">Plugin Marketplace</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-purple-50 text-purple-700 border border-purple-200">
                {connectedPluginsCount}
              </span>
            </button>

            {/* API Key Token Connector */}
            <button
              onClick={() => {
                onSelectViewTab("api_keys");
                onClose();
              }}
              className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                activeViewTab === "api_keys"
                  ? "bg-indigo-50 border-indigo-200 text-indigo-900 font-semibold"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-medium"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <KeyRound className="w-4 h-4 text-indigo-600" />
                <span className="text-xs">API Key Token Connector</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-50 text-amber-700 border border-amber-200">
                11 Agents
              </span>
            </button>
          </div>
        </div>

        {/* Chat History Section (One by One) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Chat History ({chatSessions.length})
            </span>
          </div>

          <div className="space-y-1.5">
            {chatSessions.map((session) => {
              const isActive = session.id === activeSessionId && activeViewTab === "chat";
              return (
                <div
                  key={session.id}
                  onClick={() => {
                    onSelectSession(session.id);
                    onSelectViewTab("chat");
                    onClose();
                  }}
                  className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all group ${
                    isActive
                      ? "bg-indigo-50/80 border-indigo-200 text-indigo-900 shadow-2xs font-semibold"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-1">
                    <MessageSquare
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-indigo-600"
                      }`}
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-semibold truncate leading-tight">
                        {session.title}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        <span>{session.createdAt}</span>
                        <span>•</span>
                        <span>{session.messages.length} msgs</span>
                      </p>
                    </div>
                  </div>

                  {chatSessions.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSession(session.id);
                      }}
                      className="text-slate-400 hover:text-rose-600 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Delete chat thread"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Bot className="w-4 h-4 text-indigo-600" />
          <span className="font-medium">SoftRoy AI</span>
        </div>
      </div>
    </aside>
  );
};
