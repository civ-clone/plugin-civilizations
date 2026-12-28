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
import tribes from '@civ-clone/civ2-earth-generator/tribes';
// As a game loads them: Civilization II's own rules, then the add-on, then this glue.
import '@civ-clone/civ2-civilization';
import '@civ-clone/civilizations';
import added from '@civ-clone/civilizations/added';
import '../index';

describe('civilizations-civ2', (): void => {
  it('adds the 43 civilizations Civilization II hasn’t got after its own 21, which it leaves alone', (): void => {
    const all = civilizationRegistryInstance.entries();

    expect(all).to.have.lengthOf(64);
    expect([...all.slice(0, 21)]).to.have.members([...tribes]);
    expect(all.slice(21)).to.eql(added);
    // Each tribe keeps its one leader, with one trait on each of the three axes.
    tribes.forEach((Tribe) => {
      const leaders = leaderRegistryInstance.getByCivilization(Tribe);

      expect(leaders, Tribe.name).to.have.lengthOf(1);
      expect(
        traitRegistryInstance.getByLeader(leaders[0]!),
        Tribe.name
      ).to.have.lengthOf(3);
    });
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
      starts = (): Map<typeof Civilization, { x: number; y: number }> =>
        startsOn(map, earthStartPlaceRegistryInstance);

    it(`starts each of them on the ${name} Earth`, (): void =>
      expect(
        added
          .filter((CivilizationType) => !starts().has(CivilizationType))
          .map((CivilizationType) => CivilizationType.name)
      ).to.eql([]));

    it(`leaves room on the ${name} Earth for far more than a game has, none too close`, (): void => {
      const chosen: (typeof Civilization)[] = [],
        found = starts(),
        topology = createTopology('staggered-iso', map.width, map.height);

      [...added, ...tribes].forEach((CivilizationType) => {
        if (civilizationAllowed(CivilizationType, chosen, on)) {
          chosen.push(CivilizationType);
        }
      });

      // 41, 56 and 60 or more of the 64, smallest Earth first.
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
        expect(starts().get(Tribe), Tribe.name).to.eql({ x, y })
      ));
  });
});
