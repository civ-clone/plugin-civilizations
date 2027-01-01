"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.profiles = void 0;
const Civilizations_1 = require("@civ-clone/civilizations/Civilizations");
const Governments_1 = require("@civ-clone/civ3/government/Governments");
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
const Romanian_1 = __importDefault(require("@civ-clone/base-civilizations/Romanian/Romanian"));
const Scottish_1 = __importDefault(require("@civ-clone/base-civilizations/Scottish/Scottish"));
const Serbian_1 = __importDefault(require("@civ-clone/base-civilizations/Serbian/Serbian"));
const Slovak_1 = __importDefault(require("@civ-clone/base-civilizations/Slovak/Slovak"));
const Somali_1 = __importDefault(require("@civ-clone/base-civilizations/Somali/Somali"));
const SouthAfrican_1 = __importDefault(require("@civ-clone/base-civilizations/SouthAfrican/SouthAfrican"));
const Tibetan_1 = __importDefault(require("@civ-clone/base-civilizations/Tibetan/Tibetan"));
const Timurid_1 = __importDefault(require("@civ-clone/base-civilizations/Timurid/Timurid"));
const Tuvan_1 = __importDefault(require("@civ-clone/base-civilizations/Tuvan/Tuvan"));
const Ukrainian_1 = __importDefault(require("@civ-clone/base-civilizations/Ukrainian/Ukrainian"));
const Yoruba_1 = __importDefault(require("@civ-clone/base-civilizations/Yoruba/Yoruba"));
const HolyRoman_1 = __importDefault(require("@civ-clone/base-civilizations/HolyRoman/HolyRoman"));
/**
 * What Civilization III's rules say of each of their own civilizations, for those they haven't got: the two things it's
 *  good at, the government its computer player likes to see others have and the one it can't abide in them, and its
 *  culture group. No game says any of this of them, so it's drawn from each one's history and leaders. There are only the
 *  original's five groups: Africa's are with the Middle East's, as the Zulus are, and the Maori are with Asia's.
 */
