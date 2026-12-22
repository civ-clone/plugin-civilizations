"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.catalogue = void 0;
const Civilizations_1 = require("./Civilizations");
const Leaders_1 = require("./Leaders");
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
/**
 * Every civilization the add-on can bring, with its leaders, in the order they're registered: a random draw picks from
 *  the registry in that order, so changing it changes which civilizations a seeded game gets. New ones go at the end,
 *  base-civilizations' last of all, in its order.
 */
exports.catalogue = [
    ...[
        [Civilizations_1.Sioux, [Leaders_1.SittingBull]],
        [Civilizations_1.Inca, [Leaders_1.Pachacuti, Leaders_1.HuaynaCapac]],
        [Civilizations_1.Brazilian, [Leaders_1.PedroII]],
        [Civilizations_1.Malian, [Leaders_1.MansaMusa, Leaders_1.SundiataKeita]],
        [Civilizations_1.Kongo, [Leaders_1.MvembaANzinga, Leaders_1.NzingaMbande]],
        [Civilizations_1.Ethiopian, [Leaders_1.MenelikII, Leaders_1.HaileSelassie]],
        [Civilizations_1.Viking, [Leaders_1.RagnarLodbrok, Leaders_1.HaraldHardrada]],
        [Civilizations_1.Khmer, [Leaders_1.JayavarmanVII, Leaders_1.SuryavarmanII]],
        [Civilizations_1.Indonesian, [Leaders_1.GajahMada, Leaders_1.Gitarja]],
        [Civilizations_1.Japanese, [Leaders_1.OdaNobunaga, Leaders_1.TokugawaIeyasu]],
        [Civilizations_1.Australian, [Leaders_1.JohnCurtin]],
        [Civilizations_1.Chukchi, [Leaders_1.AmulyatKhergyntov]],
        [Civilizations_1.Carthaginian, [Leaders_1.HannibalBarca]],
        [Civilizations_1.Celtic, [Leaders_1.Brennus]],
        [Civilizations_1.Persian, [Leaders_1.XerxesI]],
        [Civilizations_1.Spanish, [Leaders_1.IsabellaI, Leaders_1.PhilipII]],
    ].map(withExtraLeaders),
    ...roster_1.civilizations.map(([CivilizationType, leaders]) => [
        CivilizationType,
        leaders,
    ]),
];
exports.default = exports.catalogue;
//# sourceMappingURL=catalogue.js.map