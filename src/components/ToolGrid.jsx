export default function ToolGrid({ groups = [] }) {
  const seen = new Set();
  const flatTools = [];
  for (const group of groups) {
    for (const tool of group?.tools || []) {
      if (tool?.name && !seen.has(tool.name)) {
        seen.add(tool.name);
        flatTools.push(tool);
      }
    }
  }

  if (!flatTools.length) return null;

  return (
    <div>
      <div className="subblock-head">
        <h2 className="subblock-title">Tools</h2>
      </div>
      <ul className="tools-wrap">
        {flatTools.map((tool) => {
          const isMono = /github|notion|cypress/i.test(tool.icon || '');
          return (
            <li key={tool.name} className="tool-tile" title={tool.name}>
              <img
                src={tool.icon}
                alt={tool.name}
                width="22"
                height="22"
                loading="lazy"
                decoding="async"
                className="tool-icon"
                data-mono={isMono ? 'true' : undefined}
              />
              <span className="tool-tooltip" aria-hidden="true">
                {tool.name}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
