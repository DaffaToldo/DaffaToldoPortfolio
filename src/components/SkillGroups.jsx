export default function SkillGroups({ groups = [] }) {
  const flatSkills = Array.from(
    new Set(
      groups.flatMap((group) => (Array.isArray(group?.items) ? group.items : [])),
    ),
  );

  if (!flatSkills.length) return null;

  return (
    <div>
      <div className="subblock-head">
        <h2 className="subblock-title">Skills</h2>
      </div>
      <ul className="skill-tags">
        {flatSkills.map((skill) => (
          <li key={skill} className="skill-tag">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
