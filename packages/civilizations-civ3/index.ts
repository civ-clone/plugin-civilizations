import {
  Alphabet,
  BronzeWorking,
  CeremonialBurial,
  Masonry,
  Pottery,
  WarriorCode,
} from '@civ-clone/civ3/science/Advances';
import {
  CivilizationTrait,
  addCivilizations,
} from '@civ-clone/civ3/civilization/civilizationTable';
import Advance from '@civ-clone/core-science/Advance';
import Civilization from '@civ-clone/core-civilization/Civilization';
import added from '@civ-clone/civilizations/added';
import profiles from './profiles';

/** What being good at something teaches a civilization, before the game begins. */
const taught: Record<CivilizationTrait, typeof Advance> = {
  agricultural: Pottery,
  commercial: Alphabet,
  expansionist: Pottery,
  industrious: Masonry,
  militaristic: WarriorCode,
  religious: CeremonialBurial,
  scientific: BronzeWorking,
  seafaring: Alphabet,
};

/**
 * The two advances a civilization good at `traits` starts with, as the rules' own do. Two that would teach the same are
 *  taught another besides: Expansionist and Agricultural (the Incas) Masonry, and Commercial and Seafaring (the English)
 *  Pottery.
 */
export const startingAdvances = ([one, other]: [
  CivilizationTrait,
  CivilizationTrait
]): (typeof Advance)[] =>
  taught[one] !== taught[other]
    ? [taught[one], taught[other]]
    : [taught[one], taught[one] === Pottery ? Masonry : Pottery];

/**
 * Tells Civilization III's rules what they need to know of each civilization the add-on brought. How ready each is to
 *  fight is its leaders' business, whose attitudes are the add-on's. None has a unit of its own, so a golden age comes to
 *  them only from Wonders.
 */
export const register = (
  civilizations: (typeof Civilization)[] = added
): void =>
  addCivilizations(
    profiles
      .filter(([civilization]) => civilizations.includes(civilization))
      .map(([civilization, traits, favours, shuns, cultureGroup]) => ({
        civilization,
        traits,
        advances: startingAdvances(traits),
        favours,
        shuns,
        cultureGroup,
      }))
  );

// The plugin loader imports this for its side effects, after the add-on.
register();

export default register;
