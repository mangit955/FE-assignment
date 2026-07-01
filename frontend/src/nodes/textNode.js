// textNode.js

import { useEffect, useMemo, useRef, useState } from "react";
import { Position, useUpdateNodeInternals } from "reactflow";
import { BaseNode } from "../components/baseNode/baseNode";

const VARIABLE_PATTERN = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;
const MIN_WIDTH = 220;
const MAX_WIDTH = 520;
const MIN_HEIGHT = 150;
const MAX_HEIGHT = 430;

const getVariables = (text) => {
  const variables = new Set();
  let match;

  while ((match = VARIABLE_PATTERN.exec(text)) !== null) {
    variables.add(match[1]);
  }

  return Array.from(variables);
};

const getNodeSize = (text) => {
  const lines = text.split("\n");
  const longestLine = lines.reduce((max, line) => Math.max(max, line.length), 0);
  const wrappedLineCount = lines.reduce((count, line) => {
    return count + Math.max(1, Math.ceil(line.length / 44));
  }, 0);

  return {
    width: Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, longestLine * 7.5 + 92)),
    minHeight: Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, wrappedLineCount * 22 + 122)),
    rows: Math.min(12, Math.max(3, wrappedLineCount)),
  };
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const previousVariables = useRef([]);
  const [recentVariable, setRecentVariable] = useState(null);
  const updateNodeInternals = useUpdateNodeInternals();

  const variables = useMemo(() => getVariables(currText), [currText]);
  const nodeSize = useMemo(() => getNodeSize(currText), [currText]);
  const variableHandles = variables.map((variable, index) => {
    const top =
      variables.length === 1
        ? 50
        : 30 + (index * 40) / Math.max(1, variables.length - 1);

    return {
      type: "target",
      position: Position.Left,
      id: variable,
      className:
        variable === recentVariable ? "pipeline-handle--pulse" : undefined,
      style: { top: `${top}%` },
    };
  });

  useEffect(() => {
    const previous = previousVariables.current;
    const newestVariable = variables.find((variable) => !previous.includes(variable));

    if (newestVariable) {
      setRecentVariable(newestVariable);
      window.setTimeout(() => {
        setRecentVariable((current) =>
          current === newestVariable ? null : current,
        );
      }, 900);
    }

    previousVariables.current = variables;
    updateNodeInternals(id);
  }, [id, updateNodeInternals, variables]);

  return (
    <BaseNode
      id={id}
      title="Text"
      width={nodeSize.width}
      minHeight={nodeSize.minHeight}
      handles={[
        ...variableHandles,
        { type: "source", position: Position.Right, id: "output" },
      ]}
    >
      <label>
        Text:
        <textarea
          rows={nodeSize.rows}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
        />
      </label>
    </BaseNode>
  );
};
