import { leaderTraits, startingAdvances } from './profiles';
import { addCivilizations } from '@civ-clone/civ4/civilizations/civilizationTable';
import { addLeaders } from '@civ-clone/civ4/civilizations/leaderTable';

/**
 * Tells Civilization IV's rules what they need to know of what the add-on brought: what each civilization knows from the
 *  start, and what each leader is good at, those it gave the rules' own civilizations among them.
 */
export const register = (): void => {
  addCivilizations(
    startingAdvances.map(([civilization, advances]) => [
      civilization,
      {
        freeTechs: Object.fromEntries(advances.map((advance) => [advance, 1])),
      },
    ])
  );
  addLeaders(leaderTraits.map(([leader, traits]) => ({ leader, traits })));
};

// The plugin loader imports this for its side effects, after the add-on.
register();

export default register;
