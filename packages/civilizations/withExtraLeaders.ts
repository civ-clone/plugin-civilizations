import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import { extraLeaders } from '@civ-clone/base-civilizations/roster';

/** `leaders`, followed by base-civilizations' extra leaders for `CivilizationType`, if it has any. */
export const withExtraLeaders = ([CivilizationType, leaders]: [
  typeof Civilization,
  (typeof Leader)[]
]): [typeof Civilization, (typeof Leader)[]] => [
  CivilizationType,
  [
    ...leaders,
    ...(extraLeaders.find(([Extra]) => Extra === CivilizationType)?.[1] ?? []),
  ],
];

export default withExtraLeaders;
