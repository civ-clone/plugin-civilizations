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
exports.registerCityStates = exports.register = void 0;
// Each civilization's attributes and city names, which its package registers as it is imported.
require("@civ-clone/base-civilization-sioux");
require("@civ-clone/base-civilization-inca");
require("@civ-clone/base-civilization-brazilian");
require("@civ-clone/base-civilization-malian");
require("@civ-clone/base-civilization-kongo");
require("@civ-clone/base-civilization-ethiopian");
require("@civ-clone/base-civilization-viking");
require("@civ-clone/base-civilization-khmer");
require("@civ-clone/base-civilization-indonesian");
require("@civ-clone/base-civilization-japanese");
require("@civ-clone/base-civilization-australian");
require("@civ-clone/base-civilization-chukchi");
const added_1 = __importStar(require("./added"));
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
const register_1 = __importDefault(require("./register"));
exports.register = register_1.default;
const registerCityStates_1 = __importDefault(require("./registerCityStates"));
exports.registerCityStates = registerCityStates_1.default;
// The plugin loader imports this for its side effects, after the game's rule set: everything goes into the module
//  registries, which are the default game's.
added_1.default.push(...(0, register_1.default)());
added_1.addedCityStates.push(...(0, registerCityStates_1.default)(defaultGame_1.defaultGame));
exports.default = register_1.default;
//# sourceMappingURL=index.js.map