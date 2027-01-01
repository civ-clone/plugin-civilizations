import AbrahamLincoln from '@civ-clone/base-civilization-american/Leaders/AbrahamLincoln';
import Aggressive from '@civ-clone/base-leader-trait-aggression/Aggression/Aggressive';
import AlexanderTheGreat from '@civ-clone/base-civilization-greek/Leaders/AlexanderTheGreat';
import American from '@civ-clone/base-civilization-american/American';
import CatherineTheGreat from '@civ-clone/base-civilization-russian/Leaders/CatherineTheGreat';
import Chinese from '@civ-clone/base-civilization-chinese/Chinese';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Civilized from '@civ-clone/base-leader-trait-militarism/Militarism/Civilized';
import Egyptian from '@civ-clone/base-civilization-egyptian/Egyptian';
import ElizabethI from '@civ-clone/base-civilization-english/Leaders/ElizabethI';
import English from '@civ-clone/base-civilization-english/English';
import Expansionist from '@civ-clone/base-leader-trait-development/Development/Expansionist';
import FrederickTheGreat from '@civ-clone/base-civilization-german/Leaders/FrederickTheGreat';
import French from '@civ-clone/base-civilization-french/French';
import Friendly from '@civ-clone/base-leader-trait-aggression/Aggression/Friendly';
import GenghisKhan from '@civ-clone/base-civilization-mongol/Leaders/GenghisKhan';
import GeorgeWashington from '@civ-clone/base-civilization-american/Leaders/GeorgeWashington';
import German from '@civ-clone/base-civilization-german/German';
import Greek from '@civ-clone/base-civilization-greek/Greek';
import Indian from '@civ-clone/base-civilization-indian/Indian';
import JosephStalin from '@civ-clone/base-civilization-russian/Leaders/JosephStalin';
import JuliusCaesar from '@civ-clone/base-civilization-roman/Leaders/JuliusCaesar';
import Leader from '@civ-clone/core-civilization/Leader';
import MahatmaGandhi from '@civ-clone/base-civilization-indian/Leaders/MahatmaGandhi';
import MaoZedong from '@civ-clone/base-civilization-chinese/Leaders/MaoZedong';
import Militaristic from '@civ-clone/base-leader-trait-militarism/Militarism/Militaristic';
import Mongol from '@civ-clone/base-civilization-mongol/Mongol';
import NapoleonI from '@civ-clone/base-civilization-french/Leaders/NapoleonI';
import NormalAggression from '@civ-clone/base-leader-trait-aggression/Aggression/Normal';
import NormalDevelopment from '@civ-clone/base-leader-trait-development/Development/Normal';
import NormalMilitarism from '@civ-clone/base-leader-trait-militarism/Militarism/Normal';
import OttoVonBismarck from '@civ-clone/base-civilization-german/Leaders/OttoVonBismarck';
import Perfectionist from '@civ-clone/base-leader-trait-development/Development/Perfectionist';
import RamessesII from '@civ-clone/base-civilization-egyptian/Leaders/RamessesII';
import Roman from '@civ-clone/base-civilization-roman/Roman';
import Russian from '@civ-clone/base-civilization-russian/Russian';
import WinstonChurchill from '@civ-clone/base-civilization-english/Leaders/WinstonChurchill';
import withExtraLeaders from './withExtraLeaders';
import { AttitudeTrait } from './attitudes';

/**
 * The leaders of civilizations every game's rules have, which the add-on itself never brings (`catalogue`): those their
 *  own packages have, as no game's rules have them all, then base-civilizations' extra leaders. `register` gives a game
 *  the ones it lacks. New ones go at the end, as a random draw picks in this order.
 */
export const gameLeaders: [typeof Civilization, (typeof Leader)[]][] = (
  [
    [American, [AbrahamLincoln, GeorgeWashington]],
    [Egyptian, [RamessesII]],
    [English, [ElizabethI, WinstonChurchill]],
    [French, [NapoleonI]],
    [German, [FrederickTheGreat, OttoVonBismarck]],
    [Russian, [JosephStalin, CatherineTheGreat]],
    [Chinese, [MaoZedong]],
    [Greek, [AlexanderTheGreat]],
    [Indian, [MahatmaGandhi]],
    [Mongol, [GenghisKhan]],
    [Roman, [JuliusCaesar]],
  ] as [typeof Civilization, (typeof Leader)[]][]
).map(withExtraLeaders);

/**
 * Their attitudes (`attitudes`), for a game whose rules haven't that leader: Civilization's own for its leaders, Civilization II's
 *  for Catherine the Great, and the others' from how each ruled.
 */
export const gameLeaderAttitudes: [
  typeof Leader,
  AttitudeTrait,
  AttitudeTrait,
  AttitudeTrait
][] = [
  [AbrahamLincoln, Friendly, NormalDevelopment, Civilized],
  [GeorgeWashington, Friendly, Expansionist, NormalMilitarism],
  [RamessesII, NormalAggression, NormalDevelopment, Civilized],
  [ElizabethI, NormalAggression, Expansionist, NormalMilitarism],
  [WinstonChurchill, NormalAggression, Perfectionist, Militaristic],
  [NapoleonI, Aggressive, Expansionist, Civilized],
  [FrederickTheGreat, Aggressive, Perfectionist, Civilized],
  [OttoVonBismarck, Aggressive, Perfectionist, Militaristic],
  [JosephStalin, Aggressive, NormalDevelopment, Militaristic],
  [CatherineTheGreat, Aggressive, NormalDevelopment, Militaristic],
  [MaoZedong, NormalAggression, NormalDevelopment, Civilized],
  [AlexanderTheGreat, NormalAggression, Expansionist, Militaristic],
  [MahatmaGandhi, Friendly, Perfectionist, NormalMilitarism],
  [GenghisKhan, Aggressive, Expansionist, Militaristic],
  [JuliusCaesar, NormalAggression, Expansionist, Civilized],
];

export default gameLeaders;
