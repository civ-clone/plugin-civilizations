"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const EarthStartTileRegistry_1 = require("@civ-clone/civ1-earth-generator/EarthStartTileRegistry");
const AttributeRegistry_1 = require("@civ-clone/core-civilization/AttributeRegistry");
const added_1 = __importDefault(require("@civ-clone/civilizations/added"));
const registerEarthStartTiles_1 = __importDefault(require("./registerEarthStartTiles"));
const registerNationalThemes_1 = __importDefault(require("./registerNationalThemes"));
/**
 * What Civilization's rules need of each civilization the add-on brought: a national theme, borrowed from one of
 *  Civilization's own, and a start tile on every Earth map. Its leaders' attitudes are the add-on's, which
 *  civ1-civilization's personality rules act on.
 */
const register = (game = {
    attributes: AttributeRegistry_1.instance,
    earthStartTiles: EarthStartTileRegistry_1.instance,
}, civilizations = added_1.default) => {
    (0, registerNationalThemes_1.default)(game.attributes, civilizations);
    (0, registerEarthStartTiles_1.default)(game.earthStartTiles, civilizations);
};
exports.register = register;
// The plugin loader imports this for its side effects, after the add-on.
(0, exports.register)();
exports.default = exports.register;
//# sourceMappingURL=index.js.map