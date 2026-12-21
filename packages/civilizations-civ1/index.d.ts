import { EarthStartTileRegistry } from '@civ-clone/civ1-earth-generator/EarthStartTileRegistry';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import { AttributeRegistry } from '@civ-clone/core-civilization/AttributeRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
/** The registries `register` fills, named after `Game`'s slots (`earthStartTiles` is civ1-game's). */
export interface Registries {
  attributes: AttributeRegistry;
  earthStartTiles: EarthStartTileRegistry;
  rules: RuleRegistry;
}
/**
 * What Civilization's rules need of each civilization the add-on brought: a national theme, borrowed from one of
 *  Civilization's own, a start tile on every Earth map, and the rule that keeps two whose starts there are too close
 *  off the same Earth map (`registerCivilizationAllowed`). Its leaders' attitudes are the add-on's, which
 *  civ1-civilization's personality rules act on.
 */
export declare const register: (
  game?: Registries,
  civilizations?: (typeof Civilization)[]
) => void;
export default register;
