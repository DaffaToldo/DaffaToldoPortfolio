export default function ToolGrid({ tools = [] }) {
  if (!tools.length) return null;

  return (
    <div>
      <h3 className="subblock-title">Tools</h3>
      <ul className="tools-grid">
        {tools.map((tool) => (
          <li key={tool.name} className="tool-tile">
            <img
              src={tool.icon}
              alt=""
              width="24"
              height="24"
              loading="lazy"
              decoding="async"
              className="tool-icon"
              aria-hidden="true"
            />
            <span className="tool-caption">{tool.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
