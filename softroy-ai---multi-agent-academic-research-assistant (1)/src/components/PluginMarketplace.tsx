import React, { useState } from "react";
import { ResearchPlugin, McpTool } from "../types";
import { McpToolsManager } from "./McpToolsManager";
import {
  Store,
  CheckCircle,
  Plus,
  Power,
  Layers,
  Sparkles,
  BookOpen,
  Code,
  Globe,
  Database,
  Cpu,
  ShieldCheck,
  Zap,
  Info,
  Search,
  Check,
  Workflow
} from "lucide-react";

export interface PluginMarketplaceProps {
  plugins?: ResearchPlugin[];
  onTogglePlugin?: (id: string) => void;
  mcpTools?: McpTool[];
  onToggleMcpTool?: (id: string) => void;
  onAddMcpTool?: (tool: McpTool) => void;
  onDeleteMcpTool?: (id: string) => void;
  initialSubTab?: "plugins" | "mcp";
}

export const PluginMarketplace: React.FC<PluginMarketplaceProps> = ({
  plugins = [],
  onTogglePlugin,
  mcpTools,
  onToggleMcpTool,
  onAddMcpTool,
  onDeleteMcpTool,
  initialSubTab = "plugins",
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"plugins" | "mcp">(initialSubTab);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", "Academic DB", "Symbolic Math", "Local Model", "Code Indexer", "Citations"];

  const filteredPlugins = plugins.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.agentLayer.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const connectedCount = plugins.filter((p) => p.isConnected).length;

  const renderIcon = (type: string) => {
    switch (type) {
      case "globe":
        return <Globe className="w-5 h-5 text-indigo-600" />;
      case "database":
        return <Database className="w-5 h-5 text-emerald-600" />;
      case "cpu":
        return <Cpu className="w-5 h-5 text-purple-600" />;
      case "code":
        return <Code className="w-5 h-5 text-blue-600" />;
      case "zap":
        return <Zap className="w-5 h-5 text-amber-600" />;
      default:
        return <BookOpen className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Marketplace & MCP Switcher Tabs */}
      <div className="flex items-center gap-2 bg-slate-200/80 p-1.5 rounded-2xl w-fit border border-slate-300/80 shadow-2xs">
        <button
          onClick={() => setActiveSubTab("plugins")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === "plugins"
              ? "bg-white text-indigo-900 shadow-xs border border-slate-200/80"
              : "text-slate-700 hover:text-slate-900"
          }`}
        >
          <Store className="w-4 h-4 text-indigo-600" />
          <span>Research APIs & Plugins</span>
          <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.2 rounded-full font-extrabold border border-indigo-200">
            {connectedCount}/{plugins.length}
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab("mcp")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === "mcp"
              ? "bg-white text-indigo-900 shadow-xs border border-slate-200/80"
              : "text-slate-700 hover:text-slate-900"
          }`}
        >
          <Workflow className="w-4 h-4 text-emerald-600" />
          <span>MCP Tools (Model Context Protocol)</span>
          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.2 rounded-full font-extrabold border border-emerald-200">
            Mermaid MCP Connected
          </span>
        </button>
      </div>

      {activeSubTab === "mcp" ? (
        <McpToolsManager
          mcpTools={mcpTools}
          onToggleTool={onToggleMcpTool}
          onAddTool={onAddMcpTool}
          onDeleteTool={onDeleteMcpTool}
        />
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden space-y-6 p-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-slate-900 text-base">Research Plugin & API Marketplace</h2>
                  <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full border border-indigo-200 font-semibold">
                    {connectedCount} / {plugins.length} Connected
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Connect SoftRoy AI multi-agent research pipeline to academic databases, symbolic engines, and local model servers
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-emerald-800 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Multi-Agent Auto Integration Active</span>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search research plugins, databases, or multi-agent layers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-slate-200 text-xs text-slate-900 pl-9 pr-3 py-2 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors capitalize ${
                    selectedCategory === cat
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of Plugins */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPlugins.map((plugin) => (
              <div
                key={plugin.id}
                className={`p-5 rounded-2xl border transition-all flex flex-col justify-between shadow-2xs ${
                  plugin.isConnected
                    ? "bg-indigo-50/30 border-indigo-200 hover:border-indigo-300"
                    : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs"
                }`}
              >
                <div>
                  {/* Plugin Header */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
                        {renderIcon(plugin.iconType)}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{plugin.name}</h3>
                        <span className="text-[11px] font-mono text-slate-400">{plugin.provider}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onTogglePlugin && onTogglePlugin(plugin.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                        plugin.isConnected
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200"
                          : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs"
                      }`}
                    >
                      {plugin.isConnected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Connected</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Connect</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {plugin.description}
                  </p>
                </div>

                {/* Plugin Footer / Multi-Agent Layer Badge */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 flex items-center gap-1">
                    <Layers className="w-3 h-3 text-indigo-600" />
                    {plugin.agentLayer}
                  </span>

                  {plugin.badge && (
                    <span className="font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {plugin.badge}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredPlugins.length === 0 && (
            <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <Info className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="text-sm font-semibold text-slate-600">No research plugins match your criteria.</p>
              <p className="text-xs text-slate-400 mt-1">Try searching for a different keyword or category.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
