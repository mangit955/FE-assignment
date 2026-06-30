// draggableNode.js

import { useRef } from "react";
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
import { useStore } from "./store";
import "./draggableNode.css";

const NODE_ICONS = {
  customInput: ArrowRightCircle,
  customOutput: ArrowLeftCircle,
  llm: Bot,
  text: FileText,
  prompt: ScrollText,
  knowledge: Database,
  pythonTool: Code2,
  router: GitBranch,
  stickyNote: StickyNote,
};

export const DraggableNode = ({ type, label }) => {
    const Icon = NODE_ICONS[type] || FileText;
    const dragStarted = useRef(false);
    const { nodes, getNodeID, addNode } = useStore((state) => ({
      nodes: state.nodes,
      getNodeID: state.getNodeID,
      addNode: state.addNode,
    }));

    const onDragStart = (event, nodeType) => {
      dragStarted.current = true;
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    const onAddNode = () => {
      if (dragStarted.current) {
        dragStarted.current = false;
        return;
      }

      const nodeID = getNodeID(type);
      const offset = nodes.length % 8;

      addNode({
        id: nodeID,
        type,
        position: {
          x: 120 + offset * 28,
          y: 80 + offset * 28,
        },
        data: { id: nodeID, nodeType: type },
      });
    };
  
    return (
      <div
        role="button"
        tabIndex={0}
        className="draggable-node"
        onClick={onAddNode}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onAddNode();
          }
        }}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => {
          event.target.style.cursor = '';
          window.setTimeout(() => {
            dragStarted.current = false;
          }, 0);
        }}
        draggable
      >
          <span className="draggable-node__icon">
            <Icon size={17} strokeWidth={2} />
          </span>
          <span className="draggable-node__label">{label}</span>
      </div>
    );
  };
  
