import {
  AttributeRegistry,
  instance as attributeRegistryInstance,
} from '@civ-clone/core-civilization/AttributeRegistry';
import {
  CityNameRegistry,
  instance as cityNameRegistryInstance,
} from '@civ-clone/core-civilization/CityNameRegistry';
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
import Attribute from '@civ-clone/core-civilization/Attribute';
import CityName from '@civ-clone/core-civilization/CityName';
import Civilization from '@civ-clone/core-civilization/Civilization';
import attitudes from './attitudes';
import catalogue from './catalogue';
import classOnly from './classOnly';

/** The registries `register` fills, named after `Game`'s slots, so a loader can pass its game. */
export interface Registries {
  attributes: AttributeRegistry;
  cityNames: CityNameRegistry;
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
 *  catalogue's order, with the attributes and city names of those whose packages register none (`classOnly`), but
 *  for a city name the game has already. Returns the civilizations added, for the glue packages to give them what their rule set needs.
 */
export const register = (
  game: Registries = {
    attributes: attributeRegistryInstance,
    cityNames: cityNameRegistryInstance,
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

  classOnly
    .filter(([CivilizationType]) => added.includes(CivilizationType))
    .forEach(([CivilizationType, attributes, cityNames]) => {
      Object.entries(attributes).forEach(([name, value]) =>
        game.attributes.register(new Attribute(CivilizationType, name, value))
      );

      // A name the game has already (one of Civilization's spare names, say) would name two cities.
      //  The first name left is the capital.
      const taken = game.cityNames.entries().map((cityName) => cityName.name());

      cityNames
        .filter((name) => !taken.includes(name))
        .forEach((name, index) =>
          game.cityNames.register(
            new CityName(name, CivilizationType, index === 0)
          )
        );
    });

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
