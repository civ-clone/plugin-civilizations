import Civilization from '@civ-clone/core-civilization/Civilization';
import { civilizationAllowed } from '@civ-clone/core-world-generator/Rules/CivilizationAllowed';
import { earthMaps } from '@civ-clone/civ2-earth-generator/EarthMaps';
import { createTopology } from '@civ-clone/core-world/topologies';
import { expect } from 'chai';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';
import { instance as civilizationRegistryInstance } from '@civ-clone/core-civilization/CivilizationRegistry';
import { instance as earthStartPlaceRegistryInstance } from '@civ-clone/core-world-generator/EarthStartPlaceRegistry';
import { instance as leaderRegistryInstance } from '@civ-clone/core-civilization/LeaderRegistry';
import { instance as traitRegistryInstance } from '@civ-clone/core-civilization/TraitRegistry';
import { startsOn } from '@civ-clone/civ2-earth-generator/startTiles';
import { tooClose } from '@civ-clone/civ2-earth-generator/registerCivilizationAllowed';
import leaderRows from '@civ-clone/civ2-civilization/data/leaders';
import tribes from '@civ-clone/civ2-earth-generator/tribes';
// As a game loads them: Civilization II's own rules, then the add-on, then this glue.
import {
  English,
  Persian,
  Russian,
  Viking,
  Zulu,
} from '@civ-clone/civ2-civilization/Civilizations';
import '@civ-clone/civ2-civilization';
import '@civ-clone/civilizations';
import added from '@civ-clone/civilizations/added';
import '../index';

describe('civilizations-civ2', (): void => {
  it('adds the 52 civilizations Civilization II hasn’t got after its own 21, which get the leaders they lack', (): void => {
    const all = civilizationRegistryInstance.entries();

    expect(all).to.have.lengthOf(73);
    expect([...all.slice(0, 21)]).to.have.members([...tribes]);
    expect(all.slice(21)).to.eql(added);
    // Each tribe's own leader is first, and every one has one trait on each of the three axes.
    tribes.forEach((Tribe) => {
      const leaders = leaderRegistryInstance.getByCivilization(Tribe);

      expect(leaders[0], Tribe.name).to.equal(
        leaderRows.find(({ Leader }) => Leader.civilization() === Tribe)!.Leader
      );
      leaders.forEach((LeaderType) =>
        expect(
          traitRegistryInstance.getByLeader(LeaderType),
          LeaderType.name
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
    expect(leadersOf(English)).to.eql([
      'ElizabethI',
      'WinstonChurchill',
      'Victoria',
    ]);
    expect(leadersOf(Viking)).to.eql(['RagnarLodbrok', 'HaraldHardrada']);
    expect(leadersOf(Persian)).to.eql([
      'XerxesI',
      'CyrusTheGreat',
      'DariusI',
      'Boran',
    ]);
    expect(leadersOf(Zulu)).to.eql(['Shaka']);
  });

  it('gives each a leader with attitudes, and a colour', (): void =>
    added.forEach((CivilizationType) => {
      const leaders =
        leaderRegistryInstance.getByCivilization(CivilizationType);

      expect(leaders, CivilizationType.name).not.to.be.empty;
      leaders.forEach((LeaderType) =>
        expect(
          traitRegistryInstance.getByLeader(LeaderType),
          LeaderType.name
        ).to.have.lengthOf(3)
      );
      expect(
        attributeRegistryInstance
          .getByCivilization(CivilizationType)
          .some((attribute) => attribute.name() === 'colors'),
        CivilizationType.name
      ).to.equal(true);
    }));

  it('gives each a place on the Earth', (): void =>
    added.forEach((CivilizationType) =>
      expect(
        earthStartPlaceRegistryInstance.getByCivilization(CivilizationType),
        CivilizationType.name
      ).not.to.equal(null)
    ));

  earthMaps.forEach((map) => {
    const name = `${map.width}x${map.height}`,
      on = {
        topologyId: 'staggered-iso',
        generatorId: 'earth',
        width: map.width,
        height: map.height,
      },
      // Found once: each search goes over the whole map's places.
      found = startsOn(map, earthStartPlaceRegistryInstance);

    it(`starts each of them on the ${name} Earth`, (): void =>
      expect(
        added
          .filter((CivilizationType) => !found.has(CivilizationType))
          .map((CivilizationType) => CivilizationType.name)
      ).to.eql([]));

    it(`leaves room on the ${name} Earth for far more than a game has, none too close`, (): void => {
      const chosen: (typeof Civilization)[] = [],
        topology = createTopology('staggered-iso', map.width, map.height);

      [...added, ...tribes].forEach((CivilizationType) => {
        if (civilizationAllowed(CivilizationType, chosen, on)) {
          chosen.push(CivilizationType);
        }
      });

      // 43, 56 and 66 of the 73, smallest Earth first.
      expect(chosen.length).to.be.at.least(40);
      added
        .filter((CivilizationType) => chosen.includes(CivilizationType))
        .forEach((CivilizationType) =>
          chosen
            .filter((Other) => Other !== CivilizationType && found.has(Other))
            .forEach((Other) => {
              const from = found.get(CivilizationType)!,
                to = found.get(Other)!;

              expect(
                topology.steps(from.x, from.y, to.x, to.y),
                `${CivilizationType.name} and ${Other.name}`
              ).to.be.above(tooClose);
            })
        );
    });

    it(`leaves the tribes' own starts on the ${name} Earth where they are`, (): void =>
      map.startTiles.forEach(([Tribe, { x, y }]) =>
        expect(found.get(Tribe), Tribe.name).to.eql({ x, y })
      ));
  });
});
