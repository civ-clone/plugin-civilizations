"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.classOnly = void 0;
const Civilizations_1 = require("./Civilizations");
const roster_1 = require("@civ-clone/base-civilizations/roster");
const attributes_1 = __importDefault(require("@civ-clone/base-civilization-carthaginian/attributes"));
const cityNames_1 = __importDefault(require("@civ-clone/base-civilization-carthaginian/cityNames"));
const attributes_2 = __importDefault(require("@civ-clone/base-civilization-celtic/attributes"));
const cityNames_2 = __importDefault(require("@civ-clone/base-civilization-celtic/cityNames"));
const attributes_3 = __importDefault(require("@civ-clone/base-civilization-persian/attributes"));
const cityNames_3 = __importDefault(require("@civ-clone/base-civilization-persian/cityNames"));
const attributes_4 = __importDefault(require("@civ-clone/base-civilization-spanish/attributes"));
const cityNames_4 = __importDefault(require("@civ-clone/base-civilization-spanish/cityNames"));
/**
 * The civilizations whose packages register nothing as they're imported, only exporting their attributes (people,
 *  nation and colours) and city names, the capital first: `register` registers them for each one the game lacks, as
 *  civ2-civilization does for its own. base-civilizations' are all such.
 */
exports.classOnly = [
    [Civilizations_1.Carthaginian, attributes_1.default, cityNames_1.default],
    [Civilizations_1.Celtic, attributes_2.default, cityNames_2.default],
    [Civilizations_1.Persian, attributes_3.default, cityNames_3.default],
    [Civilizations_1.Spanish, attributes_4.default, cityNames_4.default],
    ...roster_1.civilizations.map(([CivilizationType, , attributes, cityNames]) => [CivilizationType, { ...attributes }, cityNames]),
];
exports.default = exports.classOnly;
//# sourceMappingURL=classOnly.js.map