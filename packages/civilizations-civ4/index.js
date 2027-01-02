"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const profiles_1 = require("./profiles");
const civilizationTable_1 = require("@civ-clone/civ4/civilizations/civilizationTable");
const leaderTable_1 = require("@civ-clone/civ4/civilizations/leaderTable");
/**
 * Tells Civilization IV's rules what they need to know of what the add-on brought: what each civilization knows from the
 *  start, and what each leader is good at, those it gave the rules' own civilizations among them.
 */
const register = () => {
    (0, civilizationTable_1.addCivilizations)(profiles_1.startingAdvances.map(([civilization, advances]) => [
        civilization,
        {
            freeTechs: Object.fromEntries(advances.map((advance) => [advance, 1])),
        },
    ]));
    (0, leaderTable_1.addLeaders)(profiles_1.leaderTraits.map(([leader, traits]) => ({ leader, traits })));
};
exports.register = register;
// The plugin loader imports this for its side effects, after the add-on.
(0, exports.register)();
exports.default = exports.register;
//# sourceMappingURL=index.js.map