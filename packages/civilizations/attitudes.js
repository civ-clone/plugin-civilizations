"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.attitudes = void 0;
const Leaders_1 = require("./Leaders");
const Aggressive_1 = __importDefault(require("@civ-clone/base-leader-trait-aggression/Aggression/Aggressive"));
const Civilized_1 = __importDefault(require("@civ-clone/base-leader-trait-militarism/Militarism/Civilized"));
const Expansionist_1 = __importDefault(require("@civ-clone/base-leader-trait-development/Development/Expansionist"));
const Friendly_1 = __importDefault(require("@civ-clone/base-leader-trait-aggression/Aggression/Friendly"));
const Militaristic_1 = __importDefault(require("@civ-clone/base-leader-trait-militarism/Militarism/Militaristic"));
const Normal_1 = __importDefault(require("@civ-clone/base-leader-trait-aggression/Aggression/Normal"));
const Normal_2 = __importDefault(require("@civ-clone/base-leader-trait-development/Development/Normal"));
const Normal_3 = __importDefault(require("@civ-clone/base-leader-trait-militarism/Militarism/Normal"));
const Perfectionist_1 = __importDefault(require("@civ-clone/base-leader-trait-development/Development/Perfectionist"));
/**
 * Each leader's attitudes, on the three axes Civilization and Civilization II both give their leaders: aggression
 *  (Friendly to Aggressive), development (Perfectionist to Expansionist) and militarism (Militaristic to Civilized).
 *  Most of these leaders are in neither original game's lists, so they're drawn from how later Civilization games play
 *  them (civ-clone/web-renderer#466). Hannibal Barca, Brennus, Xerxes I and Isabella I have Civilization II's, from its
 *  leaders' attack, expand and civilize, and Philip II has Isabella's. Each rule set's personality rules act on them.
 */
exports.attitudes = [
    [Leaders_1.SittingBull, Normal_1.default, Expansionist_1.default, Militaristic_1.default],
    [Leaders_1.Pachacuti, Normal_1.default, Expansionist_1.default, Normal_3.default],
    [Leaders_1.HuaynaCapac, Aggressive_1.default, Expansionist_1.default, Militaristic_1.default],
    [Leaders_1.PedroII, Friendly_1.default, Perfectionist_1.default, Civilized_1.default],
    [Leaders_1.MansaMusa, Friendly_1.default, Normal_2.default, Civilized_1.default],
    [Leaders_1.SundiataKeita, Normal_1.default, Expansionist_1.default, Militaristic_1.default],
    [Leaders_1.MvembaANzinga, Friendly_1.default, Normal_2.default, Civilized_1.default],
    [Leaders_1.NzingaMbande, Aggressive_1.default, Normal_2.default, Militaristic_1.default],
    [Leaders_1.MenelikII, Normal_1.default, Perfectionist_1.default, Militaristic_1.default],
    [Leaders_1.HaileSelassie, Friendly_1.default, Perfectionist_1.default, Civilized_1.default],
    [Leaders_1.RagnarLodbrok, Aggressive_1.default, Expansionist_1.default, Militaristic_1.default],
    [Leaders_1.HaraldHardrada, Aggressive_1.default, Expansionist_1.default, Militaristic_1.default],
    [Leaders_1.JayavarmanVII, Normal_1.default, Perfectionist_1.default, Civilized_1.default],
    [Leaders_1.SuryavarmanII, Aggressive_1.default, Expansionist_1.default, Normal_3.default],
    [Leaders_1.GajahMada, Aggressive_1.default, Expansionist_1.default, Militaristic_1.default],
    [Leaders_1.Gitarja, Normal_1.default, Expansionist_1.default, Normal_3.default],
    [Leaders_1.OdaNobunaga, Aggressive_1.default, Normal_2.default, Militaristic_1.default],
    [Leaders_1.TokugawaIeyasu, Normal_1.default, Perfectionist_1.default, Militaristic_1.default],
    [Leaders_1.JohnCurtin, Friendly_1.default, Expansionist_1.default, Normal_3.default],
    [Leaders_1.AmulyatKhergyntov, Aggressive_1.default, Normal_2.default, Militaristic_1.default],
    [Leaders_1.HannibalBarca, Normal_1.default, Normal_2.default, Militaristic_1.default],
    [Leaders_1.Brennus, Friendly_1.default, Expansionist_1.default, Normal_3.default],
    [Leaders_1.XerxesI, Normal_1.default, Perfectionist_1.default, Normal_3.default],
    [Leaders_1.IsabellaI, Friendly_1.default, Expansionist_1.default, Militaristic_1.default],
    [Leaders_1.PhilipII, Friendly_1.default, Expansionist_1.default, Militaristic_1.default],
];
exports.default = exports.attitudes;
//# sourceMappingURL=attitudes.js.map