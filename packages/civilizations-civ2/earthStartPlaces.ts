import {
  Inca,
  Brazilian,
  Malian,
  Kongo,
  Ethiopian,
  Khmer,
  Indonesian,
  Australian,
  Chukchi,
} from '@civ-clone/civilizations/Civilizations';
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
import Civilization from '@civ-clone/core-civilization/Civilization';

/**
 * Where each civilization Civilization II hasn't got starts on its Earth: its capital, the first of its city names, in
 *  degrees north and east. civ2-earth-generator finds the land for it on each of its maps. The order is the add-on's
 *  own (`catalogue`), and a start found earlier is kept clear of by the ones after it, so new ones go at the end.
 */
export const earthStartPlaces: [
  CivilizationType: typeof Civilization,
  latitude: number,
  longitude: number
][] = [
  // Cusco
  [Inca, -13.5, -72.0],
  // Rio de Janeiro
  [Brazilian, -22.9, -43.2],
  // Niani
  [Malian, 11.4, -8.4],
  // Mbanza Kongo
  [Kongo, -6.3, 14.2],
  // Addis Ababa
  [Ethiopian, 9.0, 38.7],
  // Angkor
  [Khmer, 13.4, 103.9],
  // Majapahit
  [Indonesian, -7.6, 112.4],
  // Canberra
  [Australian, -35.3, 149.1],
  // Anadyr
  [Chukchi, 64.7, 177.5],
  // Belgrade
  [Serbian, 44.8, 20.5],
  // Bogotá
  [Colombian, 4.7, -74.1],
  // Bratislava
  [Slovak, 48.1, 17.1],
  // Brussels
  [Belgian, 50.8, 4.4],
  // Bucharest
  [Romanian, 44.4, 26.1],
  // Buenos Aires
  [Argentine, -34.6, -58.4],
  // Kabul
  [Afghan, 34.5, 69.2],
  // Kyiv
  [Ukrainian, 50.5, 30.5],
  // Kyzyl
  [Tuvan, 51.7, 94.4],
  // Prague
  [Czech, 50.1, 14.4],
  // Warsaw
  [Polish, 52.2, 21.0],
  // Cape Town
  [SouthAfrican, -33.9, 18.4],
  // Mogadishu
  [Somali, 2.0, 45.3],
  // Panama City
  [Panamanian, 9.0, -79.5],
  // Riga
  [Latvian, 56.9, 24.1],
  // Ur
  [Sumerian, 31.0, 46.1],
  // Ottawa
  [Canadian, 45.4, -75.7],
  // Ngāruawāhia
  [Maori, -37.7, 175.2],
  // Antananarivo
  [Malagasy, -18.9, 47.5],
  // Malacca
  [Malay, 2.2, 102.2],
  // Samarkand
  [Timurid, 39.7, 67.0],
  // Vilnius
  [Lithuanian, 54.7, 25.3],
  // Marrakech
  [Moroccan, 31.6, -8.0],
  // Turkistan
  [Kazakh, 43.3, 68.3],
  // Budapest
  [Hungarian, 47.5, 19.0],
  // Sofia
  [Bulgarian, 42.7, 23.3],
  // Edinburgh
  [Scottish, 55.9, -3.2],
  // Ife
  [Yoruba, 7.5, 4.6],
  // Kathmandu
  [Nepalese, 27.7, 85.3],
  // Lhasa
  [Tibetan, 29.7, 91.1],
  // Lisbon
  [Portuguese, 38.7, -9.1],
  // Copenhagen
  [Danish, 55.7, 12.6],
  // Dublin
  [Irish, 53.3, -6.3],
  // Helsinki
  [Finnish, 60.2, 24.9],
  // Mecca
  [Arabian, 21.4, 39.8],
  // Constantinople
  [Byzantine, 41.0, 29.0],
  // Amsterdam
  [Dutch, 52.4, 4.9],
  // Hattusa
  [Hittite, 40.0, 34.6],
  // Onondaga
  [Iroquois, 42.9, -76.1],
  // Seoul
  [Korean, 37.6, 127.0],
  // Tikal
  [Mayan, 17.2, -89.6],
  // Istanbul
  [Ottoman, 41.0, 29.0],
  // Aachen
  [HolyRoman, 50.8, 6.1],
];

export default earthStartPlaces;
