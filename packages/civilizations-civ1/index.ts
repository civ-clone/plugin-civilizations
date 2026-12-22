import {
  EarthStartTileRegistry,
  instance as earthStartTileRegistryInstance,
} from '@civ-clone/civ1-earth-generator/EarthStartTileRegistry';
import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import {
  AttributeRegistry,
  instance as attributeRegistryInstance,
} from '@civ-clone/core-civilization/AttributeRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
import added, { addedCityStates } from '@civ-clone/civilizations/added';
import registerCivilizationAllowed from './registerCivilizationAllowed';
import registerEarthStartTiles from './registerEarthStartTiles';
import registerNationalThemes from './registerNationalThemes';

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
export const register = (
  game: Registries = {
    attributes: attributeRegistryInstance,
    earthStartTiles: earthStartTileRegistryInstance,
    rules: ruleRegistryInstance,
  },
  civilizations: (typeof Civilization)[] = [...added, ...addedCityStates]
): void => {
  registerNationalThemes(game.attributes, civilizations);
  registerEarthStartTiles(game.earthStartTiles, civilizations);
  registerCivilizationAllowed(game.rules, game.earthStartTiles, civilizations);
};

// The plugin loader imports this for its side effects, after the add-on.
register();

export default register;
