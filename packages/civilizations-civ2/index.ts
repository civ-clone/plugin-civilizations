import {
  EarthStartPlaceRegistry,
  instance as earthStartPlaceRegistryInstance,
} from '@civ-clone/core-world-generator/EarthStartPlaceRegistry';
import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
import EarthStartPlace from '@civ-clone/core-world-generator/EarthStartPlace';
import added from '@civ-clone/civilizations/added';
import earthStartPlaces from './earthStartPlaces';
import registerCivilizationAllowed from '@civ-clone/civ2-earth-generator/registerCivilizationAllowed';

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
export const register = (
  game: Registries = {
    earthStartPlaces: earthStartPlaceRegistryInstance,
    rules: ruleRegistryInstance,
  },
  civilizations: (typeof Civilization)[] = added
): void => {
  game.earthStartPlaces.register(
    ...earthStartPlaces
      .filter(([CivilizationType]) => civilizations.includes(CivilizationType))
      .map(
        ([CivilizationType, latitude, longitude]) =>
          new EarthStartPlace(CivilizationType, latitude, longitude)
      )
  );
  registerCivilizationAllowed(civilizations, game.rules, game.earthStartPlaces);
};

// The plugin loader imports this for its side effects, after the add-on.
register();

export default register;
