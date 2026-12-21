import { AttributeRegistry } from '@civ-clone/core-civilization/AttributeRegistry';
import { CityNameRegistry } from '@civ-clone/core-civilization/CityNameRegistry';
import { CivilizationRegistry } from '@civ-clone/core-civilization/CivilizationRegistry';
import { LeaderRegistry } from '@civ-clone/core-civilization/LeaderRegistry';
import { TraitRegistry } from '@civ-clone/core-civilization/TraitRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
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
export declare const lacking: (
  civilizationRegistry?: CivilizationRegistry
) => (typeof Civilization)[];
/**
 * Each civilization the game's rules lack, its leaders and their attitudes, into `game`'s registries, in the
 *  catalogue's order, with the attributes and city names of those whose packages register none (`classOnly`), but
 *  for a city name the game has already. Returns the civilizations added, for the glue packages to give them what their rule set needs.
 */
export declare const register: (game?: Registries) => (typeof Civilization)[];
export default register;
