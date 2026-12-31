import {
  CivilizationTrait,
  CultureGroup,
} from '@civ-clone/civ3/civilization/civilizationTable';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Government from '@civ-clone/core-government/Government';
/**
 * What Civilization III's rules say of each of their own civilizations, for those they haven't got: the two things it's
 *  good at, the government its computer player likes to see others have and the one it can't abide in them, and its
 *  culture group. No game says any of this of them, so it's drawn from each one's history and leaders. There are only the
 *  original's five groups: Africa's are with the Middle East's, as the Zulus are, and the Maori are with Asia's.
 */
export declare const profiles: [
  typeof Civilization,
  [CivilizationTrait, CivilizationTrait],
  favours: typeof Government,
  shuns: typeof Government,
  CultureGroup
][];
export default profiles;
