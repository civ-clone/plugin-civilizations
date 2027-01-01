import { AttributeRegistry } from '@civ-clone/core-civilization/AttributeRegistry';
import { CityNameRegistry } from '@civ-clone/core-civilization/CityNameRegistry';
import { CivilizationRegistry } from '@civ-clone/core-civilization/CivilizationRegistry';
import { LeaderRegistry } from '@civ-clone/core-civilization/LeaderRegistry';
import { TraitRegistry } from '@civ-clone/core-civilization/TraitRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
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
export declare const lacking: (
  civilizationRegistry?: CivilizationRegistry
) => (typeof Civilization)[];
/**
 * Whether `CivilizationType` may have the city name `name`: yes if no one has it, and yes if only Civilization's spare
 *  names have it, or a civilization base-civilizations moves it from (`cityNameMoves`: Kyzyl, which the Russian list
 *  has, is the Tuvans'), which then lose it, unless it is their capital. Otherwise it would name two cities, so no.
 *  Names differing only in case are one name, as the registry treats them.
 */
export declare const claimCityName: (
  cityNameRegistry: CityNameRegistry,
  name: string,
  CivilizationType: typeof Civilization
) => boolean;
/**
 * The leaders `game` hasn't got, of the civilizations it has: every one of those the add-on brought, and for one the
 *  rules have, any they lack (Peter the Great, beside Stalin), after the rules' own.
 */
export declare const lackingLeaders: (
  game: Pick<Registries, 'civilizations' | 'leaders'>
) => (typeof Leader)[];
/**
 * Each civilization the game's rules lack, into `game`'s registries, in the catalogue's order, with the attributes and
 *  city names of those whose packages register none (`classOnly`), but for a city name another civilization has
 *  (`claimCityName`); and the leaders it lacks, of those and of the rules' own (`lackingLeaders`), with their attitudes.
 *  Returns the civilizations added, for the glue packages to give them what their rule set needs.
 */
export declare const register: (game?: Registries) => (typeof Civilization)[];
export default register;
