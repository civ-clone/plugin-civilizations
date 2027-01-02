import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
/** What each civilization the add-on brings knows from the start, by its name in Civilization IV's own table. None has a unit or a building of its own. */
export declare const startingAdvances: [
  civilization: typeof Civilization,
  advances: [string, string]
][];
/** What each leader the rules haven't got is good at: of civilizations from the add-on, and of the rules' own. */
export declare const leaderTraits: [
  leader: typeof Leader,
  traits: [string, string]
][];
