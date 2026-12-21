import {
  EarthStartTileRegistry,
  instance as earthStartTileRegistryInstance,
} from '@civ-clone/civ1-earth-generator/EarthStartTileRegistry';
import {
  AttributeRegistry,
  instance as attributeRegistryInstance,
} from '@civ-clone/core-civilization/AttributeRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
import added from '@civ-clone/civilizations/added';
import registerEarthStartTiles from './registerEarthStartTiles';
import registerNationalThemes from './registerNationalThemes';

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
export const register = (
  game: Registries = {
    attributes: attributeRegistryInstance,
    earthStartTiles: earthStartTileRegistryInstance,
  },
  civilizations: (typeof Civilization)[] = added
): void => {
  registerNationalThemes(game.attributes, civilizations);
  registerEarthStartTiles(game.earthStartTiles, civilizations);
};

// The plugin loader imports this for its side effects, after the add-on.
register();

export default register;
