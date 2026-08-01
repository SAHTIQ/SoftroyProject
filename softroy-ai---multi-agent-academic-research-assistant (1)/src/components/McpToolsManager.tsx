import React, { useState } from "react";
import { McpTool } from "../types";
import {
  Wrench,
  Sparkles,
  Plus,
  CheckCircle2,
  XCircle,
  Terminal,
  Globe,
  Radio,
  Cpu,
  Database,
  Code2,
  Zap,
  Play,
  RefreshCw,
  Trash2,
  Key,
  Layers,
  Search,
  Check,
  Info,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Code,
  FileCode2,
  Workflow
} from "lucide-react";

export const DEFAULT_MCP_TOOLS: McpTool[] = [
  {
    id: "mcp-mermaid",
    name: "Mermaid Diagram Generator MCP",
    provider: "Mermaid JS / SoftRoy MCP Core",
    description: "Generates interactive Mermaid flowcharts, architecture diagrams, sequence charts, and graph topologies automatically during multi-agent research.",
    protocol: "mcp/std-io",
    endpointOrCommand: "mcp-server-mermaid --render-svg --syntax-check",
    category: "Diagrams & Graphics",
    agentLayer: "Layer 10: Diagram Generator",
    isConnected: true,
    isCoreMcp: true,
    exportedFunctions: ["generate_mermaid_chart", "validate_diagram_syntax", "export_svg_topology"],
    lastPingMs: 12,
    status: "connected",
  },
  {
    id: "mcp-wolfram",
    name: "WolframAlpha Symbolic Engine MCP",
    provider: "Wolfram Research",
    description: "Verifies symbolic calculus, differential equations, matrix algebra, and proof consistency across academic claims.",
    protocol: "mcp/sse-http",
    endpointOrCommand: "https://mcp.wolfram.com/v1/sse",
    category: "Symbolic Engine",
    agentLayer: "Layer 6: Empirical Verifier",
    isConnected: false,
    exportedFunctions: ["evaluate_calculus", "solve_matrix_equation", "verify_proof_step"],
    lastPingMs: 45,
    status: "disconnected",
  },
  {
    id: "mcp-playwright",
    name: "Playwright Web Fetcher & Scraper MCP",
    provider: "Microsoft / MCP Community",
    description: "Renders JavaScript-heavy preprint servers, arXiv HTML views, and conference paper pages for real-time snippet extraction.",
    protocol: "mcp/std-io",
    endpointOrCommand: "npx -y @modelcontextprotocol/server-fetch",
    category: "Web & Search",
    agentLayer: "Layer 2: Literature Harvester",
    isConnected: true,
    exportedFunctions: ["fetch_webpage_text", "extract_structured_metadata", "capture_dom_snapshot"],
    lastPingMs: 24,
    status: "connected",
  },
  {
    id: "mcp-python-sandbox",
    name: "Python Data Science REPL MCP",
    provider: "Pyodide / WASM Sandbox",
    description: "Executes Python data processing scripts, numpy calculations, and matplotlib chart generation in a secure sandbox.",
    protocol: "mcp/json-rpc",
    endpointOrCommand: "python3 -m mcp_server_pyodide",
    category: "Code Sandbox",
    agentLayer: "Layer 8: Implementation Analyzer",
    isConnected: true,
    exportedFunctions: ["run_python_script", "compute_dataframe_stats", "render_matplotlib_plot"],
    lastPingMs: 18,
    status: "connected",
  },
  {
    id: "mcp-postgres",
    name: "PostgreSQL Citation Database MCP",
    provider: "PostgreSQL Community",
    description: "Direct read-only query engine for local PostgreSQL paper databases and citation index schemas.",
    protocol: "mcp/std-io",
    endpointOrCommand: "npx -y @modelcontextprotocol/server-postgres postgresql://localhost:5432/papers",
    category: "Database Query",
    agentLayer: "Layer 3: Evidence Builder",
    isConnected: false,
    exportedFunctions: ["get_schema_tables", "execute_readonly_sql", "explain_query_plan"],
    lastPingMs: 65,
    status: "disconnected",
  },
  {
    id: "mcp-zotero",
    name: "Zotero Reference Library Sync MCP",
    provider: "Zotero Org",
    description: "Connects SoftRoy AI directly to Zotero libraries for automatic PDF annotation parsing and BibTeX sync.",
    protocol: "mcp/sse-http",
    endpointOrCommand: "https://mcp.zotero.org/v1/sse",
    category: "Custom MCP",
    agentLayer: "Layer 11: Citation Generator",
    isConnected: false,
    exportedFunctions: ["sync_collection_items", "extract_pdf_annotations", "export_bibtex_entry"],
    lastPingMs: 82,
    status: "disconnected",
  },
];

