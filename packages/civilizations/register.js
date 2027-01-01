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
exports.register = exports.lackingLeaders = exports.claimCityName = exports.lacking = void 0;
const AttributeRegistry_1 = require("@civ-clone/core-civilization/AttributeRegistry");
const CityNameRegistry_1 = require("@civ-clone/core-civilization/CityNameRegistry");
const CivilizationRegistry_1 = require("@civ-clone/core-civilization/CivilizationRegistry");
const LeaderRegistry_1 = require("@civ-clone/core-civilization/LeaderRegistry");
const TraitRegistry_1 = require("@civ-clone/core-civilization/TraitRegistry");
const Attribute_1 = __importDefault(require("@civ-clone/core-civilization/Attribute"));
const CityName_1 = __importDefault(require("@civ-clone/core-civilization/CityName"));
const roster_1 = require("@civ-clone/base-civilizations/roster");
const attitudes_1 = __importDefault(require("./attitudes"));
const catalogue_1 = __importDefault(require("./catalogue"));
const classOnly_1 = __importDefault(require("./classOnly"));
const gameLeaders_1 = __importStar(require("./gameLeaders"));
const rosterAttitudes_1 = __importDefault(require("./rosterAttitudes"));
/**
 * The civilizations of the catalogue that `game` hasn't got: those its rule set registered are left to it.
 */
const lacking = (civilizationRegistry = CivilizationRegistry_1.instance) => catalogue_1.default
    .map(([CivilizationType]) => CivilizationType)
    .filter((CivilizationType) => !civilizationRegistry.includes(CivilizationType));
exports.lacking = lacking;
// As core-civilization's CityNameRegistry compares names: "athens" is Athens, but "Göteborg" isn't "Goteborg".
const collator = new Intl.Collator('en', { sensitivity: 'accent' });
const sameName = (a, b) => collator.compare(a, b) === 0;
/**
 * Whether `CivilizationType` may have the city name `name`: yes if no one has it, and yes if only Civilization's spare
 *  names have it, or a civilization base-civilizations moves it from (`cityNameMoves`: Kyzyl, which the Russian list
 *  has, is the Tuvans'), which then lose it, unless it is their capital. Otherwise it would name two cities, so no.
 *  Names differing only in case are one name, as the registry treats them.
 */
const claimCityName = (cityNameRegistry, name, CivilizationType) => {
    const holders = cityNameRegistry.filter((cityName) => sameName(cityName.name(), name));
    if (holders.some((cityName) => cityName.civilization() !== null &&
        (cityName.capital() ||
            !roster_1.cityNameMoves.some(([moved, From, To]) => sameName(moved, name) &&
                From === cityName.civilization() &&
                To === CivilizationType)))) {
        return false;
    }
    cityNameRegistry.unregister(...holders);
    return true;
};
exports.claimCityName = claimCityName;
/**
 * The leaders `game` hasn't got, of the civilizations it has: every one of those the add-on brought, and for one the
 *  rules have, any they lack (Peter the Great, beside Stalin), after the rules' own.
 */
const lackingLeaders = (game) => [...catalogue_1.default, ...gameLeaders_1.default]
    .filter(([CivilizationType]) => game.civilizations.includes(CivilizationType))
    .flatMap(([, leaders]) => leaders)
    .filter((LeaderType) => !game.leaders.includes(LeaderType));
exports.lackingLeaders = lackingLeaders;
/**
 * Each civilization the game's rules lack, into `game`'s registries, in the catalogue's order, with the attributes and
 *  city names of those whose packages register none (`classOnly`), but for a city name another civilization has
 *  (`claimCityName`); and the leaders it lacks, of those and of the rules' own (`lackingLeaders`), with their attitudes.
 *  Returns the civilizations added, for the glue packages to give them what their rule set needs.
 */
const register = (game = {
    attributes: AttributeRegistry_1.instance,
    cityNames: CityNameRegistry_1.instance,
    civilizations: CivilizationRegistry_1.instance,
    leaders: LeaderRegistry_1.instance,
    traits: TraitRegistry_1.instance,
}) => {
    const added = (0, exports.lacking)(game.civilizations);
    game.civilizations.register(...added);
    const leaders = (0, exports.lackingLeaders)(game);
    game.leaders.register(...leaders);
    classOnly_1.default
        .filter(([CivilizationType]) => added.includes(CivilizationType))
        .forEach(([CivilizationType, attributes, cityNames]) => {
        Object.entries(attributes).forEach(([name, value]) => game.attributes.register(new Attribute_1.default(CivilizationType, name, value)));
        // The first name left is the capital.
        cityNames
            .filter((name) => (0, exports.claimCityName)(game.cityNames, name, CivilizationType))
            .forEach((name, index) => game.cityNames.register(new CityName_1.default(name, CivilizationType, index === 0)));
    });
    // A civilization whose package registers its own names has them for itself: the spares are for anybody (Civilization
    //  III's have Canberra).
    const ownNames = game.cityNames.filter((cityName) => cityName.civilization() !== null);
    game.cityNames.unregister(...game.cityNames.filter((spare) => spare.civilization() === null &&
        ownNames.some((cityName) => sameName(cityName.name(), spare.name()))));
    // More names for civilizations the game has from elsewhere (Babylon's own, now Sumer's have left it).
    roster_1.extraCityNames
        .filter(([CivilizationType]) => game.civilizations.includes(CivilizationType))
        .forEach(([CivilizationType, cityNames]) => cityNames
        .filter((name) => game.cityNames.filter((cityName) => sameName(cityName.name(), name))
        .length === 0)
        .forEach((name) => game.cityNames.register(new CityName_1.default(name, CivilizationType))));
    [...attitudes_1.default, ...rosterAttitudes_1.default, ...gameLeaders_1.gameLeaderAttitudes]
        .filter(([LeaderType]) => leaders.includes(LeaderType))
        .forEach(([LeaderType, ...traits]) => traits.forEach((TraitType) => game.traits.register(new TraitType(LeaderType))));
    return added;
};
exports.register = register;
exports.default = exports.register;
//# sourceMappingURL=register.js.map