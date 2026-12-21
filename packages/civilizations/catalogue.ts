import {
  Australian,
  Brazilian,
  Chukchi,
  Ethiopian,
  Inca,
  Indonesian,
  Japanese,
  Khmer,
  Kongo,
  Malian,
  Sioux,
  Viking,
} from './Civilizations';
import {
  AmulyatKhergyntov,
  GajahMada,
  Gitarja,
  HaileSelassie,
  HaraldHardrada,
  HuaynaCapac,
  JayavarmanVII,
  JohnCurtin,
  MansaMusa,
  MenelikII,
  MvembaANzinga,
  NzingaMbande,
  OdaNobunaga,
  Pachacuti,
  PedroII,
  RagnarLodbrok,
  SittingBull,
  SundiataKeita,
  SuryavarmanII,
  TokugawaIeyasu,
} from './Leaders';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';

/**
 * Every civilization the add-on can bring, with its leaders, in the order they're registered: a random draw picks from
 *  the registry in that order, so changing it changes which civilizations a seeded game gets.
 */
export const catalogue: [typeof Civilization, (typeof Leader)[]][] = [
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
];

export default catalogue;
