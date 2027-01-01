"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.earthStartPlaces = void 0;
const Civilizations_1 = require("@civ-clone/civilizations/Civilizations");
const Afghan_1 = __importDefault(require("@civ-clone/base-civilizations/Afghan/Afghan"));
const Argentine_1 = __importDefault(require("@civ-clone/base-civilizations/Argentine/Argentine"));
const Belgian_1 = __importDefault(require("@civ-clone/base-civilizations/Belgian/Belgian"));
const Bulgarian_1 = __importDefault(require("@civ-clone/base-civilizations/Bulgarian/Bulgarian"));
const Canadian_1 = __importDefault(require("@civ-clone/base-civilizations/Canadian/Canadian"));
const Colombian_1 = __importDefault(require("@civ-clone/base-civilizations/Colombian/Colombian"));
const Czech_1 = __importDefault(require("@civ-clone/base-civilizations/Czech/Czech"));
const Danish_1 = __importDefault(require("@civ-clone/base-civilizations/Danish/Danish"));
const Finnish_1 = __importDefault(require("@civ-clone/base-civilizations/Finnish/Finnish"));
const Hungarian_1 = __importDefault(require("@civ-clone/base-civilizations/Hungarian/Hungarian"));
const Irish_1 = __importDefault(require("@civ-clone/base-civilizations/Irish/Irish"));
const Kazakh_1 = __importDefault(require("@civ-clone/base-civilizations/Kazakh/Kazakh"));
const Latvian_1 = __importDefault(require("@civ-clone/base-civilizations/Latvian/Latvian"));
const Lithuanian_1 = __importDefault(require("@civ-clone/base-civilizations/Lithuanian/Lithuanian"));
const Malagasy_1 = __importDefault(require("@civ-clone/base-civilizations/Malagasy/Malagasy"));
const Malay_1 = __importDefault(require("@civ-clone/base-civilizations/Malay/Malay"));
const Maori_1 = __importDefault(require("@civ-clone/base-civilizations/Maori/Maori"));
const Moroccan_1 = __importDefault(require("@civ-clone/base-civilizations/Moroccan/Moroccan"));
const Nepalese_1 = __importDefault(require("@civ-clone/base-civilizations/Nepalese/Nepalese"));
const Panamanian_1 = __importDefault(require("@civ-clone/base-civilizations/Panamanian/Panamanian"));
const Polish_1 = __importDefault(require("@civ-clone/base-civilizations/Polish/Polish"));
const Portuguese_1 = __importDefault(require("@civ-clone/base-civilizations/Portuguese/Portuguese"));
const Romanian_1 = __importDefault(require("@civ-clone/base-civilizations/Romanian/Romanian"));
const Scottish_1 = __importDefault(require("@civ-clone/base-civilizations/Scottish/Scottish"));
const Serbian_1 = __importDefault(require("@civ-clone/base-civilizations/Serbian/Serbian"));
const Slovak_1 = __importDefault(require("@civ-clone/base-civilizations/Slovak/Slovak"));
const Somali_1 = __importDefault(require("@civ-clone/base-civilizations/Somali/Somali"));
const SouthAfrican_1 = __importDefault(require("@civ-clone/base-civilizations/SouthAfrican/SouthAfrican"));
const Sumerian_1 = __importDefault(require("@civ-clone/base-civilizations/Sumerian/Sumerian"));
const Tibetan_1 = __importDefault(require("@civ-clone/base-civilizations/Tibetan/Tibetan"));
const Timurid_1 = __importDefault(require("@civ-clone/base-civilizations/Timurid/Timurid"));
const Tuvan_1 = __importDefault(require("@civ-clone/base-civilizations/Tuvan/Tuvan"));
const Ukrainian_1 = __importDefault(require("@civ-clone/base-civilizations/Ukrainian/Ukrainian"));
const Yoruba_1 = __importDefault(require("@civ-clone/base-civilizations/Yoruba/Yoruba"));
const Arabian_1 = __importDefault(require("@civ-clone/base-civilizations/Arabian/Arabian"));
const Byzantine_1 = __importDefault(require("@civ-clone/base-civilizations/Byzantine/Byzantine"));
const Dutch_1 = __importDefault(require("@civ-clone/base-civilizations/Dutch/Dutch"));
const Hittite_1 = __importDefault(require("@civ-clone/base-civilizations/Hittite/Hittite"));
const Iroquois_1 = __importDefault(require("@civ-clone/base-civilizations/Iroquois/Iroquois"));
const Korean_1 = __importDefault(require("@civ-clone/base-civilizations/Korean/Korean"));
const Mayan_1 = __importDefault(require("@civ-clone/base-civilizations/Mayan/Mayan"));
const Ottoman_1 = __importDefault(require("@civ-clone/base-civilizations/Ottoman/Ottoman"));
const HolyRoman_1 = __importDefault(require("@civ-clone/base-civilizations/HolyRoman/HolyRoman"));
/**
 * Where each civilization Civilization II hasn't got starts on its Earth: its capital, the first of its city names, in
 *  degrees north and east. civ2-earth-generator finds the land for it on each of its maps. The order is the add-on's
 *  own (`catalogue`), and a start found earlier is kept clear of by the ones after it, so new ones go at the end.
 */
