"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withExtraLeaders = void 0;
const roster_1 = require("@civ-clone/base-civilizations/roster");
/** `leaders`, followed by base-civilizations' extra leaders for `CivilizationType`, if it has any. */
const withExtraLeaders = ([CivilizationType, leaders]) => {
    var _a, _b;
    return [
        CivilizationType,
        [
            ...leaders,
            ...((_b = (_a = roster_1.extraLeaders.find(([Extra]) => Extra === CivilizationType)) === null || _a === void 0 ? void 0 : _a[1]) !== null && _b !== void 0 ? _b : []),
        ],
    ];
};
exports.withExtraLeaders = withExtraLeaders;
exports.default = exports.withExtraLeaders;
//# sourceMappingURL=withExtraLeaders.js.map