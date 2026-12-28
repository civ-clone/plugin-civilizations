import { EarthStartPlaceRegistry } from '@civ-clone/core-world-generator/EarthStartPlaceRegistry';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
/** The registries `register` fills. */
export interface Registries {
  earthStartPlaces: EarthStartPlaceRegistry;
  rules: RuleRegistry;
}
/**
 * What Civilization II's rules need of each civilization the add-on brought: a place on its Earth, and the rule that
 *  keeps two whose starts there are too close off the same Earth (`registerCivilizationAllowed`). Its leaders'
 *  attitudes are the add-on's, which civ2-civilization's personality rules act on, and a leader's title is its
 *  government's, whoever they are.
 */
export declare const register: (
  game?: Registries,
  civilizations?: (typeof Civilization)[]
) => void;
export default register;
