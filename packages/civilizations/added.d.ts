import Civilization from '@civ-clone/core-civilization/Civilization';
/**
 * The civilizations the add-on brought to the default game, which its glue packages (`civilizations-civ1`, and the
 *  renderer's `ui-civilizations`) give what their rule set needs, and nothing else: one its rule set has is left to it.
 */
export declare const added: (typeof Civilization)[];
/** The city states it brought to the default game, which its glue packages need as well. */
export declare const addedCityStates: (typeof Civilization)[];
export default added;
