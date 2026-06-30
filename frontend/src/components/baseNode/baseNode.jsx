import { Handle } from "reactflow";
import {
  ArrowLeftCircle,
  ArrowRightCircle,
  Bot,
  Code2,
  Database,
  FileText,
  GitBranch,
  ScrollText,
  StickyNote,
} from "lucide-react";
import "./baseNode.css";

const NODE_META = {
  Input: {
    icon: ArrowRightCircle,
    footer: "Input",
    subtitle: "Start a workflow with user-provided data.",
  },
  Output: {
    icon: ArrowLeftCircle,
    footer: "Output",
    subtitle: "Send generated content to the next surface.",
  },
  LLM: {
    icon: Bot,
    footer: "Language Model",
    subtitle: "Generate responses with a model step.",
  },
  Text: {
    icon: FileText,
    footer: "Utility",
    subtitle: "Compose or transform plain text.",
  },
  PromptTemplate: {
    icon: ScrollText,
    label: "Prompt Template",
    footer: "Prompt",
  },
  KnowledgeBase: {
    icon: Database,
    label: "Knowledge Base",
    footer: "Retrieval",
  },
  PythonTool: {
    icon: Code2,
    label: "Python Tool",
    footer: "Tool",
  },
  Router: {
    icon: GitBranch,
    footer: "Logic",
  },
  StickyNote: {
    icon: StickyNote,
    label: "Sticky Note",
    footer: "Note",
  },
};

const getExecutionTime = (id = "", title = "") => {
  const seed = `${id}${title}`.split("").reduce((sum, char) => {
    return sum + char.charCodeAt(0);
  }, 0);

  return `${8 + (seed % 48)}ms`;
};

export const BaseNode = ({
  id,
  title,
  subtitle,
  handles = [],
  children,
  width = 220,
  minHeight = 100,
}) => {
  const meta = NODE_META[title] || {};
  const Icon = meta.icon || FileText;
  const displayTitle = meta.label || title;
  const displaySubtitle = subtitle || meta.subtitle;

  return (
    <div
      className="pipeline-node"
      style={{
        width,
        minHeight,
      }}
    >
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          className={`pipeline-handle pipeline-handle--${handle.type}`}
          style={handle.style}
        />
      ))}

      <div className="pipeline-node__header">
        <div className="pipeline-node__title-group">
          <span className="pipeline-node__icon">
            <Icon size={16} strokeWidth={2} />
          </span>
          <span className="pipeline-node__title">{displayTitle}</span>
        </div>
        <span className="pipeline-node__time">{getExecutionTime(id, title)}</span>
      </div>

      {displaySubtitle && (
        <div className="pipeline-node__subtitle">{displaySubtitle}</div>
      )}

      <div className="pipeline-node__body">{children}</div>

      <div className="pipeline-node__footer">
        <span>{meta.footer || "Node"}</span>
      </div>
    </div>
  );
};
