import { EarthStartTileRegistry } from '@civ-clone/civ1-earth-generator/EarthStartTileRegistry';
import { AttributeRegistry } from '@civ-clone/core-civilization/AttributeRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
/** The registries `register` fills, named after `Game`'s slots (`earthStartTiles` is civ1-game's). */
export interface Registries {
  attributes: AttributeRegistry;
  earthStartTiles: EarthStartTileRegistry;
}
/**
 * What Civilization's rules need of each civilization the add-on brought: a national theme, borrowed from one of
 *  Civilization's own, and a start tile on every Earth map. Its leaders' attitudes are the add-on's, which
 *  civ1-civilization's personality rules act on.
 */
export declare const register: (
  game?: Registries,
  civilizations?: (typeof Civilization)[]
) => void;
export default register;
