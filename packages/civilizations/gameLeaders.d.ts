import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import { AttitudeTrait } from './attitudes';
/**
 * The leaders of civilizations every game's rules have, which the add-on itself never brings (`catalogue`): those their
 *  own packages have, as no game's rules have them all, then base-civilizations' extra leaders. `register` gives a game
 *  the ones it lacks. New ones go at the end, as a random draw picks in this order.
 */
export declare const gameLeaders: [typeof Civilization, (typeof Leader)[]][];
/**
 * Their attitudes (`attitudes`), for a game whose rules haven't that leader: Civilization's own for its leaders, Civilization II's
 *  for Catherine the Great, and the others' from how each ruled.
 */
export declare const gameLeaderAttitudes: [
  typeof Leader,
  AttitudeTrait,
  AttitudeTrait,
  AttitudeTrait
][];
export default gameLeaders;
