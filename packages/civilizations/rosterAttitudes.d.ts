import { AttitudeTrait } from './attitudes';
import Leader from '@civ-clone/core-civilization/Leader';
/**
 * The attitudes of base-civilizations' leaders (its civilizations' and the extra leaders of other packages'), on the
 *  same three axes as `attitudes`, from how each ruled: conquerors Aggressive and Militaristic, builders and lawgivers
 *  Friendly, Perfectionist and Civilized, founders and colonisers Expansionist (civ-clone/web-renderer#2298).
 */
export declare const rosterAttitudes: [
  typeof Leader,
  AttitudeTrait,
  AttitudeTrait,
  AttitudeTrait
][];
export default rosterAttitudes;
