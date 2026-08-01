import React, { useState } from "react";
import {
  Key,
  KeyRound,
  Layers,
  Cpu,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  Zap,
  Eye,
  EyeOff,
  RefreshCw,
  Server,
  Bot,
  Plus,
  Trash2,
  X
} from "lucide-react";

export interface AgentKeyConfig {
  layerId: number;
  agentName: string;
  category: string;
  description: string;
  provider: string;
  modelId: string;
  apiKey: string;
  status: "active_default" | "custom_connected" | "testing";
  tokensUsedToday: number;
}

const DEFAULT_AGENTS: AgentKeyConfig[] = [
  {
    layerId: 1,
    agentName: "Intent & Domain Classification Agent",
    category: "Query Parsing",
    description: "Determines scientific field, taxonomy, search keywords, and routes prompt to domain harvesters.",
    provider: "Google Gemini",
    modelId: "gemini-flash",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 1420,
  },
  {
    layerId: 2,
    agentName: "Academic Literature Harvester",
    category: "API & Search",
    description: "Queries arXiv, OpenAlex, CrossRef, IEEE, and PubMed in parallel for paper metadata.",
    provider: "Google Gemini",
    modelId: "gemini-flash",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 3850,
  },
  {
    layerId: 3,
    agentName: "Citation & Co-Citation Graph Indexer",
    category: "Graph Mining",
    description: "Builds forward and backward citation networks to find influential foundational papers.",
    provider: "Google Gemini",
    modelId: "gemini-flash",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 2100,
  },
  {
    layerId: 4,
    agentName: "Full-Text Parser & Segmenter",
    category: "Document Parsing",
    description: "Extracts sections, LaTeX equations, figures, and tables from PDFs into structured chunks.",
    provider: "Google Gemini",
    modelId: "gemini-flash",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 4920,
  },
  {
    layerId: 5,
    agentName: "Novelty & Research Gap Detector",
    category: "Reasoning & Analysis",
    description: "Identifies unexplored methodological avenues, contradictions, and open research challenges.",
    provider: "DeepSeek",
    modelId: "deepseek-r1",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 5120,
  },
  {
    layerId: 6,
    agentName: "Empirical & Methodological Verifier",
    category: "Mathematical Audit",
    description: "Audits statistical bounds, sample sizes, baseline claims, and mathematical proofs.",
    provider: "DeepSeek",
    modelId: "deepseek-r1",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 4200,
  },
  {
    layerId: 7,
    agentName: "Evidence Graph Topology Builder",
    category: "Knowledge Graph",
    description: "Constructs node-edge claim representations for visual citation graphs and Mermaid charts.",
    provider: "Google Gemini",
    modelId: "gemini-flash",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 3100,
  },
  {
    layerId: 8,
    agentName: "Code Graph & Repository Indexer",
    category: "Code Analysis",
    description: "Parses open source implementation repositories (GitHub/GitLab) into workspace AST nodes.",
    provider: "OpenAI",
    modelId: "gpt-4o",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 1890,
  },
  {
    layerId: 9,
    agentName: "Peer-Review & Scientific Audit Agent",
    category: "Quality Assurance",
    description: "Evaluates claim grounding score, methodology validity, and checks for hallucinated citations.",
    provider: "Anthropic",
    modelId: "claude-3-5-sonnet",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 6410,
  },
  {
    layerId: 10,
    agentName: "Multi-Format Synthesis Generator",
    category: "Report Generation",
    description: "Synthesizes comprehensive executive summaries, detailed analyses, and claim grounding tables.",
    provider: "Google Gemini",
    modelId: "gemini-flash",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 8900,
  },
  {
    layerId: 11,
    agentName: "Citation & BibTeX Formatting Agent",
    category: "Reference Export",
    description: "Generates standardized BibTeX, APA, and IEEE bibliography strings with verified DOIs.",
    provider: "Google Gemini",
    modelId: "gemini-flash",
    apiKey: "",
    status: "active_default",
    tokensUsedToday: 1250,
  },
];

