import {
  Australian,
  Brazilian,
  Chukchi,
  Ethiopian,
  Indonesian,
  Khmer,
  Kongo,
  Malian,
  Sioux,
} from '@civ-clone/civilizations/Civilizations';
import {
  CivilizationTrait,
  CultureGroup,
} from '@civ-clone/civ3/civilization/civilizationTable';
import {
  Communism,
  Democracy,
  Despotism,
  Fascism,
  Feudalism,
  Monarchy,
  Republic,
} from '@civ-clone/civ3/government/Governments';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Government from '@civ-clone/core-government/Government';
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
import Romanian from '@civ-clone/base-civilizations/Romanian/Romanian';
import Scottish from '@civ-clone/base-civilizations/Scottish/Scottish';
import Serbian from '@civ-clone/base-civilizations/Serbian/Serbian';
import Slovak from '@civ-clone/base-civilizations/Slovak/Slovak';
import Somali from '@civ-clone/base-civilizations/Somali/Somali';
import SouthAfrican from '@civ-clone/base-civilizations/SouthAfrican/SouthAfrican';
import Tibetan from '@civ-clone/base-civilizations/Tibetan/Tibetan';
import Timurid from '@civ-clone/base-civilizations/Timurid/Timurid';
import Tuvan from '@civ-clone/base-civilizations/Tuvan/Tuvan';
import Ukrainian from '@civ-clone/base-civilizations/Ukrainian/Ukrainian';
import Yoruba from '@civ-clone/base-civilizations/Yoruba/Yoruba';
import HolyRoman from '@civ-clone/base-civilizations/HolyRoman/HolyRoman';

/**
 * What Civilization III's rules say of each of their own civilizations, for those they haven't got: the two things it's
 *  good at, the government its computer player likes to see others have and the one it can't abide in them, and its
 *  culture group. No game says any of this of them, so it's drawn from each one's history and leaders. There are only the
 *  original's five groups: Africa's are with the Middle East's, as the Zulus are, and the Maori are with Asia's.
 */
export const profiles: [
  typeof Civilization,
  [CivilizationTrait, CivilizationTrait],
  favours: typeof Government,
  shuns: typeof Government,
  CultureGroup
][] = [
  [Sioux, ['militaristic', 'expansionist'], Republic, Monarchy, 'american'],
  [Brazilian, ['religious', 'agricultural'], Monarchy, Despotism, 'american'],
  [Malian, ['commercial', 'religious'], Monarchy, Communism, 'middle-eastern'],
  [Kongo, ['commercial', 'agricultural'], Monarchy, Fascism, 'middle-eastern'],
  [
    Ethiopian,
    ['militaristic', 'religious'],
    Monarchy,
    Communism,
    'middle-eastern',
  ],
  [Khmer, ['industrious', 'religious'], Monarchy, Communism, 'asian'],
  [Indonesian, ['commercial', 'seafaring'], Monarchy, Fascism, 'asian'],
  [Australian, ['agricultural', 'scientific'], Democracy, Fascism, 'european'],
  [Chukchi, ['militaristic', 'seafaring'], Republic, Monarchy, 'asian'],
  [Serbian, ['militaristic', 'religious'], Monarchy, Fascism, 'european'],
  [Colombian, ['commercial', 'agricultural'], Republic, Monarchy, 'american'],
  [Slovak, ['industrious', 'agricultural'], Republic, Despotism, 'european'],
  [Belgian, ['industrious', 'commercial'], Monarchy, Fascism, 'european'],
  [Romanian, ['militaristic', 'agricultural'], Monarchy, Communism, 'european'],
  [Argentine, ['expansionist', 'agricultural'], Republic, Monarchy, 'american'],
  [
    Afghan,
    ['militaristic', 'commercial'],
    Feudalism,
    Communism,
    'middle-eastern',
  ],
  [Ukrainian, ['religious', 'agricultural'], Democracy, Communism, 'european'],
  [Tuvan, ['expansionist', 'religious'], Republic, Despotism, 'asian'],
  [Czech, ['industrious', 'scientific'], Democracy, Fascism, 'european'],
  [Polish, ['militaristic', 'scientific'], Republic, Despotism, 'european'],
  [
    SouthAfrican,
    ['industrious', 'commercial'],
    Democracy,
    Fascism,
    'middle-eastern',
  ],
  [
    Somali,
    ['expansionist', 'commercial'],
    Republic,
    Communism,
    'middle-eastern',
  ],
  [Panamanian, ['industrious', 'seafaring'], Democracy, Despotism, 'american'],
  [Latvian, ['agricultural', 'seafaring'], Republic, Communism, 'european'],
  [Canadian, ['expansionist', 'industrious'], Democracy, Fascism, 'american'],
  [Maori, ['militaristic', 'seafaring'], Monarchy, Fascism, 'asian'],
  [
    Malagasy,
    ['agricultural', 'seafaring'],
    Monarchy,
    Fascism,
    'middle-eastern',
  ],
  [Malay, ['commercial', 'seafaring'], Monarchy, Communism, 'asian'],
  [
    Timurid,
    ['militaristic', 'scientific'],
    Monarchy,
    Democracy,
    'middle-eastern',
  ],
  [
    Lithuanian,
    ['militaristic', 'expansionist'],
    Monarchy,
    Communism,
    'european',
  ],
  [
    Moroccan,
    ['commercial', 'religious'],
    Monarchy,
    Communism,
    'middle-eastern',
  ],
  [Kazakh, ['expansionist', 'commercial'], Monarchy, Communism, 'asian'],
  [Hungarian, ['militaristic', 'scientific'], Monarchy, Communism, 'european'],
  [Bulgarian, ['religious', 'scientific'], Monarchy, Fascism, 'european'],
  [Scottish, ['commercial', 'scientific'], Monarchy, Despotism, 'european'],
  [Yoruba, ['industrious', 'religious'], Monarchy, Fascism, 'middle-eastern'],
  [Nepalese, ['militaristic', 'religious'], Monarchy, Despotism, 'asian'],
  [Tibetan, ['religious', 'scientific'], Monarchy, Communism, 'asian'],
  [Danish, ['commercial', 'seafaring'], Monarchy, Fascism, 'european'],
  [Irish, ['religious', 'agricultural'], Republic, Fascism, 'european'],
  [Finnish, ['scientific', 'agricultural'], Democracy, Communism, 'european'],
  [HolyRoman, ['militaristic', 'religious'], Monarchy, Republic, 'european'],
];

export default profiles;
