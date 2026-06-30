import { useState } from "react";
import { BaseNode } from "../components/baseNode/baseNode";
import { Position } from "reactflow";

export const KnowledgeBaseNode = ({ id }) => {
  const [source, setSource] = useState("Notion");
  const [topK, setTopK] = useState(5);

  return (
    <BaseNode
      id={id}
      title="KnowledgeBase"
      subtitle="Retrieve relevant documents."
      minHeight={180}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: "query",
        },
        {
          type: "source",
          position: Position.Left,
          id: "documents",
        },
      ]}
    >
      <label>
        Source:
        <select value={source} onChange={(e) => setSource(e.target.value)}>
          <option>Notion</option>
          <option>Website</option>
          <option>PDF</option>
          <option>Confluence</option>
        </select>
      </label>

      <br />
      <br />

      <label>
        Top K:
        <input
          type="number"
          min="1"
          max="20"
          value={topK}
          onChange={(e) => setTopK(e.target.value)}
        ></input>
      </label>
    </BaseNode>
  );
};
