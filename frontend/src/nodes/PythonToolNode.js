import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/baseNode/baseNode";

export const PythonToolNode = ({ id }) => {
  const [code, setCode] = useState("print('Hello World')");

  return (
    <BaseNode
      id={id}
      title="PythonTool"
      subtitle="Execute custom Python code."
      minHeight={220}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: "input",
        },
        {
          type: "source",
          position: Position.Right,
          id: "output",
        },
      ]}
    >
      <textarea
        rows={7}
        style={{ width: "100%" }}
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
    </BaseNode>
  );
};
