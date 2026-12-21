import Aggressive from '@civ-clone/base-leader-trait-aggression/Aggression/Aggressive';
import Civilized from '@civ-clone/base-leader-trait-militarism/Militarism/Civilized';
import Expansionist from '@civ-clone/base-leader-trait-development/Development/Expansionist';
import Friendly from '@civ-clone/base-leader-trait-aggression/Aggression/Friendly';
import Leader from '@civ-clone/core-civilization/Leader';
import Militaristic from '@civ-clone/base-leader-trait-militarism/Militarism/Militaristic';
import NormalAggression from '@civ-clone/base-leader-trait-aggression/Aggression/Normal';
import NormalDevelopment from '@civ-clone/base-leader-trait-development/Development/Normal';
import NormalMilitarism from '@civ-clone/base-leader-trait-militarism/Militarism/Normal';
import Perfectionist from '@civ-clone/base-leader-trait-development/Development/Perfectionist';
export type AttitudeTrait =
  | typeof Friendly
  | typeof NormalAggression
  | typeof Aggressive
  | typeof Perfectionist
  | typeof NormalDevelopment
  | typeof Expansionist
  | typeof Civilized
  | typeof NormalMilitarism
  | typeof Militaristic;
/**
 * Each leader's attitudes, on the three axes Civilization and Civilization II both give their leaders: aggression
 *  (Friendly to Aggressive), development (Perfectionist to Expansionist) and militarism (Militaristic to Civilized).
 *  Most of these leaders are in neither original game's lists, so they're drawn from how later Civilization games play
 *  them (civ-clone/web-renderer#466). Hannibal Barca, Brennus, Xerxes I and Isabella I have Civilization II's, from its
 *  leaders' attack, expand and civilize, and Philip II has Isabella's. Each rule set's personality rules act on them.
 */
export declare const attitudes: [
  typeof Leader,
  AttitudeTrait,
  AttitudeTrait,
  AttitudeTrait
][];
export default attitudes;
