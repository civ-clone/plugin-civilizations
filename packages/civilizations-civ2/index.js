"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const EarthStartPlaceRegistry_1 = require("@civ-clone/core-world-generator/EarthStartPlaceRegistry");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const EarthStartPlace_1 = __importDefault(require("@civ-clone/core-world-generator/EarthStartPlace"));
const added_1 = __importDefault(require("@civ-clone/civilizations/added"));
const earthStartPlaces_1 = __importDefault(require("./earthStartPlaces"));
const registerCivilizationAllowed_1 = __importDefault(require("@civ-clone/civ2-earth-generator/registerCivilizationAllowed"));
/**
 * What Civilization II's rules need of each civilization the add-on brought: a place on its Earth, and the rule that
 *  keeps two whose starts there are too close off the same Earth (`registerCivilizationAllowed`). Its leaders'
 *  attitudes are the add-on's, which civ2-civilization's personality rules act on, and a leader's title is its
 *  government's, whoever they are.
 */
const register = (game = {
    earthStartPlaces: EarthStartPlaceRegistry_1.instance,
    rules: RuleRegistry_1.instance,
}, civilizations = added_1.default) => {
    game.earthStartPlaces.register(...earthStartPlaces_1.default
        .filter(([CivilizationType]) => civilizations.includes(CivilizationType))
        .map(([CivilizationType, latitude, longitude]) => new EarthStartPlace_1.default(CivilizationType, latitude, longitude)));
    (0, registerCivilizationAllowed_1.default)(civilizations, game.rules, game.earthStartPlaces);
};
exports.register = register;
// The plugin loader imports this for its side effects, after the add-on.
(0, exports.register)();
exports.default = exports.register;
//# sourceMappingURL=index.js.map