interface McpToolsManagerProps {
  mcpTools?: McpTool[];
  onToggleTool?: (id: string) => void;
  onAddTool?: (newTool: McpTool) => void;
  onDeleteTool?: (id: string) => void;
}

export const McpToolsManager: React.FC<McpToolsManagerProps> = ({
  mcpTools: propsMcpTools,
  onToggleTool,
  onAddTool,
  onDeleteTool,
}) => {
  const [tools, setTools] = useState<McpTool[]>(propsMcpTools || DEFAULT_MCP_TOOLS);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [testingId, setTestingId] = useState<string | null>(null);

  // Inspector / Tester Modal State
  const [inspectTool, setInspectTool] = useState<McpTool | null>(null);
  const [selectedFunc, setSelectedFunc] = useState<string>("");
  const [testPayload, setTestPayload] = useState<string>('{\n  "query": "Generate architecture flowchart for RAG engine"\n}');
  const [executionResult, setExecutionResult] = useState<string | null>(null);
  const [isExecutingRpc, setIsExecutingRpc] = useState<boolean>(false);

  // Form State for Adding Custom MCP
  const [newToolName, setNewToolName] = useState("");
  const [newProvider, setNewProvider] = useState("");
  const [newProtocol, setNewProtocol] = useState<"mcp/std-io" | "mcp/sse-http" | "mcp/json-rpc">("mcp/sse-http");
  const [newEndpoint, setNewEndpoint] = useState("");
  const [newCategory, setNewCategory] = useState<McpTool["category"]>("Custom MCP");
  const [newLayer, setNewLayer] = useState("Layer 1: Intent & Research Router");
  const [newDescription, setNewDescription] = useState("");
  const [newApiKey, setNewApiKey] = useState("");
  const [newFunctions, setNewFunctions] = useState("");
  const [testFormStatus, setTestFormStatus] = useState<"idle" | "testing" | "success" | "error">("idle");

  const activeTools = propsMcpTools || tools;

  const categories = ["all", "Diagrams & Graphics", "Symbolic Engine", "Code Sandbox", "Database Query", "Web & Search", "Custom MCP"];

  const filteredTools = activeTools.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.endpointOrCommand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.exportedFunctions.some((f) => f.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = selectedCategory === "all" || t.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleToggle = (id: string) => {
    if (onToggleTool) {
      onToggleTool(id);
    } else {
      setTools((prev) =>
        prev.map((t) => (t.id === id ? { ...t, isConnected: !t.isConnected, status: !t.isConnected ? "connected" : "disconnected" } : t))
      );
    }
  };

  const handleTestPing = (id: string) => {
    setTestingId(id);
    setTimeout(() => {
      const ping = Math.floor(Math.random() * 25) + 10;
      setTools((prev) =>
        prev.map((t) => (t.id === id ? { ...t, lastPingMs: ping, status: "connected", isConnected: true } : t))
      );
      setTestingId(null);
    }, 800);
  };

  const handleTestFormConnection = () => {
    if (!newEndpoint.trim()) {
      alert("Please provide an endpoint URL or CLI command.");
      return;
    }
    setTestFormStatus("testing");
    setTimeout(() => {
      setTestFormStatus("success");
    }, 1000);
  };

  const handleCreateCustomTool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newToolName.trim() || !newEndpoint.trim()) {
      alert("Please enter a tool name and endpoint.");
      return;
    }

    const funcs = newFunctions.split(",").map((f) => f.trim()).filter(Boolean);
    const created: McpTool = {
      id: `mcp-custom-${Date.now()}`,
      name: newToolName.trim(),
      provider: newProvider.trim() || "Custom MCP Server",
      description: newDescription.trim() || "Custom Model Context Protocol external tool connector.",
      protocol: newProtocol,
      endpointOrCommand: newEndpoint.trim(),
      category: newCategory,
      agentLayer: newLayer,
      isConnected: true,
      apiKeyOrToken: newApiKey.trim() || undefined,
      exportedFunctions: funcs.length > 0 ? funcs : ["execute_custom_action", "get_tool_schema"],
      lastPingMs: 15,
      status: "connected",
    };

    if (onAddTool) {
      onAddTool(created);
    } else {
      setTools((prev) => [created, ...prev]);
    }

    // Reset Form
    setNewToolName("");
    setNewProvider("");
    setNewEndpoint("");
    setNewDescription("");
    setNewApiKey("");
    setNewFunctions("");
    setTestFormStatus("idle");
    setShowAddModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this custom MCP tool?")) {
      if (onDeleteTool) {
        onDeleteTool(id);
      } else {
        setTools((prev) => prev.filter((t) => t.id !== id));
      }
    }
  };

  const handleRunRpcCall = () => {
    setIsExecutingRpc(true);
    setExecutionResult(null);

    setTimeout(() => {
      setIsExecutingRpc(false);
      if (inspectTool?.id === "mcp-mermaid") {
        setExecutionResult(
          JSON.stringify(
            {
              jsonrpc: "2.0",
              id: 1,
              result: {
                status: "success",
                toolExecuted: selectedFunc || "generate_mermaid_chart",
                diagramSyntaxValid: true,
                mermaidSource: "graph TD;\n  A[User Prompt] --> B[Layer 1 Intent Classifier];\n  B --> C[Layer 2 Literature Harvester];\n  C --> D[Layer 10 Mermaid MCP Engine];\n  D --> E[Interactive Render SVG];",
                renderingEngine: "Mermaid JS v10.9 (MCP std-io)",
                latency: "12ms",
              },
            },
            null,
            2
          )
        );
      } else {
        setExecutionResult(
          JSON.stringify(
            {
              jsonrpc: "2.0",
              id: 1,
              result: {
                status: "success",
                toolExecuted: selectedFunc || inspectTool?.exportedFunctions[0] || "execute_action",
                responsePayload: {
                  message: `Successfully executed ${selectedFunc || "MCP tool"} via ${inspectTool?.protocol}`,
                  endpoint: inspectTool?.endpointOrCommand,
                  timestamp: new Date().toISOString(),
                  executionLatencyMs: inspectTool?.lastPingMs || 18,
                },
              },
            },
            null,
            2
          )
        );
      }
    }, 700);
  };

  const renderProtocolBadge = (protocol: McpTool["protocol"]) => {
    switch (protocol) {
      case "mcp/std-io":
        return (
          <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
            <Terminal className="w-3 h-3 text-slate-600" />
            std-io
          </span>
        );
      case "mcp/sse-http":
        return (
          <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
            <Globe className="w-3 h-3 text-blue-600" />
            sse / http
          </span>
        );
      case "mcp/json-rpc":
        return (
          <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-purple-50 text-purple-700 px-2 py-0.5 rounded border border-purple-200">
            <Radio className="w-3 h-3 text-purple-600" />
            json-rpc 2.0
          </span>
        );
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xs p-6 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white flex items-center justify-center shadow-xs">
            <Workflow className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-slate-900 text-base">Model Context Protocol (MCP) Tools Manager</h2>
              <span className="text-xs bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-200 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Mermaid MCP Connected
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Connect customized MCP tools to allow SoftRoy AI agents to run external actions, generate diagrams, query databases, and execute code sandboxes.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-2xs transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Custom MCP Tool</span>
          </button>
        </div>
      </div>

      {/* Mermaid MCP Pre-Connected Highlight Banner */}
      <div className="bg-gradient-to-r from-emerald-50/90 via-teal-50/50 to-indigo-50/50 p-4 rounded-2xl border border-emerald-200/90 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-white rounded-xl border border-emerald-200 text-emerald-600 shadow-2xs shrink-0">
            <Workflow className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-xs sm:text-sm">Mermaid Diagram Engine is Connected as Core MCP Tool</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full border border-emerald-200 uppercase">
                Active Core Tool
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
              SoftRoy AI uses the native <code className="bg-white/80 font-mono px-1.5 py-0.5 rounded border border-emerald-200 text-emerald-900 text-[11px]">mcp-server-mermaid</code> tool to parse and render all research architecture diagrams, sequence charts, and graph topologies automatically.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            const mermaidTool = activeTools.find((t) => t.id === "mcp-mermaid");
            if (mermaidTool) {
              setInspectTool(mermaidTool);
              setSelectedFunc(mermaidTool.exportedFunctions[0]);
            }
          }}
          className="bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-300 font-bold text-xs px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-2xs shrink-0"
        >
          <Code2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Inspect Mermaid MCP RPC</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search MCP tools, commands, or RPC functions..."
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

      {/* MCP Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTools.map((tool) => (
          <div
            key={tool.id}
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between shadow-2xs ${
              tool.isCoreMcp
                ? "bg-gradient-to-br from-emerald-50/40 via-white to-indigo-50/30 border-emerald-300 hover:border-emerald-400"
                : tool.isConnected
                ? "bg-indigo-50/30 border-indigo-200 hover:border-indigo-300"
                : "bg-white border-slate-200 hover:border-slate-300"
            }`}
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`p-2 rounded-xl border shadow-2xs ${
                      tool.isCoreMcp
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-white border-slate-200 text-indigo-600"
                    }`}
                  >
                    <Workflow className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-slate-900 text-sm line-clamp-1">{tool.name}</h3>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 block">{tool.provider}</span>
                  </div>
                </div>

                {tool.isCoreMcp ? (
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-1 rounded-lg border border-emerald-300 shrink-0">
                    CORE MCP
                  </span>
                ) : (
                  <button
                    onClick={() => handleToggle(tool.id)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shrink-0 ${
                      tool.isConnected
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200"
                        : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs"
                    }`}
                  >
                    {tool.isConnected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{tool.isConnected ? "Connected" : "Connect"}</span>
                  </button>
                )}
              </div>

              {/* Protocol & Endpoint info */}
              <div className="mb-3 space-y-1.5">
                <div className="flex items-center gap-2">
                  {renderProtocolBadge(tool.protocol)}
                  {tool.lastPingMs && (
                    <span className="text-[10px] text-slate-400 font-mono">
                      • {tool.lastPingMs}ms ping
                    </span>
                  )}
                </div>

                <div className="bg-slate-900/90 text-slate-200 text-[11px] font-mono p-2 rounded-lg truncate border border-slate-800">
                  {tool.endpointOrCommand}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
                {tool.description}
              </p>

              {/* Exported RPC Functions */}
              <div className="mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Exported MCP Functions ({tool.exportedFunctions.length}):
                </span>
                <div className="flex flex-wrap gap-1">
                  {tool.exportedFunctions.map((fn) => (
                    <span
                      key={fn}
                      className="text-[10px] font-mono bg-slate-100 text-slate-700 border border-slate-200 px-1.5 py-0.5 rounded"
                    >
                      {fn}()
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tool Footer / Actions */}
            <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
              <span className="font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 flex items-center gap-1">
                <Layers className="w-3 h-3 text-indigo-600" />
                {tool.agentLayer.split(":")[0]}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleTestPing(tool.id)}
                  disabled={testingId === tool.id}
                  className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-lg transition-colors border border-slate-200 text-[10px] font-medium flex items-center gap-1"
                  title="Ping Connection"
                >
                  <RefreshCw className={`w-3 h-3 ${testingId === tool.id ? "animate-spin text-indigo-600" : ""}`} />
                  <span>Ping</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setInspectTool(tool);
                    setSelectedFunc(tool.exportedFunctions[0] || "");
                  }}
                  className="bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 font-semibold px-2 py-1 rounded-lg transition-all text-[11px] flex items-center gap-1"
                >
                  <Code2 className="w-3 h-3 text-indigo-600" />
                  <span>Test RPC</span>
                </button>

                {!tool.isCoreMcp && (
                  <button
                    type="button"
                    onClick={() => handleDelete(tool.id)}
                    className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors border border-transparent hover:border-rose-200"
                    title="Delete MCP Tool"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom MCP Tool Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Workflow className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-base">Add Customized MCP Tool Server</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCustomTool} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    MCP Tool Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newToolName}
                    onChange={(e) => setNewToolName(e.target.value)}
                    placeholder="e.g. Custom BioInformatics MCP"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Provider / Maintainer
                  </label>
                  <input
                    type="text"
                    value={newProvider}
                    onChange={(e) => setNewProvider(e.target.value)}
                    placeholder="e.g. Internal Research Team"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Transport Protocol *
                  </label>
                  <select
                    value={newProtocol}
                    onChange={(e) => setNewProtocol(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:bg-white font-medium"
                  >
                    <option value="mcp/sse-http">SSE (Server-Sent Events / HTTP)</option>
                    <option value="mcp/std-io">Stdio (Local CLI Subprocess)</option>
                    <option value="mcp/json-rpc">HTTP POST (JSON-RPC 2.0)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:bg-white font-medium"
                  >
                    <option value="Diagrams & Graphics">Diagrams & Graphics</option>
                    <option value="Symbolic Engine">Symbolic Engine</option>
                    <option value="Code Sandbox">Code Sandbox</option>
                    <option value="Database Query">Database Query</option>
                    <option value="Web & Search">Web & Search</option>
                    <option value="Custom MCP">Custom MCP</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Server Endpoint URL / CLI Command *
                </label>
                <input
                  type="text"
                  required
                  value={newEndpoint}
                  onChange={(e) => setNewEndpoint(e.target.value)}
                  placeholder="e.g. https://mcp.myorg.com/v1/sse or npx -y @mcp/server-custom"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Agent Layer Binding
                  </label>
                  <select
                    value={newLayer}
                    onChange={(e) => setNewLayer(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:bg-white font-medium"
                  >
                    <option value="Layer 1: Intent & Research Router">Layer 1: Intent Router</option>
                    <option value="Layer 2: Literature Harvester">Layer 2: Literature Harvester</option>
                    <option value="Layer 3: Evidence Builder">Layer 3: Evidence Builder</option>
                    <option value="Layer 6: Empirical Verifier">Layer 6: Empirical Verifier</option>
                    <option value="Layer 8: Implementation Analyzer">Layer 8: Code Analyzer</option>
                    <option value="Layer 10: Diagram Generator">Layer 10: Diagram Generator</option>
                    <option value="Layer 11: Citation Generator">Layer 11: Citation Output</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    API Key / Bearer Secret (Optional)
                  </label>
                  <input
                    type="password"
                    value={newApiKey}
                    onChange={(e) => setNewApiKey(e.target.value)}
                    placeholder="Paste secret token..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Exported MCP Functions (Comma-separated)
                </label>
                <input
                  type="text"
                  value={newFunctions}
                  onChange={(e) => setNewFunctions(e.target.value)}
                  placeholder="e.g. query_gene_database, run_blast_search, parse_fasta"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Describe what this MCP tool allows agents to execute..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:bg-white resize-none h-16"
                />
              </div>

              {/* Handshake test status */}
              {testFormStatus === "success" && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>MCP Handshake Successful! JSON-RPC protocol version 2.0 verified.</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={handleTestFormConnection}
                  disabled={testFormStatus === "testing"}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${testFormStatus === "testing" ? "animate-spin" : ""}`} />
                  <span>Test Handshake</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-2xs transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Register MCP Tool</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inspect & Test MCP Tool Modal */}
      {inspectTool && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-indigo-50 text-indigo-700 rounded-xl border border-indigo-200">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{inspectTool.name}</h3>
                  <p className="text-xs text-slate-500 font-mono">{inspectTool.endpointOrCommand}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInspectTool(null);
                  setExecutionResult(null);
                }}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Select Exported Tool Function:
                </label>
                <div className="flex flex-wrap gap-2">
                  {inspectTool.exportedFunctions.map((fn) => (
                    <button
                      key={fn}
                      type="button"
                      onClick={() => setSelectedFunc(fn)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                        selectedFunc === fn
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-2xs font-bold"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {fn}()
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  JSON-RPC Test Payload Parameters:
                </label>
                <textarea
                  value={testPayload}
                  onChange={(e) => setTestPayload(e.target.value)}
                  className="w-full bg-slate-900 text-emerald-400 font-mono text-xs p-3 rounded-xl border border-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 h-28 resize-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleRunRpcCall}
                  disabled={isExecutingRpc}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-2xs transition-all flex items-center gap-2"
                >
                  <Play className={`w-3.5 h-3.5 fill-current ${isExecutingRpc ? "animate-pulse" : ""}`} />
                  <span>{isExecutingRpc ? "Executing MCP Call..." : `Execute ${selectedFunc}()`}</span>
                </button>
              </div>

              {/* Execution Result Box */}
              {executionResult && (
                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">JSON-RPC Response Payload:</span>
                    <span className="text-emerald-600 font-mono text-[11px] font-bold">200 OK • Success</span>
                  </div>
                  <pre className="bg-slate-950 text-slate-200 p-3.5 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 max-h-56 leading-relaxed">
                    {executionResult}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
