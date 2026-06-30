// llmNode.js

import { Position } from "reactflow";
import { BaseNode } from "../components/baseNode/baseNode";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: "system",
          style: { top: "33%" },
        },
        {
          type: "target",
          position: Position.Left,
          id: "prompt",
          style: { top: "66%" },
        },
        {
          type: "target",
          position: Position.Right,
          id: "response",
        },
      ]}
    >
      <span>This is a LLM.</span>
    </BaseNode>
  );
};
