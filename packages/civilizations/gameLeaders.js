"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.gameLeaderAttitudes = exports.gameLeaders = void 0;
const AbrahamLincoln_1 = __importDefault(require("@civ-clone/base-civilization-american/Leaders/AbrahamLincoln"));
const Aggressive_1 = __importDefault(require("@civ-clone/base-leader-trait-aggression/Aggression/Aggressive"));
const AlexanderTheGreat_1 = __importDefault(require("@civ-clone/base-civilization-greek/Leaders/AlexanderTheGreat"));
const American_1 = __importDefault(require("@civ-clone/base-civilization-american/American"));
const CatherineTheGreat_1 = __importDefault(require("@civ-clone/base-civilization-russian/Leaders/CatherineTheGreat"));
const Chinese_1 = __importDefault(require("@civ-clone/base-civilization-chinese/Chinese"));
const Civilized_1 = __importDefault(require("@civ-clone/base-leader-trait-militarism/Militarism/Civilized"));
const Egyptian_1 = __importDefault(require("@civ-clone/base-civilization-egyptian/Egyptian"));
const ElizabethI_1 = __importDefault(require("@civ-clone/base-civilization-english/Leaders/ElizabethI"));
const English_1 = __importDefault(require("@civ-clone/base-civilization-english/English"));
const Expansionist_1 = __importDefault(require("@civ-clone/base-leader-trait-development/Development/Expansionist"));
const FrederickTheGreat_1 = __importDefault(require("@civ-clone/base-civilization-german/Leaders/FrederickTheGreat"));
const French_1 = __importDefault(require("@civ-clone/base-civilization-french/French"));
const Friendly_1 = __importDefault(require("@civ-clone/base-leader-trait-aggression/Aggression/Friendly"));
const GenghisKhan_1 = __importDefault(require("@civ-clone/base-civilization-mongol/Leaders/GenghisKhan"));
const GeorgeWashington_1 = __importDefault(require("@civ-clone/base-civilization-american/Leaders/GeorgeWashington"));
const German_1 = __importDefault(require("@civ-clone/base-civilization-german/German"));
const Greek_1 = __importDefault(require("@civ-clone/base-civilization-greek/Greek"));
const Indian_1 = __importDefault(require("@civ-clone/base-civilization-indian/Indian"));
const JosephStalin_1 = __importDefault(require("@civ-clone/base-civilization-russian/Leaders/JosephStalin"));
const JuliusCaesar_1 = __importDefault(require("@civ-clone/base-civilization-roman/Leaders/JuliusCaesar"));
const MahatmaGandhi_1 = __importDefault(require("@civ-clone/base-civilization-indian/Leaders/MahatmaGandhi"));
const MaoZedong_1 = __importDefault(require("@civ-clone/base-civilization-chinese/Leaders/MaoZedong"));
const Militaristic_1 = __importDefault(require("@civ-clone/base-leader-trait-militarism/Militarism/Militaristic"));
const Mongol_1 = __importDefault(require("@civ-clone/base-civilization-mongol/Mongol"));
const NapoleonI_1 = __importDefault(require("@civ-clone/base-civilization-french/Leaders/NapoleonI"));
const Normal_1 = __importDefault(require("@civ-clone/base-leader-trait-aggression/Aggression/Normal"));
const Normal_2 = __importDefault(require("@civ-clone/base-leader-trait-development/Development/Normal"));
const Normal_3 = __importDefault(require("@civ-clone/base-leader-trait-militarism/Militarism/Normal"));
const OttoVonBismarck_1 = __importDefault(require("@civ-clone/base-civilization-german/Leaders/OttoVonBismarck"));
const Perfectionist_1 = __importDefault(require("@civ-clone/base-leader-trait-development/Development/Perfectionist"));
const RamessesII_1 = __importDefault(require("@civ-clone/base-civilization-egyptian/Leaders/RamessesII"));
const Roman_1 = __importDefault(require("@civ-clone/base-civilization-roman/Roman"));
const Russian_1 = __importDefault(require("@civ-clone/base-civilization-russian/Russian"));
const WinstonChurchill_1 = __importDefault(require("@civ-clone/base-civilization-english/Leaders/WinstonChurchill"));
const withExtraLeaders_1 = __importDefault(require("./withExtraLeaders"));
/**
 * The leaders of civilizations every game's rules have, which the add-on itself never brings (`catalogue`): those their
 *  own packages have, as no game's rules have them all, then base-civilizations' extra leaders. `register` gives a game
 *  the ones it lacks. New ones go at the end, as a random draw picks in this order.
 */
exports.gameLeaders = [
    [American_1.default, [AbrahamLincoln_1.default, GeorgeWashington_1.default]],
    [Egyptian_1.default, [RamessesII_1.default]],
    [English_1.default, [ElizabethI_1.default, WinstonChurchill_1.default]],
    [French_1.default, [NapoleonI_1.default]],
    [German_1.default, [FrederickTheGreat_1.default, OttoVonBismarck_1.default]],
    [Russian_1.default, [JosephStalin_1.default, CatherineTheGreat_1.default]],
    [Chinese_1.default, [MaoZedong_1.default]],
    [Greek_1.default, [AlexanderTheGreat_1.default]],
    [Indian_1.default, [MahatmaGandhi_1.default]],
    [Mongol_1.default, [GenghisKhan_1.default]],
    [Roman_1.default, [JuliusCaesar_1.default]],
].map(withExtraLeaders_1.default);
/**
 * Their attitudes (`attitudes`), for a game whose rules haven't that leader: Civilization's own for its leaders, Civilization II's
 *  for Catherine the Great, and the others' from how each ruled.
 */
exports.gameLeaderAttitudes = [
    [AbrahamLincoln_1.default, Friendly_1.default, Normal_2.default, Civilized_1.default],
    [GeorgeWashington_1.default, Friendly_1.default, Expansionist_1.default, Normal_3.default],
    [RamessesII_1.default, Normal_1.default, Normal_2.default, Civilized_1.default],
    [ElizabethI_1.default, Normal_1.default, Expansionist_1.default, Normal_3.default],
    [WinstonChurchill_1.default, Normal_1.default, Perfectionist_1.default, Militaristic_1.default],
    [NapoleonI_1.default, Aggressive_1.default, Expansionist_1.default, Civilized_1.default],
    [FrederickTheGreat_1.default, Aggressive_1.default, Perfectionist_1.default, Civilized_1.default],
    [OttoVonBismarck_1.default, Aggressive_1.default, Perfectionist_1.default, Militaristic_1.default],
    [JosephStalin_1.default, Aggressive_1.default, Normal_2.default, Militaristic_1.default],
    [CatherineTheGreat_1.default, Aggressive_1.default, Normal_2.default, Militaristic_1.default],
    [MaoZedong_1.default, Normal_1.default, Normal_2.default, Civilized_1.default],
    [AlexanderTheGreat_1.default, Normal_1.default, Expansionist_1.default, Militaristic_1.default],
    [MahatmaGandhi_1.default, Friendly_1.default, Perfectionist_1.default, Normal_3.default],
    [GenghisKhan_1.default, Aggressive_1.default, Expansionist_1.default, Militaristic_1.default],
    [JuliusCaesar_1.default, Normal_1.default, Expansionist_1.default, Civilized_1.default],
];
exports.default = exports.gameLeaders;
//# sourceMappingURL=gameLeaders.js.map