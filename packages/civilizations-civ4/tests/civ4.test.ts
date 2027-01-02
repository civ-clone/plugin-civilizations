import {
  civilizationOf,
  civilizationTable,
} from '@civ-clone/civ4/civilizations/civilizationTable';
import {
  knownLeader,
  leaderTable,
} from '@civ-clone/civ4/civilizations/leaderTable';
import { leaderTraits, startingAdvances } from '../profiles';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Danish from '@civ-clone/base-civilizations/Danish/Danish';
import Leader from '@civ-clone/core-civilization/Leader';
import { advanceTable } from '@civ-clone/civ4/science/advanceTable';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';
import { instance as cityNameRegistryInstance } from '@civ-clone/core-civilization/CityNameRegistry';
import { instance as civilizationRegistryInstance } from '@civ-clone/core-civilization/CivilizationRegistry';
import { expect } from 'chai';
import { instance as leaderRegistryInstance } from '@civ-clone/core-civilization/LeaderRegistry';
import { instance as traitRegistryInstance } from '@civ-clone/core-civilization/TraitRegistry';
import { traits } from '@civ-clone/civ4/tables/traits';
// As a game loads them: Civilization IV's own rules, then the add-on, then this glue.
import '@civ-clone/civ4/civilizations';
import '@civ-clone/civilizations';
import added from '@civ-clone/civilizations/added';
import '../index';

const names = (types: { name: string }[]): string[] =>
    types.map(({ name }) => name).sort(),
  leadersOf = (CivilizationType: object): (typeof Leader)[] =>
    leaderRegistryInstance.getByCivilization(
      CivilizationType as typeof Civilization
    ) as unknown as (typeof Leader)[],
  traitsOf = (LeaderType: typeof Leader): string[] | undefined =>
    knownLeader(new (LeaderType as any)() as Leader)?.traits;

describe('civilizations-civ4', (): void => {
  it('adds the 39 civilizations Civilization IV hasn’t got after its own 34', (): void => {
    const all = civilizationRegistryInstance.entries();

    expect(all).to.have.lengthOf(73);
    expect(names(all.slice(0, 34))).to.eql(
      names(civilizationTable.map(({ civilization }) => civilization))
    );
    expect(names(all.slice(34))).to.eql(names(added));
  });

  it('keeps the rules’ own leaders first, and what they are good at', (): void =>
    civilizationTable.forEach(({ civilization, leaders }) => {
      expect(
        leadersOf(civilization)
          .slice(0, leaders.length)
          .every((leader, index) => leader === leaders[index].leader),
        civilization.name
      ).to.equal(true);
      leaders.forEach(({ leader, traits }) =>
        expect(traitsOf(leader), leader.name).to.eql(traits)
      );
    }));

  it('tells the rules of every civilization and leader it brings, and of no other', (): void => {
    const own = new Set(leaderTable.map(({ leader }) => leader)),
      brought = civilizationRegistryInstance
        .entries()
        .flatMap(leadersOf)
        .filter((leader) => !own.has(leader));

    expect(
      names(startingAdvances.map(([civilization]) => civilization))
    ).to.eql(names(added));
    expect(names(leaderTraits.map(([leader]) => leader))).to.eql(
      names(brought)
    );
    brought.forEach((leader) =>
      expect(
        traitRegistryInstance.getByLeader(leader as any),
        leader.name
      ).to.have.lengthOf(3)
    );
  });

  it('makes each leader good at two things, unlike any other of their civilization', (): void => {
    const known = new Set(traits.map(({ key }) => key));

    civilizationRegistryInstance.entries().forEach((civilization) => {
      const each = leadersOf(civilization).map((leader) => {
        const of = traitsOf(leader)!;

        expect(new Set(of).size, leader.name).to.equal(2);
        expect(
          of.every((trait) => known.has(trait)),
          leader.name
        ).to.equal(true);

        return [...of].sort().join();
      });

      expect(new Set(each).size, civilization.name).to.equal(each.length);
    });
  });

  it('starts each civilization with two advances that need no other', (): void => {
    const first = new Set(
      civilizationTable.flatMap(({ entry }) =>
        Object.keys(entry.freeTechs ?? {})
      )
    );

    startingAdvances.forEach(([civilization, advances]) => {
      expect(new Set(advances).size, civilization.name).to.equal(2);
      advances.forEach((advance) => {
        expect(first.has(advance), civilization.name).to.equal(true);
        expect(
          advanceTable.some(({ entry }) => entry.key === advance)
        ).to.equal(true);
      });
    });

    expect(
      civilizationOf({
        civilization: () => new (Danish as any)(),
      } as unknown as Parameters<typeof civilizationOf>[0])?.freeTechs
    ).to.eql({ Fishing: 1, Agriculture: 1 });
  });

  it('gives each a leader, a colour and one capital', (): void =>
    added.forEach((civilization) => {
      expect(leadersOf(civilization), civilization.name).not.to.be.empty;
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
