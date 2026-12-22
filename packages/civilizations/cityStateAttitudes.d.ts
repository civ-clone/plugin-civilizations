import { AttitudeTrait } from './attitudes';
import Leader from '@civ-clone/core-civilization/Leader';
/**
 * The attitudes of the city states' leaders, as `rosterAttitudes` has the civilizations'. With one city to look after,
 *  most improve what they have.
 */
export declare const cityStateAttitudes: [
  typeof Leader,
  AttitudeTrait,
  AttitudeTrait,
  AttitudeTrait
][];
export default cityStateAttitudes;
