import React from "react";
import {
  Bot,
  Cpu,
  Library,
  Radio,
  Monitor,
  List,
  Zap,
  Briefcase,
  PlayCircle,
  Shield,
  BookOpen,
  KeyRound,
  Users,
  Link2,
  UserCheck,
} from "lucide-react";

const SidebarSection = ({ title, items, activeItem }) => (
  <div className="mb-4">
    {title && (
      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 mb-1">
        {title}
      </p>
    )}
    <nav>
      {items.map(({ label, icon: Icon }) => {
        const isActive = label === activeItem;
        return (
          <button
            key={label}
            className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors rounded-none text-left
              ${
                isActive
                  ? "text-[#4F46E5] bg-indigo-50 border-l-4 border-[#4F46E5] font-medium"
                  : "text-gray-600 hover:bg-gray-100 border-l-4 border-transparent"
              }`}
          >
            <Icon
              size={17}
              className={isActive ? "text-[#4F46E5]" : "text-gray-500"}
            />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  </div>
);

const Sidebar = () => {
  const myProjects = [
    { label: "Agents", icon: Bot },
    { label: "AI Models", icon: Cpu },
    { label: "Library", icon: Library },
  ];

  const orchestrator = [
    { label: "Published", icon: Radio },
    { label: "Machines", icon: Monitor },
    { label: "Queues", icon: List },
    { label: "Triggers", icon: Zap },
    { label: "Jobs", icon: Briefcase },
    { label: "Executions", icon: PlayCircle },
    { label: "Vault", icon: Shield },
    { label: "Knowledge Base", icon: BookOpen },
    { label: "Key Store", icon: KeyRound },
  ];

  const admin = [
    { label: "Tenant", icon: Users },
    { label: "Integrations", icon: Link2 },
    { label: "Credit Usage", icon: UserCheck },
  ];

  return (
    <aside className="w-[220px] bg-white border-r border-gray-200 fixed top-14 left-0 bottom-0 overflow-y-auto z-40">
      <div className="py-4">
        <SidebarSection
          title="My Projects"
          items={myProjects}
          activeItem="Knowledge Base"
        />
        <SidebarSection
          title="Orchestrator"
          items={orchestrator}
          activeItem="Knowledge Base"
        />
        <SidebarSection title="Admin" items={admin} activeItem="Knowledge Base" />
      </div>
    </aside>
  );
};

export default Sidebar;
