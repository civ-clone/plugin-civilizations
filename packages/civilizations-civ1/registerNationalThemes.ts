import {
  Aztec,
  Babylonian,
  Chinese,
  Egyptian,
  English,
  French,
  German,
  Greek,
  Indian,
  Mongol,
  Roman,
  Russian,
  Zulu,
} from '@civ-clone/civ1-civilization/Civilizations';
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

import {
  AttributeRegistry,
  instance as attributeRegistryInstance,
} from '@civ-clone/core-civilization/AttributeRegistry';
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
import added from '@civ-clone/civilizations/added';
import Attribute from '@civ-clone/core-civilization/Attribute';
import Civilization from '@civ-clone/core-civilization/Civilization';
import { nationalThemes } from '@civ-clone/civ1-civilization/registerNationalThemes';

/**
 * Civ1's music has a national theme only for its own 14 civilizations, so until these have themes of their own
 *  (civ-clone/web-renderer#801), each borrows one of theirs.
 */
export const borrowedThemes: Map<typeof Civilization, typeof Civilization> =
  new Map<typeof Civilization, typeof Civilization>([
    [Australian, English],
    [Brazilian, Greek],
    [Chukchi, Aztec],
    [Ethiopian, Mongol],
    [Inca, Aztec],
    [Indonesian, Babylonian],
    [Japanese, Chinese],
    [Khmer, Indian],
    [Kongo, Mongol],
    [Malian, Roman],
    [Sioux, Egyptian],
    [Viking, Russian],
    [Carthaginian, Egyptian],
    [Celtic, English],
    [Persian, Babylonian],
    [Spanish, Roman],
    [Serbian, Russian],
    [Colombian, Aztec],
    [Slovak, German],
    [Belgian, French],
    [Romanian, Russian],
    [Argentine, Roman],
    [Afghan, Mongol],
    [Ukrainian, Russian],
    [Tuvan, Mongol],
    [Czech, German],
    [Polish, German],
    [SouthAfrican, English],
    [Somali, Egyptian],
    [Panamanian, Aztec],
    [Latvian, Russian],
    [Sumerian, Babylonian],
    [Canadian, English],
    [Maori, Zulu],
    [Malagasy, Zulu],
    [Malay, Indian],
    [Timurid, Mongol],
    [Lithuanian, German],
    [Moroccan, Egyptian],
    [Kazakh, Mongol],
    [Hungarian, German],
    [Bulgarian, Russian],
    [Scottish, English],
    [Yoruba, Zulu],
    [Nepalese, Indian],
    [Tibetan, Chinese],
    [Portuguese, Roman],
    [Danish, German],
    [Irish, English],
    [Finnish, Russian],
    [Arabian, Egyptian],
    [Byzantine, Greek],
    [Dutch, English],
    [Hittite, Babylonian],
    [Iroquois, Aztec],
    [Korean, Chinese],
    [Mayan, Aztec],
    [Ottoman, Babylonian],
    [HolyRoman, German],
  ]);

/** A national theme for each of `civilizations`, the add-on's that the game didn't have. */
export const registerNationalThemes: (
  attributeRegistry?: AttributeRegistry,
  civilizations?: (typeof Civilization)[]
) => void = (
  attributeRegistry: AttributeRegistry = attributeRegistryInstance,
  civilizations: (typeof Civilization)[] = added
): void =>
  [...borrowedThemes]
    .filter(([CivilizationType]) => civilizations.includes(CivilizationType))
    .forEach(([CivilizationType, Lender]) =>
      attributeRegistry.register(
        new Attribute(
          CivilizationType,
          'nationalTheme',
          nationalThemes.get(Lender)
        )
      )
    );

export default registerNationalThemes;