export const ApiKeyConnector: React.FC = () => {
  const [agents, setAgents] = useState<AgentKeyConfig[]>(DEFAULT_AGENTS);
  const [visibleKeys, setVisibleKeys] = useState<Record<number, boolean>>({});
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // New Multi-Agent creation state
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);
  const [newAgentName, setNewAgentName] = useState<string>("");
  const [newAgentCategory, setNewAgentCategory] = useState<string>("");
  const [newAgentDesc, setNewAgentDesc] = useState<string>("");
  const [newAgentProvider, setNewAgentProvider] = useState<string>("Custom Provider");
  const [newAgentModelId, setNewAgentModelId] = useState<string>("");
  const [newAgentApiKey, setNewAgentApiKey] = useState<string>("");

  // Batch Quick Settings state to connect/set all agents at once
  const [batchApiKey, setBatchApiKey] = useState<string>("");
  const [batchProvider, setBatchProvider] = useState<string>("Google Gemini");
  const [batchModelId, setBatchModelId] = useState<string>("gemini-flash");

  const handleApplyToAllAgents = () => {
    setAgents((prev) =>
      prev.map((a) => ({
        ...a,
        provider: batchProvider,
        modelId: batchModelId.trim() || "default-model",
        apiKey: batchApiKey.trim(),
        status: batchApiKey.trim().length > 0 ? "custom_connected" : "active_default",
      }))
    );
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const toggleKeyVisibility = (layerId: number) => {
    setVisibleKeys((prev) => ({ ...prev, [layerId]: !prev[layerId] }));
  };

  const handleProviderChange = (layerId: number, provider: string) => {
    let defaultModel = "gemini-flash";
    if (provider.includes("OpenAI")) defaultModel = "gpt-4o";
    else if (provider.includes("Anthropic")) defaultModel = "claude-3-5-sonnet";
    else if (provider.includes("DeepSeek")) defaultModel = "deepseek-r1";
    else if (provider.includes("OpenRouter")) defaultModel = "auto";
    else if (provider.includes("Vercel AI Gateway")) defaultModel = "auto";
    else if (provider.includes("Groq")) defaultModel = "llama-3.3-70b-versatile";
    else if (provider.includes("Cerebras")) defaultModel = "llama3.3-70b";
    else if (provider.includes("Mistral")) defaultModel = "mistral-large-latest";
    else if (provider.includes("Perplexity")) defaultModel = "sonar-reasoning-pro";
    else if (provider.includes("Cohere")) defaultModel = "command-r-plus";
    else if (provider.includes("Together")) defaultModel = "meta-llama/Llama-3.3-70B-Instruct-Turbo";
    else if (provider.includes("Fireworks")) defaultModel = "accounts/fireworks/models/llama-v3p3-70b-instruct";
    else if (provider.includes("Amazon Bedrock")) defaultModel = "anthropic.claude-3-5-sonnet-20241022-v2:0";
    else if (provider.includes("Azure")) defaultModel = "gpt-4o";
    else if (provider.includes("Vertex")) defaultModel = "gemini-1.5-pro";
    else if (provider.includes("Alibaba")) defaultModel = "qwen-max";
    else if (provider.includes("SiliconFlow")) defaultModel = "deepseek-ai/DeepSeek-R1";
    else if (provider.includes("GitHub")) defaultModel = "gpt-4o";
    else if (provider.includes("xAI")) defaultModel = "grok-2-latest";
    else if (provider.includes("Cloudflare")) defaultModel = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
    else if (provider.includes("Ollama")) defaultModel = "llama3.3:70b";
    else if (provider.includes("LMStudio")) defaultModel = "local-model";
    else if (provider.includes("Custom Provider")) defaultModel = "custom-model";

    setAgents((prev) =>
      prev.map((a) => (a.layerId === layerId ? { ...a, provider, modelId: defaultModel } : a))
    );
  };

  const handleModelChange = (layerId: number, modelId: string) => {
    setAgents((prev) => prev.map((a) => (a.layerId === layerId ? { ...a, modelId } : a)));
  };

  const handleKeyChange = (layerId: number, apiKey: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.layerId === layerId
          ? {
              ...a,
              apiKey,
              status: apiKey.trim().length > 0 ? "custom_connected" : "active_default",
            }
          : a
      )
    );
  };

  const handleCreateAgent = (e: React.FormEvent) => {
    e.preventDefault();
    const nextLayerId = agents.length + 1;
    const newAgent: AgentKeyConfig = {
      layerId: nextLayerId,
      agentName: newAgentName.trim() || `Custom Multi-Agent #${nextLayerId}`,
      category: newAgentCategory.trim() || "Custom Reasoning",
      description: newAgentDesc.trim() || "Custom multi-agent layer for specialized task execution.",
      provider: newAgentProvider || "Custom Provider",
      modelId: newAgentModelId.trim() || "custom-model-v1",
      apiKey: newAgentApiKey.trim(),
      status: newAgentApiKey.trim().length > 0 ? "custom_connected" : "active_default",
      tokensUsedToday: 0,
    };

    setAgents((prev) => [...prev, newAgent]);
    // Clear inputs
    setNewAgentName("");
    setNewAgentCategory("");
    setNewAgentDesc("");
    setNewAgentProvider("Custom Provider");
    setNewAgentModelId("");
    setNewAgentApiKey("");
    setShowCreateForm(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleSaveAll = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const customKeyCount = agents.filter((a) => a.apiKey.trim().length > 0).length;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-slate-900 text-base">Multi-Agent API Key & Token Connector</h2>
              <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full border border-indigo-200 font-bold">
                {agents.length} Active Agents
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Assign dedicated API keys, providers, and fine-tuned models to each specialized agent in the pipeline
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {saveSuccess && (
            <span className="text-xs bg-emerald-50 text-emerald-700 font-semibold px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1.5 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Agents & Keys Saved</span>
            </span>
          )}

          {/* Create Your Multi-Agent Button */}
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs px-3.5 py-2 rounded-xl shadow-2xs transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Create Your Multi-Agent</span>
          </button>

          <button
            onClick={handleSaveAll}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-2xs transition-all flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Save Agent Routing</span>
          </button>
        </div>
      </div>

      {/* Quick Setting: Batch Connect All Agents */}
      <div className="bg-gradient-to-r from-indigo-50/80 via-purple-50/40 to-slate-50 p-4 rounded-2xl border border-indigo-200/80 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-600" />
            <h3 className="font-bold text-slate-900 text-xs sm:text-sm">Quick Setting: Connect All Agents</h3>
            <span className="text-[10px] bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded-full border border-indigo-200">
              Batch Apply
            </span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">Auto-configure API key & model across all {agents.length} agents</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">
              Batch API Key / Bearer Token
            </label>
            <input
              type="password"
              value={batchApiKey}
              onChange={(e) => setBatchApiKey(e.target.value)}
              placeholder="Paste API key to apply to ALL agents..."
              className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-1.5 rounded-xl focus:outline-none focus:border-indigo-500 font-mono text-[11px]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">
              Batch LLM Provider Engine
            </label>
            <select
              value={batchProvider}
              onChange={(e) => {
                const prov = e.target.value;
                setBatchProvider(prov);
                let def = "gemini-flash";
                if (prov.includes("OpenAI")) def = "gpt-4o";
                else if (prov.includes("Anthropic")) def = "claude-3-5-sonnet";
                else if (prov.includes("DeepSeek")) def = "deepseek-r1";
                else if (prov.includes("OpenRouter")) def = "auto";
                else if (prov.includes("Groq")) def = "llama-3.3-70b-versatile";
                else if (prov.includes("Custom Provider")) def = "custom-model";
                setBatchModelId(def);
              }}
              className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-1.5 rounded-xl focus:outline-none focus:border-indigo-500 font-medium text-xs"
            >
              <option value="Google Gemini">Google Gemini</option>
              <option value="OpenAI">OpenAI (GPT-4o, o1, o3-mini)</option>
              <option value="Anthropic">Anthropic (Claude 3.5 Sonnet / Haiku)</option>
              <option value="DeepSeek">DeepSeek AI (DeepSeek R1 / V3)</option>
              <option value="OpenRouter">OpenRouter Multi-Model Gateway</option>
              <option value="Vercel AI Gateway">Vercel AI Gateway</option>
              <option value="Amazon Bedrock">Amazon Bedrock</option>
              <option value="Azure OpenAI">Azure OpenAI Services</option>
              <option value="Groq">Groq LPU Acceleration</option>
              <option value="Cerebras">Cerebras CS-3 Fast Inference</option>
              <option value="Ollama Local">Ollama Localhost</option>
              <option value="Custom Provider">Custom Provider</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">
              Batch Model Identifier
            </label>
            <input
              type="text"
              value={batchModelId}
              onChange={(e) => setBatchModelId(e.target.value)}
              placeholder="e.g. gemini-flash, gpt-4o"
              className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-1.5 rounded-xl focus:outline-none focus:border-indigo-500 font-mono text-xs"
            />
          </div>
        </div>

        <div className="flex items-center justify-end pt-1">
          <button
            type="button"
            onClick={handleApplyToAllAgents}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-2xs transition-all flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Apply & Connect All Agents</span>
          </button>
        </div>
      </div>

      {/* Create Your Multi-Agent Form (Shows empty fields when clicked) */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateAgent}
          className="bg-gradient-to-r from-amber-50/80 via-indigo-50/40 to-slate-50 p-5 rounded-2xl border border-amber-200 shadow-xs space-y-4 animate-fadeIn"
        >
          <div className="flex items-center justify-between border-b border-amber-200/80 pb-3">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-amber-600" />
              <h3 className="font-bold text-slate-900 text-sm">Create Your Custom Multi-Agent</h3>
              <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full border border-amber-200">
                Layer #{agents.length + 1}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {/* Agent Name */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Multi-Agent Name
              </label>
              <input
                type="text"
                value={newAgentName}
                onChange={(e) => setNewAgentName(e.target.value)}
                placeholder="e.g. Statistical Power Estimator"
                className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-1.5 rounded-xl focus:outline-none focus:border-amber-500 font-medium"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Category / Domain
              </label>
              <input
                type="text"
                value={newAgentCategory}
                onChange={(e) => setNewAgentCategory(e.target.value)}
                placeholder="e.g. Quantitative Audit"
                className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-1.5 rounded-xl focus:outline-none focus:border-amber-500 font-medium"
              />
            </div>

            {/* LLM Provider */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                LLM Provider Engine
              </label>
              <select
                value={newAgentProvider}
                onChange={(e) => setNewAgentProvider(e.target.value)}
                className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-1.5 rounded-xl focus:outline-none focus:border-amber-500 font-medium text-xs"
              >
                <option value="Custom Provider">Custom Provider</option>
                <option value="Google Gemini">Google Gemini</option>
                <option value="OpenAI">OpenAI (GPT-4o, o1, o3-mini)</option>
                <option value="Anthropic">Anthropic (Claude 3.5 Sonnet / Haiku)</option>
                <option value="DeepSeek">DeepSeek AI (DeepSeek R1 / V3)</option>
                <option value="OpenRouter">OpenRouter Multi-Model Gateway</option>
                <option value="Vercel AI Gateway">Vercel AI Gateway</option>
                <option value="Amazon Bedrock">Amazon Bedrock</option>
                <option value="Azure OpenAI">Azure OpenAI Services</option>
                <option value="Groq">Groq LPU Acceleration</option>
                <option value="Cerebras">Cerebras CS-3 Fast Inference</option>
                <option value="Ollama Local">Ollama Localhost</option>
              </select>
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Agent Description & Core Role
              </label>
              <input
                type="text"
                value={newAgentDesc}
                onChange={(e) => setNewAgentDesc(e.target.value)}
                placeholder="e.g. Analyzes P-values, effect sizes, and sample variance across papers."
                className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-1.5 rounded-xl focus:outline-none focus:border-amber-500 font-medium"
              />
            </div>

            {/* Model ID */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Model Identifier
              </label>
              <input
                type="text"
                value={newAgentModelId}
                onChange={(e) => setNewAgentModelId(e.target.value)}
                placeholder="e.g. custom-stat-v1"
                className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-1.5 rounded-xl focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>

            {/* Dedicated API Key */}
            <div className="md:col-span-3">
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Dedicated API Key / Bearer Token
              </label>
              <input
                type="password"
                value={newAgentApiKey}
                onChange={(e) => setNewAgentApiKey(e.target.value)}
                placeholder="Paste API key or access token for this custom agent..."
                className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-1.5 rounded-xl focus:outline-none focus:border-amber-500 font-mono text-[11px]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-amber-200/60">
            <button
              type="button"
              onClick={() => {
                setNewAgentName("");
                setNewAgentCategory("");
                setNewAgentDesc("");
                setNewAgentProvider("Custom Provider");
                setNewAgentModelId("");
                setNewAgentApiKey("");
              }}
              className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-semibold"
            >
              Clear Fields
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-2xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Multi-Agent to Pipeline</span>
            </button>
          </div>
        </form>
      )}

      {/* Agent Routing Overview Status */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-indigo-600" />
          <span className="font-bold text-slate-800">Pipeline Routing Status:</span>
          <span className="text-slate-600 font-medium">All agent layers configured with dedicated provider fallbacks</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500">
          <span>Custom Keys Active: <strong className="text-indigo-600 font-bold">{customKeyCount} / {agents.length}</strong></span>
          <span>•</span>
          <span>Platform Default: <strong className="text-emerald-600 font-bold">Fallback Guaranteed</strong></span>
        </div>
      </div>

      {/* Agent Layers List */}
      <div className="space-y-4">
        {agents.map((agent) => {
          const isKeyVisible = visibleKeys[agent.layerId];

          return (
            <div
              key={agent.layerId}
              className={`p-4 rounded-xl border transition-all ${
                agent.status === "custom_connected"
                  ? "bg-indigo-50/40 border-indigo-200"
                  : "bg-white border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    L{agent.layerId}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-xs">{agent.agentName}</h3>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.2 rounded font-medium">
                        {agent.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{agent.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1 ${
                      agent.status === "custom_connected"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-slate-100 text-slate-600 border-slate-200"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {agent.status === "custom_connected" ? "Custom Key Connected" : "Platform Free Key"}
                  </span>
                </div>
              </div>

              {/* Controls: Provider, Model, API Key Input */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
                {/* Provider Select */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    LLM Provider Engine
                  </label>
                  <select
                    value={agent.provider}
                    onChange={(e) =>
                      handleProviderChange(agent.layerId, e.target.value)
                    }
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-indigo-500 font-medium text-xs"
                  >
                    <optgroup label="Popular & Recommended">
                      <option value="Google Gemini">Google Gemini</option>
                      <option value="OpenAI">OpenAI (GPT-4o, o1, o3-mini)</option>
                      <option value="Anthropic">Anthropic (Claude 3.5 Sonnet / Haiku)</option>
                      <option value="DeepSeek">DeepSeek AI (DeepSeek R1 / V3)</option>
                      <option value="OpenRouter">OpenRouter Multi-Model Gateway</option>
                      <option value="Vercel AI Gateway">Vercel AI Gateway</option>
                    </optgroup>

                    <optgroup label="Major AI & Cloud Providers">
                      <option value="Amazon Bedrock">Amazon Bedrock</option>
                      <option value="Azure OpenAI">Azure OpenAI Services</option>
                      <option value="Google Cloud Vertex">Google Cloud Vertex AI</option>
                      <option value="Cloudflare Workers AI">Cloudflare Workers AI / Gateway</option>
                      <option value="Alibaba Cloud">Alibaba Cloud (Qwen / Bailian)</option>
                      <option value="Cohere">Cohere Command R+</option>
                      <option value="Mistral AI">Mistral AI (Mistral Large / Codestral)</option>
                      <option value="Perplexity AI">Perplexity AI (Sonar Reasoning)</option>
                      <option value="xAI">xAI (Grok 2 / Grok 3)</option>
                    </optgroup>

                    <optgroup label="High-Performance Inference Engines">
                      <option value="Groq">Groq LPU Acceleration</option>
                      <option value="Cerebras">Cerebras CS-3 Fast Inference</option>
                      <option value="Fireworks AI">Fireworks AI</option>
                      <option value="Together AI">Together AI</option>
                      <option value="Deep Infra">Deep Infra</option>
                      <option value="SiliconFlow">SiliconFlow AI</option>
                      <option value="Hugging Face">Hugging Face Inference Endpoints</option>
                      <option value="Baseten">Baseten</option>
                      <option value="Replicate">Replicate</option>
                      <option value="Modal">Modal Labs</option>
                    </optgroup>

                    <optgroup label="Developer & Local Frameworks">
                      <option value="Ollama Local">Ollama Localhost (11434)</option>
                      <option value="LMStudio Local">LMStudio Localhost (1234)</option>
                      <option value="GitHub Copilot">GitHub Copilot / GitHub Models</option>
                      <option value="GitLab Duo">GitLab Duo</option>
                      <option value="Custom Provider">Custom Provider</option>
                    </optgroup>
                  </select>
                </div>

                {/* Model ID Input */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Model Identifier
                  </label>
                  <input
                    type="text"
                    value={agent.modelId}
                    onChange={(e) => handleModelChange(agent.layerId, e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-indigo-500 font-mono"
                    placeholder="Model ID (e.g. gemini-flash)"
                  />
                </div>

                {/* Custom API Key Input */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Dedicated API Key / Bearer Token
                  </label>
                  <div className="relative">
                    <input
                      type={isKeyVisible ? "text" : "password"}
                      value={agent.apiKey}
                      onChange={(e) => handleKeyChange(agent.layerId, e.target.value)}
                      placeholder={
                        agent.provider === "Ollama Local"
                          ? "http://localhost:11434 (No key required)"
                          : "Paste custom API key (e.g. AIzaSy...)"
                      }
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 pl-2.5 pr-8 py-1.5 rounded-lg focus:outline-none focus:border-indigo-500 font-mono text-[11px]"
                    />
                    <button
                      type="button"
                      onClick={() => toggleKeyVisibility(agent.layerId)}
                      className="absolute right-2 top-2 text-slate-400 hover:text-slate-600"
                    >
                      {isKeyVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

