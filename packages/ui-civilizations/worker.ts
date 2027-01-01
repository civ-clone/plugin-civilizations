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
import Afghan from '@civ-clone/base-civilizations/Afghan/Afghan';
import Argentine from '@civ-clone/base-civilizations/Argentine/Argentine';
import Belgian from '@civ-clone/base-civilizations/Belgian/Belgian';
import Bulgarian from '@civ-clone/base-civilizations/Bulgarian/Bulgarian';
import Canadian from '@civ-clone/base-civilizations/Canadian/Canadian';
import Colombian from '@civ-clone/base-civilizations/Colombian/Colombian';
import Czech from '@civ-clone/base-civilizations/Czech/Czech';
import Danish from '@civ-clone/base-civilizations/Danish/Danish';
import Finnish from '@civ-clone/base-civilizations/Finnish/Finnish';
import Hungarian from '@civ-clone/base-civilizations/Hungarian/Hungarian';
import Irish from '@civ-clone/base-civilizations/Irish/Irish';
import Kazakh from '@civ-clone/base-civilizations/Kazakh/Kazakh';
import Latvian from '@civ-clone/base-civilizations/Latvian/Latvian';
import Lithuanian from '@civ-clone/base-civilizations/Lithuanian/Lithuanian';
import Malagasy from '@civ-clone/base-civilizations/Malagasy/Malagasy';
import Malay from '@civ-clone/base-civilizations/Malay/Malay';
import Maori from '@civ-clone/base-civilizations/Maori/Maori';
import Moroccan from '@civ-clone/base-civilizations/Moroccan/Moroccan';
import Nepalese from '@civ-clone/base-civilizations/Nepalese/Nepalese';
import Panamanian from '@civ-clone/base-civilizations/Panamanian/Panamanian';
import Polish from '@civ-clone/base-civilizations/Polish/Polish';
import Portuguese from '@civ-clone/base-civilizations/Portuguese/Portuguese';
import Romanian from '@civ-clone/base-civilizations/Romanian/Romanian';
import Scottish from '@civ-clone/base-civilizations/Scottish/Scottish';
import Serbian from '@civ-clone/base-civilizations/Serbian/Serbian';
import Slovak from '@civ-clone/base-civilizations/Slovak/Slovak';
import Somali from '@civ-clone/base-civilizations/Somali/Somali';
import SouthAfrican from '@civ-clone/base-civilizations/SouthAfrican/SouthAfrican';
import Sumerian from '@civ-clone/base-civilizations/Sumerian/Sumerian';
import Tibetan from '@civ-clone/base-civilizations/Tibetan/Tibetan';
import Timurid from '@civ-clone/base-civilizations/Timurid/Timurid';
import Tuvan from '@civ-clone/base-civilizations/Tuvan/Tuvan';
import Ukrainian from '@civ-clone/base-civilizations/Ukrainian/Ukrainian';
import Yoruba from '@civ-clone/base-civilizations/Yoruba/Yoruba';
import Arabian from '@civ-clone/base-civilizations/Arabian/Arabian';
import Byzantine from '@civ-clone/base-civilizations/Byzantine/Byzantine';
import Dutch from '@civ-clone/base-civilizations/Dutch/Dutch';
import Hittite from '@civ-clone/base-civilizations/Hittite/Hittite';
import Iroquois from '@civ-clone/base-civilizations/Iroquois/Iroquois';
import Korean from '@civ-clone/base-civilizations/Korean/Korean';
import Mayan from '@civ-clone/base-civilizations/Mayan/Mayan';
import Ottoman from '@civ-clone/base-civilizations/Ottoman/Ottoman';
import HolyRoman from '@civ-clone/base-civilizations/HolyRoman/HolyRoman';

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
  [Serbian, 'stone'],
  [Colombian, 'stone'],
  [Slovak, 'timber'],
  [Belgian, 'stone'],
  [Romanian, 'stone'],
  [Argentine, 'stone'],
  [Afghan, 'earthen'],
  [Ukrainian, 'timber'],
  [Tuvan, 'timber'],
  [Czech, 'stone'],
  [Polish, 'timber'],
  [SouthAfrican, 'stone'],
  [Somali, 'earthen'],
  [Panamanian, 'stone'],
  [Latvian, 'timber'],
  [Sumerian, 'earthen'],
  [Canadian, 'timber'],
  [Maori, 'timber'],
  [Malagasy, 'earthen'],
  [Malay, 'eastern'],
  [Timurid, 'earthen'],
  [Lithuanian, 'timber'],
  [Moroccan, 'earthen'],
  [Kazakh, 'earthen'],
  [Hungarian, 'stone'],
  [Bulgarian, 'stone'],
  [Scottish, 'stone'],
  [Yoruba, 'earthen'],
  [Nepalese, 'eastern'],
  [Tibetan, 'eastern'],
  [Portuguese, 'stone'],
  [Danish, 'timber'],
  [Irish, 'stone'],
  [Finnish, 'timber'],
  [Arabian, 'stone'],
  [Byzantine, 'stone'],
  [Dutch, 'timber'],
  [Hittite, 'earthen'],
  [Iroquois, 'earthen'],
  [Korean, 'eastern'],
  [Mayan, 'earthen'],
  [Ottoman, 'stone'],
  [HolyRoman, 'timber'],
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
