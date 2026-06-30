import { useState } from "react";
import { BaseNode } from "../components/baseNode/baseNode";
import { Position } from "reactflow";

export const PromptTemplateNode = ({ id }) => {
  const [template, setTemplate] = useState(
    "Answer the following:\n\n{{context}}\n\nQuestion:\n{{question}}",
  );

  return (
    <BaseNode
      id={id}
      title="PromptTemplate"
      subtitle="Create resuable AI prompts."
      minHeight={220}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: "context",
          style: { top: "35%" },
        },
        {
          type: "target",
          position: Position.Left,
          id: "question",
          style: { top: "70%" },
        },
        {
          type: "source",
          position: Position.Right,
          id: "prompt",
        },
      ]}
    >
      <textarea
        rows={7}
        style={{ width: "100%" }}
        value={template}
        onChange={(e) => setTemplate(e.target.value)}
      ></textarea>
    </BaseNode>
  );
};
