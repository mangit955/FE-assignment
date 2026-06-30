// toolbar.js

import { useState } from "react";
import { Menu, PanelLeftClose, Workflow, X } from "lucide-react";
import { DraggableNode } from "./draggableNode";
import "./toolbar.css";

const NODE_LIBRARY = [
  { type: "customInput", label: "Input" },
  { type: "llm", label: "LLM" },
  { type: "customOutput", label: "Output" },
  { type: "text", label: "Text" },

  { type: "prompt", label: "Prompt Template" },
  { type: "knowledge", label: "Knowledge Base" },
  { type: "pythonTool", label: "Python Tool" },
  { type: "router", label: "Router" },
  { type: "stickyNote", label: "Sticky Note" },
];

export const PipelineToolbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        className="pipeline-toolbar__mobile-trigger"
        type="button"
        aria-label="Open node library"
        onClick={() => setMobileOpen(true)}
      >
        <Menu size={18} />
      </button>

      <aside
        className={[
          "pipeline-toolbar",
          "pipeline-toolbar--collapsed",
          mobileOpen ? "pipeline-toolbar--mobile-open" : "",
        ].join(" ")}
      >
        <div className="pipeline-toolbar__header">
          <a className="pipeline-toolbar__brand" href="#canvas">
            <span className="pipeline-toolbar__brand-mark">
              <Workflow size={16} strokeWidth={2.2} />
            </span>
            <span className="pipeline-toolbar__brand-copy">
              <span className="pipeline-toolbar__eyebrow">Builder</span>
              <span className="pipeline-toolbar__title">AI Workflow</span>
            </span>
          </a>

          <button
            className="pipeline-toolbar__mobile-close"
            type="button"
            aria-label="Close node library"
            onClick={() => setMobileOpen(false)}
          >
            <X size={18} />
          </button>

          <span className="pipeline-toolbar__collapse-icon" aria-hidden="true">
            <PanelLeftClose size={16} />
          </span>
        </div>

        <div className="pipeline-toolbar__section">
          <p className="pipeline-toolbar__label">Nodes</p>
          <div className="pipeline-toolbar__grid">
            {NODE_LIBRARY.map((node) => (
              <DraggableNode
                key={node.type}
                type={node.type}
                label={node.label}
              />
            ))}
          </div>
        </div>

        <div className="pipeline-toolbar__footer">
          <span className="pipeline-toolbar__avatar">M</span>
          <span className="pipeline-toolbar__footer-copy">
            <span className="pipeline-toolbar__footer-name">Manas</span>
            <span className="pipeline-toolbar__footer-meta">Workspace</span>
          </span>
        </div>
      </aside>

      {mobileOpen && (
        <button
          className="pipeline-toolbar__scrim"
          type="button"
          aria-label="Close node library"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};
