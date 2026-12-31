import { CivilizationTrait } from '@civ-clone/civ3/civilization/civilizationTable';
import Advance from '@civ-clone/core-science/Advance';
import Civilization from '@civ-clone/core-civilization/Civilization';
/**
 * The two advances a civilization good at `traits` starts with, as the rules' own do. Two that would teach the same are
 *  taught another besides: Expansionist and Agricultural (the Incas) Masonry, and Commercial and Seafaring (the English)
 *  Pottery.
 */
export declare const startingAdvances: ([one, other]: [
  CivilizationTrait,
  CivilizationTrait
]) => (typeof Advance)[];
/**
 * Tells Civilization III's rules what they need to know of each civilization the add-on brought. How ready each is to
 *  fight is its leaders' business, whose attitudes are the add-on's. None has a unit of its own, so a golden age comes to
 *  them only from Wonders.
 */
export declare const register: (
  civilizations?: (typeof Civilization)[]
) => void;
export default register;
