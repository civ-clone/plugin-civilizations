"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = exports.startingAdvances = void 0;
const Advances_1 = require("@civ-clone/civ3/science/Advances");
const civilizationTable_1 = require("@civ-clone/civ3/civilization/civilizationTable");
const added_1 = __importDefault(require("@civ-clone/civilizations/added"));
const profiles_1 = __importDefault(require("./profiles"));
/** What being good at something teaches a civilization, before the game begins. */
const taught = {
    agricultural: Advances_1.Pottery,
    commercial: Advances_1.Alphabet,
    expansionist: Advances_1.Pottery,
    industrious: Advances_1.Masonry,
    militaristic: Advances_1.WarriorCode,
    religious: Advances_1.CeremonialBurial,
    scientific: Advances_1.BronzeWorking,
    seafaring: Advances_1.Alphabet,
};
/**
 * The two advances a civilization good at `traits` starts with, as the rules' own do. Two that would teach the same are
 *  taught another besides: Expansionist and Agricultural (the Incas) Masonry, and Commercial and Seafaring (the English)
 *  Pottery.
 */
const startingAdvances = ([one, other]) => taught[one] !== taught[other]
    ? [taught[one], taught[other]]
    : [taught[one], taught[one] === Advances_1.Pottery ? Advances_1.Masonry : Advances_1.Pottery];
exports.startingAdvances = startingAdvances;
/**
 * Tells Civilization III's rules what they need to know of each civilization the add-on brought. How ready each is to
 *  fight is its leaders' business, whose attitudes are the add-on's. None has a unit of its own, so a golden age comes to
 *  them only from Wonders.
 */
const register = (civilizations = added_1.default) => (0, civilizationTable_1.addCivilizations)(profiles_1.default
    .filter(([civilization]) => civilizations.includes(civilization))
    .map(([civilization, traits, favours, shuns, cultureGroup]) => ({
    civilization,
    traits,
    advances: (0, exports.startingAdvances)(traits),
    favours,
    shuns,
    cultureGroup,
})));
exports.register = register;
// The plugin loader imports this for its side effects, after the add-on.
(0, exports.register)();
exports.default = exports.register;
//# sourceMappingURL=index.js.map