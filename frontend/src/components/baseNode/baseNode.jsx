import { useState } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { Handle, useReactFlow } from "reactflow";
import {
  ArrowLeftCircle,
  ArrowRightCircle,
  Bot,
  ChevronDown,
  Code2,
  Copy,
  Database,
  FileText,
  GitBranch,
  ScrollText,
  StickyNote,
  Trash2,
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

const NodeAction = ({ label, children, ...buttonProps }) => (
  <Tooltip.Root delayDuration={180}>
    <Tooltip.Trigger asChild>
      <button type="button" {...buttonProps}>
        {children}
      </button>
    </Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Content
        className="pipeline-tooltip"
        side="top"
        align="center"
        sideOffset={8}
      >
        {label}
        <Tooltip.Arrow className="pipeline-tooltip__arrow" />
      </Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
);

export const BaseNode = ({
  id,
  title,
  subtitle,
  handles = [],
  children,
  width = 220,
  minHeight = 100,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { getNode, setNodes, setEdges } = useReactFlow();
  const meta = NODE_META[title] || {};
  const Icon = meta.icon || FileText;
  const displayTitle = meta.label || title;
  const displaySubtitle = subtitle || meta.subtitle;

  const duplicateNode = () => {
    const node = getNode(id);
    if (!node) {
      return;
    }

    const nextId = `${id}-copy-${Date.now()}`;
    setNodes((nodes) => [
      ...nodes,
      {
        ...node,
        id: nextId,
        selected: false,
        dragging: false,
        position: {
          x: node.position.x + 32,
          y: node.position.y + 32,
        },
        data: {
          ...node.data,
          id: nextId,
        },
      },
    ]);
  };

  const deleteNode = () => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    setEdges((edges) => {
      return edges.filter((edge) => edge.source !== id && edge.target !== id);
    });
  };

  return (
    <div
      className={`pipeline-node ${isCollapsed ? "pipeline-node--collapsed" : ""}`}
      style={{
        width,
        minHeight: isCollapsed ? undefined : minHeight,
      }}
    >
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          className={[
            "pipeline-handle",
            `pipeline-handle--${handle.type}`,
            handle.className || "",
          ].join(" ")}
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
        <Tooltip.Provider>
          <div className="pipeline-node__actions nodrag nopan">
            <NodeAction
              label={isCollapsed ? "Expand" : "Collapse"}
              className="pipeline-node__action pipeline-node__action--collapse"
              aria-label={isCollapsed ? "Expand node" : "Collapse node"}
              onClick={() => setIsCollapsed((value) => !value)}
            >
              <ChevronDown size={14} />
            </NodeAction>
            <NodeAction
              label="Duplicate"
              className="pipeline-node__action"
              aria-label="Duplicate node"
              onClick={duplicateNode}
            >
              <Copy size={14} />
            </NodeAction>
            <NodeAction
              label="Delete"
              className="pipeline-node__action"
              aria-label="Delete node"
              onClick={deleteNode}
            >
              <Trash2 size={14} />
            </NodeAction>
          </div>
        </Tooltip.Provider>
      </div>

      {!isCollapsed && displaySubtitle && (
        <div className="pipeline-node__subtitle">{displaySubtitle}</div>
      )}

      {!isCollapsed && <div className="pipeline-node__body">{children}</div>}

      <div className="pipeline-node__footer">
        <span>{meta.footer || "Node"}</span>
      </div>
    </div>
  );
};
