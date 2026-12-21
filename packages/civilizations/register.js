"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = exports.lacking = void 0;
const AttributeRegistry_1 = require("@civ-clone/core-civilization/AttributeRegistry");
const CityNameRegistry_1 = require("@civ-clone/core-civilization/CityNameRegistry");
const CivilizationRegistry_1 = require("@civ-clone/core-civilization/CivilizationRegistry");
const LeaderRegistry_1 = require("@civ-clone/core-civilization/LeaderRegistry");
const TraitRegistry_1 = require("@civ-clone/core-civilization/TraitRegistry");
const Attribute_1 = __importDefault(require("@civ-clone/core-civilization/Attribute"));
const CityName_1 = __importDefault(require("@civ-clone/core-civilization/CityName"));
const attitudes_1 = __importDefault(require("./attitudes"));
const catalogue_1 = __importDefault(require("./catalogue"));
const classOnly_1 = __importDefault(require("./classOnly"));
/**
 * The civilizations of the catalogue that `game` hasn't got: those its rule set registered are left to it, with their
 *  own leaders and attitudes.
 */
const lacking = (civilizationRegistry = CivilizationRegistry_1.instance) => catalogue_1.default
    .map(([CivilizationType]) => CivilizationType)
    .filter((CivilizationType) => !civilizationRegistry.includes(CivilizationType));
exports.lacking = lacking;
/**
 * Each civilization the game's rules lack, its leaders and their attitudes, into `game`'s registries, in the
 *  catalogue's order, with the attributes and city names of those whose packages register none (`classOnly`), but
 *  for a city name the game has already. Returns the civilizations added, for the glue packages to give them what their rule set needs.
 */
const register = (game = {
    attributes: AttributeRegistry_1.instance,
    cityNames: CityNameRegistry_1.instance,
    civilizations: CivilizationRegistry_1.instance,
    leaders: LeaderRegistry_1.instance,
    traits: TraitRegistry_1.instance,
}) => {
    const added = (0, exports.lacking)(game.civilizations), leaders = catalogue_1.default
        .filter(([CivilizationType]) => added.includes(CivilizationType))
        .flatMap(([, leaders]) => leaders);
    game.civilizations.register(...added);
    game.leaders.register(...leaders);
    classOnly_1.default
        .filter(([CivilizationType]) => added.includes(CivilizationType))
        .forEach(([CivilizationType, attributes, cityNames]) => {
        Object.entries(attributes).forEach(([name, value]) => game.attributes.register(new Attribute_1.default(CivilizationType, name, value)));
        // A name the game has already (one of Civilization's spare names, say) would name two cities.
        //  The first name left is the capital.
        const taken = game.cityNames.entries().map((cityName) => cityName.name());
        cityNames
            .filter((name) => !taken.includes(name))
            .forEach((name, index) => game.cityNames.register(new CityName_1.default(name, CivilizationType, index === 0)));
    });
    attitudes_1.default
        .filter(([LeaderType]) => leaders.includes(LeaderType))
        .forEach(([LeaderType, ...traits]) => traits.forEach((TraitType) => game.traits.register(new TraitType(LeaderType))));
    return added;
};
exports.register = register;
exports.default = exports.register;
//# sourceMappingURL=register.js.map