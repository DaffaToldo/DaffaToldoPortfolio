export default function ToolGrid({ groups = [] }) {
  if (!groups.length) return null;

  return (
    <div>
      <div className="subblock-head">
        <h2 className="subblock-title">Tools</h2>
      </div>
      <div className="tool-groups">
        {groups.map((group) => (
          <div key={group.name} className="skill-group">
            {group.name ? (
              <p className="skill-group-label">{group.name}</p>
            ) : null}
            <ul className="tools-grid">
              {(group.tools || []).map((tool) => (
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
        ))}
      </div>
    </div>
  );
}
