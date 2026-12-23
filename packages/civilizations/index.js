"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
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
const added_1 = __importDefault(require("./added"));
const register_1 = __importDefault(require("./register"));
exports.register = register_1.default;
// The plugin loader imports this for its side effects, after the game's rule set: everything goes into the module
//  registries, which are the default game's.
added_1.default.push(...(0, register_1.default)());
exports.default = register_1.default;
//# sourceMappingURL=index.js.map