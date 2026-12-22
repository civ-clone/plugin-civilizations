import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
/**
 * Every civilization the add-on can bring, with its leaders, in the order they're registered: a random draw picks from
 *  the registry in that order, so changing it changes which civilizations a seeded game gets. New ones go at the end,
 *  base-civilizations' last of all, in its order.
 */
export declare const catalogue: [typeof Civilization, (typeof Leader)[]][];
export default catalogue;
