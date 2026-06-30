// textNode.js

import { useState } from "react";
import { Handle, Position } from "reactflow";
import { BaseNode } from "../components/baseNode/baseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  return (
    <BaseNode
      id={id}
      title="Text"
      handles={[{ type: "source", position: Position.Right, id: "output" }]}
    >
      <label>
        Text:
        <input
          type="text"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
        ></input>
      </label>
    </BaseNode>
  );
};
