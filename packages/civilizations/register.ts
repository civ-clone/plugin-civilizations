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
import Leader from '@civ-clone/core-civilization/Leader';
import {
  cityNameMoves,
  extraCityNames,
} from '@civ-clone/base-civilizations/roster';
import attitudes from './attitudes';
import catalogue from './catalogue';
import classOnly from './classOnly';
import gameLeaders, { gameLeaderAttitudes } from './gameLeaders';
import rosterAttitudes from './rosterAttitudes';

/** The registries `register` fills, named after `Game`'s slots, so a loader can pass its game. */
export interface Registries {
  attributes: AttributeRegistry;
  cityNames: CityNameRegistry;
  civilizations: CivilizationRegistry;
  leaders: LeaderRegistry;
  traits: TraitRegistry;
}

/**
 * The civilizations of the catalogue that `game` hasn't got: those its rule set registered are left to it.
 */
export const lacking = (
  civilizationRegistry: CivilizationRegistry = civilizationRegistryInstance
): (typeof Civilization)[] =>
  catalogue
    .map(([CivilizationType]) => CivilizationType)
    .filter(
      (CivilizationType) => !civilizationRegistry.includes(CivilizationType)
    );

// As core-civilization's CityNameRegistry compares names: "athens" is Athens, but "Göteborg" isn't "Goteborg".
const collator = new Intl.Collator('en', { sensitivity: 'accent' });

const sameName = (a: string, b: string): boolean =>
  collator.compare(a, b) === 0;

/**
 * Whether `CivilizationType` may have the city name `name`: yes if no one has it, and yes if only Civilization's spare
 *  names have it, or a civilization base-civilizations moves it from (`cityNameMoves`: Kyzyl, which the Russian list
 *  has, is the Tuvans'), which then lose it, unless it is their capital. Otherwise it would name two cities, so no.
 *  Names differing only in case are one name, as the registry treats them.
 */
export const claimCityName = (
  cityNameRegistry: CityNameRegistry,
  name: string,
  CivilizationType: typeof Civilization
): boolean => {
  const holders = cityNameRegistry.filter((cityName: CityName): boolean =>
    sameName(cityName.name(), name)
  );

  if (
    holders.some(
      (cityName: CityName): boolean =>
        cityName.civilization() !== null &&
        (cityName.capital() ||
          !cityNameMoves.some(
            ([moved, From, To]) =>
              sameName(moved, name) &&
              From === cityName.civilization() &&
              To === CivilizationType
          ))
    )
  ) {
    return false;
  }

  cityNameRegistry.unregister(...holders);

  return true;
};

/**
 * The leaders `game` hasn't got, of the civilizations it has: every one of those the add-on brought, and for one the
 *  rules have, any they lack (Peter the Great, beside Stalin), after the rules' own.
 */
export const lackingLeaders = (
  game: Pick<Registries, 'civilizations' | 'leaders'>
): (typeof Leader)[] =>
  [...catalogue, ...gameLeaders]
    .filter(([CivilizationType]) =>
      game.civilizations.includes(CivilizationType)
    )
    .flatMap(([, leaders]) => leaders)
    .filter((LeaderType) => !game.leaders.includes(LeaderType));

/**
 * Each civilization the game's rules lack, into `game`'s registries, in the catalogue's order, with the attributes and
 *  city names of those whose packages register none (`classOnly`), but for a city name another civilization has
 *  (`claimCityName`); and the leaders it lacks, of those and of the rules' own (`lackingLeaders`), with their attitudes.
 *  Returns the civilizations added, for the glue packages to give them what their rule set needs.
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
  const added = lacking(game.civilizations);

  game.civilizations.register(...added);

  const leaders = lackingLeaders(game);

  game.leaders.register(...leaders);

  classOnly
    .filter(([CivilizationType]) => added.includes(CivilizationType))
    .forEach(([CivilizationType, attributes, cityNames]) => {
      Object.entries(attributes).forEach(([name, value]) =>
        game.attributes.register(new Attribute(CivilizationType, name, value))
      );

      // The first name left is the capital.
      cityNames
        .filter((name) => claimCityName(game.cityNames, name, CivilizationType))
        .forEach((name, index) =>
          game.cityNames.register(
            new CityName(name, CivilizationType, index === 0)
          )
        );
    });

  // A civilization whose package registers its own names has them for itself: the spares are for anybody (Civilization
  //  III's have Canberra).
  const ownNames = game.cityNames.filter(
    (cityName) => cityName.civilization() !== null
  );

  game.cityNames.unregister(
    ...game.cityNames.filter(
      (spare) =>
        spare.civilization() === null &&
        ownNames.some((cityName) => sameName(cityName.name(), spare.name()))
    )
  );

  // More names for civilizations the game has from elsewhere (Babylon's own, now Sumer's have left it).
  extraCityNames
    .filter(([CivilizationType]) =>
      game.civilizations.includes(CivilizationType)
    )
    .forEach(([CivilizationType, cityNames]) =>
      cityNames
        .filter(
          (name) =>
            game.cityNames.filter((cityName) => sameName(cityName.name(), name))
              .length === 0
        )
        .forEach((name) =>
          game.cityNames.register(new CityName(name, CivilizationType))
        )
    );

  [...attitudes, ...rosterAttitudes, ...gameLeaderAttitudes]
    .filter(([LeaderType]) => leaders.includes(LeaderType))
    .forEach(([LeaderType, ...traits]) =>
      traits.forEach((TraitType) =>
        game.traits.register(new TraitType(LeaderType))
      )
    );

  return added;
};

export default register;
