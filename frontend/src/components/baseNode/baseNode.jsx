import { Handle } from "reactflow";

export const BaseNode = ({
  id,
  title,
  subtitle,
  handles = [],
  children,
  width = 220,
  minHeight = 100,
}) => {
  return (
    <div
      style={{
        width,
        minHeight,
        border: "1px solid black",
        borderRadius: 8,
        padding: 12,
        background: "#fff",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          style={handle.style}
        />
      ))}

      <div
        style={{
          fontWeight: 600,
          marginBottom: 10,
          borderBottom: "1px solid #eee",
          paddingBottom: 6,
        }}
      >
        {title}
      </div>

      {subtitle && (
        <div style={{ fontSize: 12, color: "#666", marginBottom: 10 }}>
          {subtitle}
        </div>
      )}

      <div>{children}</div>
    </div>
  );
};
