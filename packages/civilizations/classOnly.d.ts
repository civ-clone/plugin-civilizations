import Civilization from '@civ-clone/core-civilization/Civilization';
/**
 * The civilizations whose packages register nothing as they're imported, only exporting their attributes (people,
 *  nation and colours) and city names, the capital first: `register` registers them for each one the game lacks, as
 *  civ2-civilization does for its own. base-civilizations' are all such.
 */
export declare const classOnly: [
  typeof Civilization,
  {
    [name: string]: unknown;
  },
  string[]
][];
export default classOnly;
