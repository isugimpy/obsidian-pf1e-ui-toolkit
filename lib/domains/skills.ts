import * as Utils from "lib/utils/utils";
import { SkillsBlock } from "lib/types";
import { parse } from "yaml";

export const Skills = [
  { label: "Acrobatics", ability: "dexterity", untrained: true, armor_check_penalty: true },
  { label: "Appraise", ability: "intelligence", untrained: true, armor_check_penalty: false },
  { label: "Bluff", ability: "charisma", untrained: true, armor_check_penalty: false },
  { label: "Climb", ability: "strength", untrained: true, armor_check_penalty: true },
  { label: "Craft", ability: "intelligence", untrained: true, armor_check_penalty: false },
  { label: "Diplomacy", ability: "charisma", untrained: true, armor_check_penalty: false },
  { label: "Disable Device", ability: "dexterity", untrained: false, armor_check_penalty: true },
  { label: "Disguise", ability: "charisma", untrained: true, armor_check_penalty: false },
  { label: "Escape Artist", ability: "dexterity", untrained: true, armor_check_penalty: true },
  { label: "Fly", ability: "dexterity", untrained: true, armor_check_penalty: true },
  { label: "Handle Animal", ability: "charisma", untrained: false, armor_check_penalty: false },
  { label: "Heal", ability: "wisdom", untrained: true, armor_check_penalty: false },
  { label: "Intimidate", ability: "charisma", untrained: true, armor_check_penalty: false },
  { label: "Knowledge (arcana)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Knowledge (dungeoneering)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Knowledge (engineering)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Knowledge (geography)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Knowledge (history)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Knowledge (local)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Knowledge (nature)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Knowledge (nobility)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Knowledge (planes)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Knowledge (religion)", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Linguistics", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Perception", ability: "wisdom", untrained: true, armor_check_penalty: false },
  { label: "Perform", ability: "charisma", untrained: true, armor_check_penalty: false },
  { label: "Profession", ability: "wisdom", untrained: false, armor_check_penalty: false },
  { label: "Ride", ability: "dexterity", untrained: true, armor_check_penalty: true },
  { label: "Sense Motive", ability: "wisdom", untrained: true, armor_check_penalty: false },
  { label: "Sleight of Hand", ability: "dexterity", untrained: false, armor_check_penalty: true },
  { label: "Spellcraft", ability: "intelligence", untrained: false, armor_check_penalty: false },
  { label: "Stealth", ability: "dexterity", untrained: true, armor_check_penalty: true },
  { label: "Survival", ability: "wisdom", untrained: true, armor_check_penalty: false },
  { label: "Swim", ability: "strength", untrained: true, armor_check_penalty: true },
  { label: "Use Magic Device", ability: "charisma", untrained: false, armor_check_penalty: false },
];

export function parseSkillsBlock(yamlString: string): SkillsBlock {
  const def: SkillsBlock = {
    armor_check_penalty: 0,
    class_skills: [],
    data: [],
  };

  const parsed = parse(yamlString);
  return Utils.mergeWithDefaults(parsed, def);
}
