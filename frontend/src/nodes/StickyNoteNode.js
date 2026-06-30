import { useState } from "react";
import { BaseNode } from "../components/baseNode/baseNode";

export const StickyNoteNode = ({ id }) => {
  const [note, setNote] = useState("Add notes here...");

  return (
    <BaseNode
      id={id}
      title="StickyNote"
      subtitle="Documentation for your workflow."
      minHeight={180}
      handles={[]}
    >
      <textarea
        rows={6}
        style={{ width: "100%" }}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
    </BaseNode>
  );
};
