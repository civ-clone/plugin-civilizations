import {
  CivilizationRegistry,
  instance as civilizationRegistryInstance,
} from '@civ-clone/core-civilization/CivilizationRegistry';
import {
  LeaderRegistry,
  instance as leaderRegistryInstance,
} from '@civ-clone/core-civilization/LeaderRegistry';
import {
  TraitRegistry,
  instance as traitRegistryInstance,
} from '@civ-clone/core-civilization/TraitRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
import attitudes from './attitudes';
import catalogue from './catalogue';

/** The registries `register` fills, named after `Game`'s slots, so a loader can pass its game. */
export interface Registries {
  civilizations: CivilizationRegistry;
  leaders: LeaderRegistry;
  traits: TraitRegistry;
}

/**
 * The civilizations of the catalogue that `game` hasn't got: those its rule set registered are left to it, with their
 *  own leaders and attitudes.
 */
export const lacking = (
  civilizationRegistry: CivilizationRegistry = civilizationRegistryInstance
): (typeof Civilization)[] =>
  catalogue
    .map(([CivilizationType]) => CivilizationType)
    .filter(
      (CivilizationType) => !civilizationRegistry.includes(CivilizationType)
    );

/**
 * Each civilization the game's rules lack, its leaders and their attitudes, into `game`'s registries, in the
 *  catalogue's order. Returns the civilizations added, for the glue packages to give them what their rule set needs.
 */
export const register = (
  game: Registries = {
    civilizations: civilizationRegistryInstance,
    leaders: leaderRegistryInstance,
    traits: traitRegistryInstance,
  }
): (typeof Civilization)[] => {
  const added = lacking(game.civilizations),
    leaders = catalogue
      .filter(([CivilizationType]) => added.includes(CivilizationType))
      .flatMap(([, leaders]) => leaders);

  game.civilizations.register(...added);
  game.leaders.register(...leaders);

  attitudes
    .filter(([LeaderType]) => leaders.includes(LeaderType))
    .forEach(([LeaderType, ...traits]) =>
      traits.forEach((TraitType) =>
        game.traits.register(new TraitType(LeaderType))
      )
    );

  return added;
};

export default register;
