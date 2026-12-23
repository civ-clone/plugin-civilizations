"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const EarthStartTileRegistry_1 = require("@civ-clone/civ1-earth-generator/EarthStartTileRegistry");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const AttributeRegistry_1 = require("@civ-clone/core-civilization/AttributeRegistry");
const added_1 = __importStar(require("@civ-clone/civilizations/added"));
const registerCivilizationAllowed_1 = __importDefault(require("./registerCivilizationAllowed"));
const registerEarthStartTiles_1 = __importDefault(require("./registerEarthStartTiles"));
const registerNationalThemes_1 = __importDefault(require("./registerNationalThemes"));
/**
 * What Civilization's rules need of each civilization the add-on brought: a national theme, borrowed from one of
 *  Civilization's own, a start tile on every Earth map, and the rule that keeps two whose starts there are too close
 *  off the same Earth map (`registerCivilizationAllowed`). Its leaders' attitudes are the add-on's, which
 *  civ1-civilization's personality rules act on.
 */
const register = (game = {
    attributes: AttributeRegistry_1.instance,
    earthStartTiles: EarthStartTileRegistry_1.instance,
    rules: RuleRegistry_1.instance,
}, civilizations = [...added_1.default, ...added_1.addedCityStates]) => {
    (0, registerNationalThemes_1.default)(game.attributes, civilizations);
    (0, registerEarthStartTiles_1.default)(game.earthStartTiles, civilizations);
    (0, registerCivilizationAllowed_1.default)(game.rules, game.earthStartTiles, civilizations);
};
exports.register = register;
// The plugin loader imports this for its side effects, after the add-on.
(0, exports.register)();
exports.default = exports.register;
//# sourceMappingURL=index.js.map