import {
  CivilizationTrait,
  civilizationEntry,
  civilizationTable,
} from '@civ-clone/civ3/civilization/civilizationTable';
import {
  Arabian,
  Egyptian,
  Japanese,
  Russian,
  Viking,
  Zulu,
} from '@civ-clone/civ3/civilization/Civilizations';
import Argentine from '@civ-clone/base-civilizations/Argentine/Argentine';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Danish from '@civ-clone/base-civilizations/Danish/Danish';
import { Legionary, Scout } from '@civ-clone/civ3/unit/Units';
import { buildableBy } from '@civ-clone/civ3/unit/lib/civilizationUnits';
import { expect } from 'chai';
import { hasCivilizationTrait } from '@civ-clone/civ3/civilization/lib/hasCivilizationTrait';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';
import { instance as cityNameRegistryInstance } from '@civ-clone/core-civilization/CityNameRegistry';
import { instance as civilizationRegistryInstance } from '@civ-clone/core-civilization/CivilizationRegistry';
import { instance as leaderRegistryInstance } from '@civ-clone/core-civilization/LeaderRegistry';
import { instance as traitRegistryInstance } from '@civ-clone/core-civilization/TraitRegistry';
// As a game loads them: Civilization III's own rules, then the add-on, then this glue.
import '@civ-clone/civ3/civilization';
import '@civ-clone/civilizations';
import added from '@civ-clone/civilizations/added';
import { startingAdvances } from '../index';
import profiles from '../profiles';

const names = (types: { name: string }[]): string[] =>
  types.map(({ name }) => name).sort();

describe('civilizations-civ3', (): void => {
  it('adds the 42 civilizations Civilization III hasn’t got after its own 31, which get the leaders they lack', (): void => {
    const all = civilizationRegistryInstance.entries();

    expect(all).to.have.lengthOf(73);
    expect(names(all.slice(0, 31))).to.eql(
      names(civilizationTable.map(({ civilization }) => civilization))
    );
    expect(names(all.slice(31))).to.eql(names(added));
    civilizationTable.forEach((entry) => {
      expect(
        civilizationEntry(entry.civilization) === entry,
        entry.civilization.name
      ).to.equal(true);

      const leaders = leaderRegistryInstance.getByCivilization(
        entry.civilization
      );

      // The rules' own leader is first.
      expect(leaders[0] === entry.leader, entry.civilization.name).to.equal(
        true
      );
      leaders.forEach((leader) =>
        expect(
          traitRegistryInstance.getByLeader(leader),
          leader.name
        ).to.have.lengthOf(3)
      );
    });
  });

  it('gives civilizations the rules have the leaders they lack, after the rules’ own', (): void => {
    const leadersOf = (CivilizationType: typeof Civilization): string[] =>
      leaderRegistryInstance
        .getByCivilization(CivilizationType)
        .map(({ name }) => name);

    expect(leadersOf(Russian)).to.eql([
      'CatherineTheGreat',
      'JosephStalin',
      'PeterTheGreat',
    ]);
    expect(leadersOf(Egyptian)).to.eql([
      'Cleopatra',
      'RamessesII',
      'Hatshepsut',
    ]);
    expect(leadersOf(Viking)).to.eql(['RagnarLodbrok', 'HaraldHardrada']);
    expect(leadersOf(Arabian)).to.eql([
      'HarunAlRashid',
      'AbdAlMalik',
      'ArwaAlSulayhi',
      'Saladin',
    ]);
    expect(leadersOf(Zulu)).to.eql(['Shaka']);
  });

  it('tells the rules of every one of them, and of no other', (): void => {
    expect(names(profiles.map(([civilization]) => civilization))).to.eql(
      names(added)
    );
    added.forEach((civilization) => {
      const entry = civilizationEntry(civilization)!;

      expect(new Set(entry.traits).size, civilization.name).to.equal(2);
      expect(new Set(entry.advances).size, civilization.name).to.equal(2);
      expect(entry.favours === entry.shuns, civilization.name).to.equal(false);
    });
  });

  it('makes each as good at things as one of the rules’ own is', (): void => {
    const of = (civilization: typeof Civilization, trait: CivilizationTrait) =>
      hasCivilizationTrait(
        { civilization: () => new (civilization as any)() } as any,
        trait
      );

    expect(of(Argentine, 'expansionist')).to.equal(true);
    expect(of(Danish, 'seafaring')).to.equal(true);
    expect(of(Danish, 'expansionist')).to.equal(false);
    // Which only the Expansionist build.
    expect(buildableBy(Scout, Argentine)).to.equal(true);
    expect(buildableBy(Scout, Danish)).to.equal(false);
    // Rome's own.
    expect(buildableBy(Legionary, Argentine)).to.equal(false);
  });

  it('starts each with the advances one of the rules’ own as good at the same would', (): void =>
    civilizationTable
      // Who have The Wheel in place of Warrior Code.
      .filter(({ civilization }) => civilization !== Japanese)
      .forEach(({ civilization, traits, advances }) =>
        expect(names(startingAdvances(traits)), civilization.name).to.eql(
          names(advances)
        )
      ));

  it('gives each leaders with attitudes, a colour and a capital', (): void =>
    added.forEach((civilization) => {
      const leaders = leaderRegistryInstance.getByCivilization(civilization);

      expect(leaders, civilization.name).not.to.be.empty;
      leaders.forEach((leader) =>
        expect(
          traitRegistryInstance.getByLeader(leader),
          leader.name
        ).to.have.lengthOf(3)
      );
      expect(
        attributeRegistryInstance
          .getByCivilization(civilization)
          .some((attribute) => attribute.name() === 'colors'),
        civilization.name
      ).to.equal(true);
      expect(
        cityNameRegistryInstance.filter(
          (name) => name.civilization() === civilization && name.capital()
        ),
        civilization.name
      ).to.have.lengthOf(1);
    }));

  it('names no two cities the same', (): void => {
    const all = cityNameRegistryInstance
      .entries()
      .map((name) => name.name().toLowerCase());

    expect(all.filter((name, index) => all.indexOf(name) !== index)).to.eql([]);
  });
});
