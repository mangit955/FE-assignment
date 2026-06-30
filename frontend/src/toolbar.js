// toolbar.js

import { DraggableNode } from "./draggableNode";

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
  return (
    <div style={{ padding: "10px" }}>
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        {NODE_LIBRARY.map((node) => (
          <DraggableNode key={node.type} type={node.type} label={node.label} />
        ))}
      </div>
    </div>
  );
};
