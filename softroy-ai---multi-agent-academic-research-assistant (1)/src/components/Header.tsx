import React from "react";
import { Project } from "../types";
import { Layers } from "lucide-react";

interface HeaderProps {
  activeProject: Project;
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onCreateProject: () => void;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeProject,
  projects,
  onSelectProject,
  onCreateProject,
  onToggleSidebar,
}) => {
  return (
    <header className="bg-white/95 border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md shadow-xs">
      {/* Left Brand */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors"
          title="Toggle Projects Sidebar"
        >
          <Layers className="w-4 h-4 text-indigo-600" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm font-black text-sm">
            S
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-slate-900 text-base tracking-tight">
                SoftRoy <span className="text-indigo-600">AI</span>
              </h1>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              Multi-Agent Academic Research Assistant
            </p>
          </div>
        </div>
      </div>

      {/* Right Stats & Badges */}
      <div className="flex items-center gap-3 text-xs">
      </div>
    </header>
  );
};
