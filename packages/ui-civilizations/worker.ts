import {
  Australian,
  Brazilian,
  Carthaginian,
  Celtic,
  Chukchi,
  Ethiopian,
  Inca,
  Indonesian,
  Japanese,
  Khmer,
  Kongo,
  Malian,
  Persian,
  Sioux,
  Spanish,
  Viking,
} from '@civ-clone/civilizations/Civilizations';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';
import Attribute from '@civ-clone/core-civilization/Attribute';
import type { BuildingStyle } from '@civ-clone/ui-worker-client/workerRules';
import type Civilization from '@civ-clone/core-civilization/Civilization';
import added from '@civ-clone/civilizations/added';

/**
 * The tradition each civilization's buildings are built in, for the 3D map (`BuildingStyle`): as Civilization II draws
 *  those it has (Japanese, Viking, Sioux, Carthaginian, Celtic, Persian, Spanish), the others by where they are.
 */
export const buildingStyles: readonly [typeof Civilization, BuildingStyle][] = [
  [Ethiopian, 'earthen'],
  [Inca, 'earthen'],
  [Kongo, 'earthen'],
  [Malian, 'earthen'],
  [Sioux, 'earthen'],
  [Brazilian, 'stone'],
  [Indonesian, 'eastern'],
  [Japanese, 'eastern'],
  [Khmer, 'eastern'],
  [Australian, 'timber'],
  [Chukchi, 'timber'],
  [Viking, 'timber'],
  [Celtic, 'earthen'],
  [Persian, 'earthen'],
  [Carthaginian, 'stone'],
  [Spanish, 'timber'],
];

// The Civilizations add-on's worker part, after the game's worker rules: each civilization it brought gets its
//  `buildingStyle` attribute, which the 3D map reads with its other attributes. One the game's rules have is drawn as
//  those rules say.
buildingStyles
  .filter(([CivilizationType]) => added.includes(CivilizationType))
  .forEach(([CivilizationType, style]) =>
    attributeRegistryInstance.register(
      new Attribute(CivilizationType, 'buildingStyle', style)
    )
  );
