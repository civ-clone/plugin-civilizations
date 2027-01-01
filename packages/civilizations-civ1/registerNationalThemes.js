"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerNationalThemes = exports.borrowedThemes = void 0;
const Civilizations_1 = require("@civ-clone/civ1-civilization/Civilizations");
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
const AttributeRegistry_1 = require("@civ-clone/core-civilization/AttributeRegistry");
const Civilizations_2 = require("@civ-clone/civilizations/Civilizations");
const added_1 = __importDefault(require("@civ-clone/civilizations/added"));
const Attribute_1 = __importDefault(require("@civ-clone/core-civilization/Attribute"));
const registerNationalThemes_1 = require("@civ-clone/civ1-civilization/registerNationalThemes");
/**
 * Civ1's music has a national theme only for its own 14 civilizations, so until these have themes of their own
 *  (civ-clone/web-renderer#801), each borrows one of theirs.
 */
exports.borrowedThemes = new Map([
    [Civilizations_2.Australian, Civilizations_1.English],
    [Civilizations_2.Brazilian, Civilizations_1.Greek],
    [Civilizations_2.Chukchi, Civilizations_1.Aztec],
    [Civilizations_2.Ethiopian, Civilizations_1.Mongol],
    [Civilizations_2.Inca, Civilizations_1.Aztec],
    [Civilizations_2.Indonesian, Civilizations_1.Babylonian],
    [Civilizations_2.Japanese, Civilizations_1.Chinese],
    [Civilizations_2.Khmer, Civilizations_1.Indian],
    [Civilizations_2.Kongo, Civilizations_1.Mongol],
    [Civilizations_2.Malian, Civilizations_1.Roman],
    [Civilizations_2.Sioux, Civilizations_1.Egyptian],
    [Civilizations_2.Viking, Civilizations_1.Russian],
    [Civilizations_2.Carthaginian, Civilizations_1.Egyptian],
    [Civilizations_2.Celtic, Civilizations_1.English],
    [Civilizations_2.Persian, Civilizations_1.Babylonian],
    [Civilizations_2.Spanish, Civilizations_1.Roman],
    [Serbian_1.default, Civilizations_1.Russian],
    [Colombian_1.default, Civilizations_1.Aztec],
    [Slovak_1.default, Civilizations_1.German],
    [Belgian_1.default, Civilizations_1.French],
    [Romanian_1.default, Civilizations_1.Russian],
    [Argentine_1.default, Civilizations_1.Roman],
    [Afghan_1.default, Civilizations_1.Mongol],
    [Ukrainian_1.default, Civilizations_1.Russian],
    [Tuvan_1.default, Civilizations_1.Mongol],
    [Czech_1.default, Civilizations_1.German],
    [Polish_1.default, Civilizations_1.German],
    [SouthAfrican_1.default, Civilizations_1.English],
    [Somali_1.default, Civilizations_1.Egyptian],
    [Panamanian_1.default, Civilizations_1.Aztec],
    [Latvian_1.default, Civilizations_1.Russian],
    [Sumerian_1.default, Civilizations_1.Babylonian],
    [Canadian_1.default, Civilizations_1.English],
    [Maori_1.default, Civilizations_1.Zulu],
    [Malagasy_1.default, Civilizations_1.Zulu],
    [Malay_1.default, Civilizations_1.Indian],
    [Timurid_1.default, Civilizations_1.Mongol],
    [Lithuanian_1.default, Civilizations_1.German],
    [Moroccan_1.default, Civilizations_1.Egyptian],
    [Kazakh_1.default, Civilizations_1.Mongol],
    [Hungarian_1.default, Civilizations_1.German],
    [Bulgarian_1.default, Civilizations_1.Russian],
    [Scottish_1.default, Civilizations_1.English],
    [Yoruba_1.default, Civilizations_1.Zulu],
    [Nepalese_1.default, Civilizations_1.Indian],
    [Tibetan_1.default, Civilizations_1.Chinese],
    [Portuguese_1.default, Civilizations_1.Roman],
    [Danish_1.default, Civilizations_1.German],
    [Irish_1.default, Civilizations_1.English],
    [Finnish_1.default, Civilizations_1.Russian],
    [Arabian_1.default, Civilizations_1.Egyptian],
    [Byzantine_1.default, Civilizations_1.Greek],
    [Dutch_1.default, Civilizations_1.English],
    [Hittite_1.default, Civilizations_1.Babylonian],
    [Iroquois_1.default, Civilizations_1.Aztec],
    [Korean_1.default, Civilizations_1.Chinese],
    [Mayan_1.default, Civilizations_1.Aztec],
    [Ottoman_1.default, Civilizations_1.Babylonian],
    [HolyRoman_1.default, Civilizations_1.German],
]);
/** A national theme for each of `civilizations`, the add-on's that the game didn't have. */
const registerNationalThemes = (attributeRegistry = AttributeRegistry_1.instance, civilizations = added_1.default) => [...exports.borrowedThemes]
    .filter(([CivilizationType]) => civilizations.includes(CivilizationType))
    .forEach(([CivilizationType, Lender]) => attributeRegistry.register(new Attribute_1.default(CivilizationType, 'nationalTheme', registerNationalThemes_1.nationalThemes.get(Lender))));
exports.registerNationalThemes = registerNationalThemes;
exports.default = exports.registerNationalThemes;
//# sourceMappingURL=registerNationalThemes.js.map