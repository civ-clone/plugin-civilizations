import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
/** `leaders`, followed by base-civilizations' extra leaders for `CivilizationType`, if it has any. */
export declare const withExtraLeaders: ([CivilizationType, leaders]: [
  typeof Civilization,
  (typeof Leader)[]
]) => [typeof Civilization, (typeof Leader)[]];
export default withExtraLeaders;
