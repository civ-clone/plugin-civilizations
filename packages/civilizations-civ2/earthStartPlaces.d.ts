import Civilization from '@civ-clone/core-civilization/Civilization';
/**
 * Where each civilization Civilization II hasn't got starts on its Earth: its capital, the first of its city names, in
 *  degrees north and east. civ2-earth-generator finds the land for it on each of its maps. The order is the add-on's
 *  own (`catalogue`), and a start found earlier is kept clear of by the ones after it, so new ones go at the end.
 */
export declare const earthStartPlaces: [
  CivilizationType: typeof Civilization,
  latitude: number,
  longitude: number
][];
export default earthStartPlaces;