exports.earthStartPlaces = [
    // Cusco
    [Civilizations_1.Inca, -13.5, -72.0],
    // Rio de Janeiro
    [Civilizations_1.Brazilian, -22.9, -43.2],
    // Niani
    [Civilizations_1.Malian, 11.4, -8.4],
    // Mbanza Kongo
    [Civilizations_1.Kongo, -6.3, 14.2],
    // Addis Ababa
    [Civilizations_1.Ethiopian, 9.0, 38.7],
    // Angkor
    [Civilizations_1.Khmer, 13.4, 103.9],
    // Majapahit
    [Civilizations_1.Indonesian, -7.6, 112.4],
    // Canberra
    [Civilizations_1.Australian, -35.3, 149.1],
    // Anadyr
    [Civilizations_1.Chukchi, 64.7, 177.5],
    // Belgrade
    [Serbian_1.default, 44.8, 20.5],
    // Bogotá
    [Colombian_1.default, 4.7, -74.1],
    // Bratislava
    [Slovak_1.default, 48.1, 17.1],
    // Brussels
    [Belgian_1.default, 50.8, 4.4],
    // Bucharest
    [Romanian_1.default, 44.4, 26.1],
    // Buenos Aires
    [Argentine_1.default, -34.6, -58.4],
    // Kabul
    [Afghan_1.default, 34.5, 69.2],
    // Kyiv
    [Ukrainian_1.default, 50.5, 30.5],
    // Kyzyl
    [Tuvan_1.default, 51.7, 94.4],
    // Prague
    [Czech_1.default, 50.1, 14.4],
    // Warsaw
    [Polish_1.default, 52.2, 21.0],
    // Cape Town
    [SouthAfrican_1.default, -33.9, 18.4],
    // Mogadishu
    [Somali_1.default, 2.0, 45.3],
    // Panama City
    [Panamanian_1.default, 9.0, -79.5],
    // Riga
    [Latvian_1.default, 56.9, 24.1],
    // Ur
    [Sumerian_1.default, 31.0, 46.1],
    // Ottawa
    [Canadian_1.default, 45.4, -75.7],
    // Ngāruawāhia
    [Maori_1.default, -37.7, 175.2],
    // Antananarivo
    [Malagasy_1.default, -18.9, 47.5],
    // Malacca
    [Malay_1.default, 2.2, 102.2],
    // Samarkand
    [Timurid_1.default, 39.7, 67.0],
    // Vilnius
    [Lithuanian_1.default, 54.7, 25.3],
    // Marrakech
    [Moroccan_1.default, 31.6, -8.0],
    // Turkistan
    [Kazakh_1.default, 43.3, 68.3],
    // Budapest
    [Hungarian_1.default, 47.5, 19.0],
    // Sofia
    [Bulgarian_1.default, 42.7, 23.3],
    // Edinburgh
    [Scottish_1.default, 55.9, -3.2],
    // Ife
    [Yoruba_1.default, 7.5, 4.6],
    // Kathmandu
    [Nepalese_1.default, 27.7, 85.3],
    // Lhasa
    [Tibetan_1.default, 29.7, 91.1],
    // Lisbon
    [Portuguese_1.default, 38.7, -9.1],
    // Copenhagen
    [Danish_1.default, 55.7, 12.6],
    // Dublin
    [Irish_1.default, 53.3, -6.3],
    // Helsinki
    [Finnish_1.default, 60.2, 24.9],
    // Mecca
    [Arabian_1.default, 21.4, 39.8],
    // Constantinople
    [Byzantine_1.default, 41.0, 29.0],
    // Amsterdam
    [Dutch_1.default, 52.4, 4.9],
    // Hattusa
    [Hittite_1.default, 40.0, 34.6],
    // Onondaga
    [Iroquois_1.default, 42.9, -76.1],
    // Seoul
    [Korean_1.default, 37.6, 127.0],
    // Tikal
    [Mayan_1.default, 17.2, -89.6],
    // Istanbul
    [Ottoman_1.default, 41.0, 29.0],
    // Aachen
    [HolyRoman_1.default, 50.8, 6.1],
];
exports.default = exports.earthStartPlaces;
//# sourceMappingURL=earthStartPlaces.js.map