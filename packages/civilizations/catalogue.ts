import {
  Australian,
  Brazilian,
  Carthaginian,
  Celtic,
  Chukchi,
  Ethiopian,
  Inca,
  Indonesian,
  Japanese,
  Khmer,
  Kongo,
  Malian,
  Persian,
  Sioux,
  Spanish,
  Viking,
} from './Civilizations';
import {
  AmulyatKhergyntov,
  Brennus,
  GajahMada,
  Gitarja,
  HaileSelassie,
  HannibalBarca,
  HaraldHardrada,
  HuaynaCapac,
  IsabellaI,
  JayavarmanVII,
  JohnCurtin,
  MansaMusa,
  MenelikII,
  MvembaANzinga,
  NzingaMbande,
  OdaNobunaga,
  Pachacuti,
  PedroII,
  PhilipII,
  RagnarLodbrok,
  SittingBull,
  SundiataKeita,
  SuryavarmanII,
  TokugawaIeyasu,
  XerxesI,
} from './Leaders';
import {
  extraLeaders,
  civilizations as roster,
} from '@civ-clone/base-civilizations/roster';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';

/** `leaders`, followed by base-civilizations' extra leaders for `CivilizationType`, if it has any. */
const withExtraLeaders = ([CivilizationType, leaders]: [
  typeof Civilization,
  (typeof Leader)[]
]): [typeof Civilization, (typeof Leader)[]] => [
  CivilizationType,
  [
    ...leaders,
    ...(extraLeaders.find(([Extra]) => Extra === CivilizationType)?.[1] ?? []),
  ],
];

/**
 * Every civilization the add-on can bring, with its leaders, in the order they're registered: a random draw picks from
 *  the registry in that order, so changing it changes which civilizations a seeded game gets. New ones go at the end,
 *  base-civilizations' last of all, in its order.
 */
export const catalogue: [typeof Civilization, (typeof Leader)[]][] = [
  ...(
    [
      [Sioux, [SittingBull]],
      [Inca, [Pachacuti, HuaynaCapac]],
      [Brazilian, [PedroII]],
      [Malian, [MansaMusa, SundiataKeita]],
      [Kongo, [MvembaANzinga, NzingaMbande]],
      [Ethiopian, [MenelikII, HaileSelassie]],
      [Viking, [RagnarLodbrok, HaraldHardrada]],
      [Khmer, [JayavarmanVII, SuryavarmanII]],
      [Indonesian, [GajahMada, Gitarja]],
      [Japanese, [OdaNobunaga, TokugawaIeyasu]],
      [Australian, [JohnCurtin]],
      [Chukchi, [AmulyatKhergyntov]],
      [Carthaginian, [HannibalBarca]],
      [Celtic, [Brennus]],
      [Persian, [XerxesI]],
      [Spanish, [IsabellaI, PhilipII]],
    ] as [typeof Civilization, (typeof Leader)[]][]
  ).map(withExtraLeaders),
  ...roster.map(
    ([CivilizationType, leaders]): [typeof Civilization, (typeof Leader)[]] => [
      CivilizationType,
      leaders,
    ]
  ),
];

export default catalogue;
