export default function SkillGroups({ groups = [] }) {
  if (!groups.length) return null;

  return (
    <div>
      <div className="subblock-head">
        <h2 className="subblock-title">Skills</h2>
      </div>
      <div className="skills-groups">
        {groups.map((group) => (
          <div key={group.name} className="skill-group">
            <p className="skill-group-label">{group.name}</p>
            <ul className="skill-tags">
              {(group.items || []).map((skill) => (
                <li key={skill} className="skill-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
