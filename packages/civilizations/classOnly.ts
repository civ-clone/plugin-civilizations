import { Carthaginian, Celtic, Persian, Spanish } from './Civilizations';
import Civilization from '@civ-clone/core-civilization/Civilization';
import { civilizations as roster } from '@civ-clone/base-civilizations/roster';
import carthaginianAttributes from '@civ-clone/base-civilization-carthaginian/attributes';
import carthaginianCityNames from '@civ-clone/base-civilization-carthaginian/cityNames';
import celticAttributes from '@civ-clone/base-civilization-celtic/attributes';
import celticCityNames from '@civ-clone/base-civilization-celtic/cityNames';
import persianAttributes from '@civ-clone/base-civilization-persian/attributes';
import persianCityNames from '@civ-clone/base-civilization-persian/cityNames';
import spanishAttributes from '@civ-clone/base-civilization-spanish/attributes';
import spanishCityNames from '@civ-clone/base-civilization-spanish/cityNames';

/**
 * The civilizations whose packages register nothing as they're imported, only exporting their attributes (people,
 *  nation and colours) and city names, the capital first: `register` registers them for each one the game lacks, as
 *  civ2-civilization does for its own. base-civilizations' are all such.
 */
export const classOnly: [
  typeof Civilization,
  { [name: string]: unknown },
  string[]
][] = [
  [Carthaginian, carthaginianAttributes, carthaginianCityNames],
  [Celtic, celticAttributes, celticCityNames],
  [Persian, persianAttributes, persianCityNames],
  [Spanish, spanishAttributes, spanishCityNames],
  ...roster.map(
    ([CivilizationType, , attributes, cityNames]): [
      typeof Civilization,
      { [name: string]: unknown },
      string[]
    ] => [CivilizationType, { ...attributes }, cityNames]
  ),
];

export default classOnly;