exports.profiles = [
    [Civilizations_1.Sioux, ['militaristic', 'expansionist'], Governments_1.Republic, Governments_1.Monarchy, 'american'],
    [Civilizations_1.Brazilian, ['religious', 'agricultural'], Governments_1.Monarchy, Governments_1.Despotism, 'american'],
    [Civilizations_1.Malian, ['commercial', 'religious'], Governments_1.Monarchy, Governments_1.Communism, 'middle-eastern'],
    [Civilizations_1.Kongo, ['commercial', 'agricultural'], Governments_1.Monarchy, Governments_1.Fascism, 'middle-eastern'],
    [
        Civilizations_1.Ethiopian,
        ['militaristic', 'religious'],
        Governments_1.Monarchy,
        Governments_1.Communism,
        'middle-eastern',
    ],
    [Civilizations_1.Khmer, ['industrious', 'religious'], Governments_1.Monarchy, Governments_1.Communism, 'asian'],
    [Civilizations_1.Indonesian, ['commercial', 'seafaring'], Governments_1.Monarchy, Governments_1.Fascism, 'asian'],
    [Civilizations_1.Australian, ['agricultural', 'scientific'], Governments_1.Democracy, Governments_1.Fascism, 'european'],
    [Civilizations_1.Chukchi, ['militaristic', 'seafaring'], Governments_1.Republic, Governments_1.Monarchy, 'asian'],
    [Serbian_1.default, ['militaristic', 'religious'], Governments_1.Monarchy, Governments_1.Fascism, 'european'],
    [Colombian_1.default, ['commercial', 'agricultural'], Governments_1.Republic, Governments_1.Monarchy, 'american'],
    [Slovak_1.default, ['industrious', 'agricultural'], Governments_1.Republic, Governments_1.Despotism, 'european'],
    [Belgian_1.default, ['industrious', 'commercial'], Governments_1.Monarchy, Governments_1.Fascism, 'european'],
    [Romanian_1.default, ['militaristic', 'agricultural'], Governments_1.Monarchy, Governments_1.Communism, 'european'],
    [Argentine_1.default, ['expansionist', 'agricultural'], Governments_1.Republic, Governments_1.Monarchy, 'american'],
    [
        Afghan_1.default,
        ['militaristic', 'commercial'],
        Governments_1.Feudalism,
        Governments_1.Communism,
        'middle-eastern',
    ],
    [Ukrainian_1.default, ['religious', 'agricultural'], Governments_1.Democracy, Governments_1.Communism, 'european'],
    [Tuvan_1.default, ['expansionist', 'religious'], Governments_1.Republic, Governments_1.Despotism, 'asian'],
    [Czech_1.default, ['industrious', 'scientific'], Governments_1.Democracy, Governments_1.Fascism, 'european'],
    [Polish_1.default, ['militaristic', 'scientific'], Governments_1.Republic, Governments_1.Despotism, 'european'],
    [
        SouthAfrican_1.default,
        ['industrious', 'commercial'],
        Governments_1.Democracy,
        Governments_1.Fascism,
        'middle-eastern',
    ],
    [
        Somali_1.default,
        ['expansionist', 'commercial'],
        Governments_1.Republic,
        Governments_1.Communism,
        'middle-eastern',
    ],
    [Panamanian_1.default, ['industrious', 'seafaring'], Governments_1.Democracy, Governments_1.Despotism, 'american'],
    [Latvian_1.default, ['agricultural', 'seafaring'], Governments_1.Republic, Governments_1.Communism, 'european'],
    [Canadian_1.default, ['expansionist', 'industrious'], Governments_1.Democracy, Governments_1.Fascism, 'american'],
    [Maori_1.default, ['militaristic', 'seafaring'], Governments_1.Monarchy, Governments_1.Fascism, 'asian'],
    [
        Malagasy_1.default,
        ['agricultural', 'seafaring'],
        Governments_1.Monarchy,
        Governments_1.Fascism,
        'middle-eastern',
    ],
    [Malay_1.default, ['commercial', 'seafaring'], Governments_1.Monarchy, Governments_1.Communism, 'asian'],
    [
        Timurid_1.default,
        ['militaristic', 'scientific'],
        Governments_1.Monarchy,
        Governments_1.Democracy,
        'middle-eastern',
    ],
    [
        Lithuanian_1.default,
        ['militaristic', 'expansionist'],
        Governments_1.Monarchy,
        Governments_1.Communism,
        'european',
    ],
    [
        Moroccan_1.default,
        ['commercial', 'religious'],
        Governments_1.Monarchy,
        Governments_1.Communism,
        'middle-eastern',
    ],
    [Kazakh_1.default, ['expansionist', 'commercial'], Governments_1.Monarchy, Governments_1.Communism, 'asian'],
    [Hungarian_1.default, ['militaristic', 'scientific'], Governments_1.Monarchy, Governments_1.Communism, 'european'],
    [Bulgarian_1.default, ['religious', 'scientific'], Governments_1.Monarchy, Governments_1.Fascism, 'european'],
    [Scottish_1.default, ['commercial', 'scientific'], Governments_1.Monarchy, Governments_1.Despotism, 'european'],
    [Yoruba_1.default, ['industrious', 'religious'], Governments_1.Monarchy, Governments_1.Fascism, 'middle-eastern'],
    [Nepalese_1.default, ['militaristic', 'religious'], Governments_1.Monarchy, Governments_1.Despotism, 'asian'],
    [Tibetan_1.default, ['religious', 'scientific'], Governments_1.Monarchy, Governments_1.Communism, 'asian'],
    [Danish_1.default, ['commercial', 'seafaring'], Governments_1.Monarchy, Governments_1.Fascism, 'european'],
    [Irish_1.default, ['religious', 'agricultural'], Governments_1.Republic, Governments_1.Fascism, 'european'],
    [Finnish_1.default, ['scientific', 'agricultural'], Governments_1.Democracy, Governments_1.Communism, 'european'],
    [HolyRoman_1.default, ['militaristic', 'religious'], Governments_1.Monarchy, Governments_1.Republic, 'european'],
];
exports.default = exports.profiles;
//# sourceMappingURL=profiles.js.map