import { useState } from "react";
import { BaseNode } from "../components/baseNode/baseNode";
import { Position } from "reactflow";

export const RouterNode = ({ id }) => {
  const [mode, setMode] = useState("Condition");

  return (
    <BaseNode
      id={id}
      title="Router"
      subtitle="Route data based on logic"
      minHeight={[
        {
          type: "target",
          position: Position.Left,
          id: "input",
        },
        {
          type: "source",
          position: Position.Right,
          id: "true",
          style: { top: "35%" },
        },
        {
          type: "source",
          position: Position.Right,
          id: "false",
          style: { top: "65%" },
        },
      ]}
    >
      <label>
        Mode:
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option>Condition</option>
          <option>Classifier</option>
          <option>Intent</option>
        </select>
      </label>
    </BaseNode>
  );
};
