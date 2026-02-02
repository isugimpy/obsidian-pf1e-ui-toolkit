import * as AbilityService from "lib/domains/abilities";

export type SkillGridProps = {
  items: SkillItem[];
};

export type SkillItem = {
  untrained?: boolean;
  ranks: number;
  ability: string;
  label: string;
  modifier: number;
};

export function SkillGrid(props: SkillGridProps) {
  return (
    <div className="skills-grid">
      {props.items.map((item, index) => (
        <SkillItem item={item} key={index} />
      ))}
    </div>
  );
}

function SkillItem({ item }: { item: SkillItem }) {
  const getSkillCardClasses = () => {
    const classes = ["skill-card"];
    return classes.join(" ");
  };

  let skillsValue = AbilityService.formatModifier(item.modifier)
  if (item.ranks === 0) {
    if (item.untrained === true) {
      skillsValue = `-`
    }
  }

  return (
    <div className={getSkillCardClasses()}>
      <div className="skills-values-container">
        <p className="skill-ability">
          <em>{item.ability}</em>
        </p>
        <p className="skill-name">{item.label}</p>
      </div>
      <div className="skills-values-container">
        <p className="skill-value">{skillsValue}</p>
      </div>
    </div>
  );
}
