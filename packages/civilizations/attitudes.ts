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
import Aggressive from '@civ-clone/base-leader-trait-aggression/Aggression/Aggressive';
import Civilized from '@civ-clone/base-leader-trait-militarism/Militarism/Civilized';
import Expansionist from '@civ-clone/base-leader-trait-development/Development/Expansionist';
import Friendly from '@civ-clone/base-leader-trait-aggression/Aggression/Friendly';
import Leader from '@civ-clone/core-civilization/Leader';
import Militaristic from '@civ-clone/base-leader-trait-militarism/Militarism/Militaristic';
import NormalAggression from '@civ-clone/base-leader-trait-aggression/Aggression/Normal';
import NormalDevelopment from '@civ-clone/base-leader-trait-development/Development/Normal';
import NormalMilitarism from '@civ-clone/base-leader-trait-militarism/Militarism/Normal';
import Perfectionist from '@civ-clone/base-leader-trait-development/Development/Perfectionist';

export type AttitudeTrait =
  | typeof Friendly
  | typeof NormalAggression
  | typeof Aggressive
  | typeof Perfectionist
  | typeof NormalDevelopment
  | typeof Expansionist
  | typeof Civilized
  | typeof NormalMilitarism
  | typeof Militaristic;

/**
 * Each leader's attitudes, on the three axes Civilization and Civilization II both give their leaders: aggression
 *  (Friendly to Aggressive), development (Perfectionist to Expansionist) and militarism (Militaristic to Civilized).
 *  Most of these leaders are in neither original game's lists, so they're drawn from how later Civilization games play
 *  them (civ-clone/web-renderer#466). Hannibal Barca, Brennus, Xerxes I and Isabella I have Civilization II's, from its
 *  leaders' attack, expand and civilize, and Philip II has Isabella's. Each rule set's personality rules act on them.
 */
export const attitudes: [
  typeof Leader,
  AttitudeTrait,
  AttitudeTrait,
  AttitudeTrait
][] = [
  [SittingBull, NormalAggression, Expansionist, Militaristic],
  [Pachacuti, NormalAggression, Expansionist, NormalMilitarism],
  [HuaynaCapac, Aggressive, Expansionist, Militaristic],
  [PedroII, Friendly, Perfectionist, Civilized],
  [MansaMusa, Friendly, NormalDevelopment, Civilized],
  [SundiataKeita, NormalAggression, Expansionist, Militaristic],
  [MvembaANzinga, Friendly, NormalDevelopment, Civilized],
  [NzingaMbande, Aggressive, NormalDevelopment, Militaristic],
  [MenelikII, NormalAggression, Perfectionist, Militaristic],
  [HaileSelassie, Friendly, Perfectionist, Civilized],
  [RagnarLodbrok, Aggressive, Expansionist, Militaristic],
  [HaraldHardrada, Aggressive, Expansionist, Militaristic],
  [JayavarmanVII, NormalAggression, Perfectionist, Civilized],
  [SuryavarmanII, Aggressive, Expansionist, NormalMilitarism],
  [GajahMada, Aggressive, Expansionist, Militaristic],
  [Gitarja, NormalAggression, Expansionist, NormalMilitarism],
  [OdaNobunaga, Aggressive, NormalDevelopment, Militaristic],
  [TokugawaIeyasu, NormalAggression, Perfectionist, Militaristic],
  [JohnCurtin, Friendly, Expansionist, NormalMilitarism],
  [AmulyatKhergyntov, Aggressive, NormalDevelopment, Militaristic],
  [HannibalBarca, NormalAggression, NormalDevelopment, Militaristic],
  [Brennus, Friendly, Expansionist, NormalMilitarism],
  [XerxesI, NormalAggression, Perfectionist, NormalMilitarism],
  [IsabellaI, Friendly, Expansionist, Militaristic],
  [PhilipII, Friendly, Expansionist, Militaristic],
];

export default attitudes;
