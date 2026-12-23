import * as Civilizations from '@civ-clone/civilizations/Civilizations';
import * as Leaders from '@civ-clone/civilizations/Leaders';
import Aggressive from '@civ-clone/base-leader-trait-aggression/Aggression/Aggressive';
import Civilized from '@civ-clone/base-leader-trait-militarism/Militarism/Civilized';
import Expansionist from '@civ-clone/base-leader-trait-development/Development/Expansionist';
import Friendly from '@civ-clone/base-leader-trait-aggression/Aggression/Friendly';
import Militaristic from '@civ-clone/base-leader-trait-militarism/Militarism/Militaristic';
import NormalAggression from '@civ-clone/base-leader-trait-aggression/Aggression/Normal';
import NormalDevelopment from '@civ-clone/base-leader-trait-development/Development/Normal';
import NormalMilitarism from '@civ-clone/base-leader-trait-militarism/Militarism/Normal';
import Perfectionist from '@civ-clone/base-leader-trait-development/Development/Perfectionist';
import Civilization from '@civ-clone/core-civilization/Civilization';
import CityNameRegistry from '@civ-clone/core-civilization/CityNameRegistry';
import Leader from '@civ-clone/core-civilization/Leader';
import { earthMaps } from '@civ-clone/civ1-earth-generator/EarthMaps';
import HexOddRTopology from '@civ-clone/core-world/HexOddRTopology';
import World from '@civ-clone/core-world/World';
import { hexEarthMaps } from '@civ-clone/civ1-earth-generator/HexEarthMaps';
import { distanceOn, startOn, tooClose } from '../registerCivilizationAllowed';
import {
  Roman,
  Zulu,
  Greek,
  French,
} from '@civ-clone/civ1-civilization/Civilizations';
import { civilizationAllowed } from '@civ-clone/core-world-generator/Rules/CivilizationAllowed';
import earthStartTiles from '../EarthStartTiles';
import registerCiv1CityNames from '@civ-clone/civ1-civilization/registerCityNames';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { expect } from 'chai';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';
import { instance as cityNameRegistryInstance } from '@civ-clone/core-civilization/CityNameRegistry';
import { instance as civilizationRegistryInstance } from '@civ-clone/core-civilization/CivilizationRegistry';
import { instance as earthStartTileRegistryInstance } from '@civ-clone/civ1-earth-generator/EarthStartTileRegistry';
import { instance as leaderRegistryInstance } from '@civ-clone/core-civilization/LeaderRegistry';
import { instance as traitRegistryInstance } from '@civ-clone/core-civilization/TraitRegistry';
// As a game loads them: Civilization's own rules, then the add-on, then this glue.
import '@civ-clone/civ1-civilization';
import '@civ-clone/civ1-earth-generator/registerEarthStartTiles';
import '@civ-clone/civilizations';
import {
  cityStates,
  civilizations as roster,
} from '@civ-clone/base-civilizations/roster';
import catalogue from '@civ-clone/civilizations/catalogue';
import '../index';

const rostered = roster.map(([CivilizationType]) => CivilizationType),
  civilizations = [
    ...(Object.values(Civilizations) as (typeof Civilization)[]),
    ...rostered,
  ],
  // Civilization II's, placed after the others, where they are (`EarthStartTiles`).
  fromCiv2: (typeof Civilization)[] = [
    Civilizations.Carthaginian,
    Civilizations.Celtic,
    Civilizations.Persian,
    Civilizations.Spanish,
  ],
  cityStateTypes = cityStates.map(([CivilizationType]) => CivilizationType),
  // The 12 placed with Civilization's own 14, at least 5 apart.
  spaced = earthStartTiles.filter(
    ([CivilizationType]) =>
      !fromCiv2.includes(CivilizationType) &&
      !rostered.includes(CivilizationType) &&
      !cityStateTypes.includes(CivilizationType)
  ),
  leaders = catalogue.flatMap(([, leaders]) => leaders),
  axes = [
    [Friendly, NormalAggression, Aggressive],
    [Perfectionist, NormalDevelopment, Expansionist],
    [Militaristic, NormalMilitarism, Civilized],
  ];

describe('civilizations-civ1', (): void => {
  it("registers the 50 civilizations after Civilization's own 14", (): void => {
    expect(civilizations).to.have.lengthOf(50);

    civilizations.forEach((CivilizationType) =>
      expect(
        civilizationRegistryInstance
          .entries()
          .filter((Registered) => Registered === CivilizationType)
      ).to.have.lengthOf(1)
    );
  });

  it('gives each civilization a people, a nation, two colours, a national theme and a leader', (): void => {
    civilizations.forEach((CivilizationType) => {
      const names = attributeRegistryInstance
        .getByCivilization(CivilizationType)
        .map((attribute) => attribute.name());

      expect(names).to.include.members([
        'people',
        'nation',
        'colors',
        'nationalTheme',
      ]);
      expect(leaderRegistryInstance.getByCivilization(CivilizationType)).to.not
        .be.empty;
    });
  });

  it("registers every leader, with one trait on each of Civ1's three axes", (): void => {
    expect(leaders.length).to.be.at.least(100);
    expect(Object.values(Leaders)).to.have.lengthOf(25);
    expect(leaders).to.include.members(Object.values(Leaders));

    leaders.forEach((LeaderType) => {
      expect(
        leaderRegistryInstance
          .entries()
          .filter((Registered) => Registered === LeaderType)
      ).to.have.lengthOf(1);
      expect(civilizations).to.include(LeaderType.civilization());

      const traits = traitRegistryInstance
        .entries()
        .filter((trait) => trait.leader() === LeaderType);

      axes.forEach((axis) =>
        expect(
          traits.filter((trait) =>
            axis.some((TraitType) => trait instanceof TraitType)
          ),
          `${LeaderType.name}`
        ).to.have.lengthOf(1)
      );
    });
  });

  earthMaps.forEach((map) => {
    const size = `${map.width}x${map.height}`,
      rows = map.terrain.split('\n'),
      starts = [
        ...map.startTiles.map(([, coordinates]) => coordinates),
        ...spaced.map(([, startTiles]) => startTiles[size]),
      ];

    it(`starts each civilization on Grassland, Plains or River at ${map.width} x ${map.height}`, (): void => {
      earthStartTiles.forEach(([, startTiles]) => {
        const { x, y } = startTiles[size];

        expect('GPR').to.include(rows[y][x]);
      });
    });

    it(`keeps the 26 starts, Civilization's own included, at least 5 apart at ${map.width} x ${map.height}`, (): void => {
      starts.forEach((a, i) =>
        starts.slice(i + 1).forEach((b) => {
          const dx = Math.abs(a.x - b.x);

          expect(
            Math.hypot(Math.min(dx, map.width - dx), a.y - b.y)
          ).to.be.at.least(5);
        })
      );
    });
  });

  hexEarthMaps.forEach((map) => {
    const { width, height } = map.map,
      key = `hex-odd-r/${map.generatorId}/${width}x${height}`,
      topology = new HexOddRTopology(width, height),
      gap = map.generatorId === 'earth-civ5' && width === 56 ? 4 : 5,
      starts = [
        ...map.startTiles.map(([, coordinates]) => coordinates),
        ...spaced.map(([, startTiles]) => startTiles[key]),
      ];

    it(`keeps the 26 starts, Civilization's own included, at least ${gap} hexes apart on ${key}`, (): void => {
      expect(starts).to.have.lengthOf(26);

      starts.forEach(({ x, y }) => {
        expect(x).to.be.within(0, width - 1);
        expect(y).to.be.within(0, height - 1);
      });

      starts.forEach((a, i) =>
        starts
          .slice(i + 1)
          .forEach((b) =>
            expect(topology.distance(a.x, a.y, b.x, b.y)).to.be.at.least(gap)
          )
      );
    });

    it(`gives each civilization its start on ${key}`, (): void => {
      const world = {
        width: () => width,
        height: () => height,
        topologyId: () => 'hex-odd-r',
        generatorId: () => map.generatorId,
        get: (x: number, y: number) => ({ x, y }),
      } as unknown as World;

      earthStartTiles.forEach(([CivilizationType, startTiles]) =>
        expect(
          earthStartTileRegistryInstance.getStartTileByCivilizationAndWorld(
            CivilizationType,
            world
          )
        ).to.eql(startTiles[key])
      );
    });
  });

  it("registers each civilization's Earth start tiles", (): void => {
    civilizations.forEach((CivilizationType) =>
      expect(
        earthStartTileRegistryInstance
          .entries()
          .filter(
            (startTile) => startTile.civilizationType() === CivilizationType
          )
      ).to.have.lengthOf(1)
    );
  });

  [
    ...earthMaps.map(({ width, height, startTiles }) => ({
      map: { topologyId: 'square', generatorId: 'earth', width, height },
      startTiles,
    })),
    ...hexEarthMaps.map(
      ({ generatorId, map: { width, height }, startTiles }) => ({
        map: { topologyId: 'hex-odd-r', generatorId, width, height },
        startTiles,
      })
    ),
  ].forEach(({ map, startTiles }) => {
    const name = `${map.topologyId}/${map.generatorId}/${map.width}x${map.height}`;

    it(`starts Civilization II's four off every other start, and its neighbours, on ${name}`, (): void => {
      const others = [
        ...startTiles.map(([, coordinates]) => coordinates),
        ...spaced.map(([CivilizationType]) => startOn(CivilizationType, map)!),
      ];

      fromCiv2.forEach((CivilizationType, index) => {
        const start = startOn(CivilizationType, map);

        expect(start, CivilizationType.name).to.not.null;
        [
          ...others,
          ...fromCiv2.slice(0, index).map((Other) => startOn(Other, map)!),
        ].forEach((other) =>
          expect(
            distanceOn(map, start!, other),
            CivilizationType.name
          ).to.be.at.least(2)
        );
      });
    });

    it(`lets a civilization play beside another only if their starts are far enough apart, one of them the add-on's, on ${name}`, (): void => {
      [...civilizations, Roman, Zulu, Greek, French].forEach(
        (CivilizationType) =>
          expect(startOn(CivilizationType, map), CivilizationType.name).to.not
            .null
      );

      [...civilizations, Roman, Zulu, Greek, French].forEach((A) =>
        [...civilizations, Roman, Zulu, Greek, French].forEach((B) => {
          if (A === B) {
            return;
          }

          const a = startOn(A, map),
            b = startOn(B, map),
            apart =
              !(civilizations.includes(A) || civilizations.includes(B)) ||
              a === null ||
              b === null ||
              distanceOn(map, a, b) > tooClose;

          expect(
            civilizationAllowed(A, [B], map),
            `${A.name} beside ${B.name}`
          ).to.equal(apart);
        })
      );
    });
  });

  it("measures as Civilization does: the longer axis plus half the shorter, the short way round, and hexes' steps", (): void => {
    const square = {
        topologyId: 'square',
        generatorId: 'earth',
        width: 80,
        height: 50,
      },
      hex = {
        topologyId: 'hex-odd-r',
        generatorId: 'earth',
        width: 80,
        height: 52,
      };

    expect(distanceOn(square, { x: 10, y: 10 }, { x: 14, y: 11 })).to.equal(4);
    expect(distanceOn(square, { x: 10, y: 10 }, { x: 13, y: 13 })).to.equal(4);
    expect(distanceOn(square, { x: 1, y: 10 }, { x: 78, y: 10 })).to.equal(3);
    expect(distanceOn(square, { x: 5, y: 1 }, { x: 5, y: 48 })).to.equal(3);
    expect(distanceOn(hex, { x: 10, y: 10 }, { x: 13, y: 10 })).to.equal(3);
    expect(distanceOn(hex, { x: 1, y: 10 }, { x: 78, y: 10 })).to.equal(3);
    expect(tooClose).to.equal(4);
  });

  it('keeps known neighbours apart on each grid, and lets Huge hexes hold Carthage and Rome', (): void => {
    const map = (topologyId: string, width: number, height: number) => ({
      topologyId,
      generatorId: 'earth',
      width,
      height,
    });

    expect(
      civilizationAllowed(
        Civilizations.Persian,
        [Civilizations.Spanish],
        map('square', 80, 50)
      )
    ).to.true;
    expect(
      civilizationAllowed(
        Civilizations.Spanish,
        [French],
        map('square', 104, 65)
      )
    ).to.false;
    expect(
      civilizationAllowed(
        Civilizations.Celtic,
        [French],
        map('hex-odd-r', 80, 52)
      )
    ).to.false;
    expect(
      civilizationAllowed(
        Civilizations.Carthaginian,
        [Roman],
        map('hex-odd-r', 128, 80)
      )
    ).to.true;
    // A square Earth size without a map of its own is played on the original's.
    expect(
      civilizationAllowed(
        Civilizations.Carthaginian,
        [Roman],
        map('square', 100, 60)
      )
    ).to.false;
  });

  it('keeps the Carthaginians off Normal Earth beside the Romans, and lets them both play on a random map', (): void => {
    const earth = {
        topologyId: 'square',
        generatorId: 'earth',
        width: 80,
        height: 50,
      },
      random = { ...earth, generatorId: null };

    expect(civilizationAllowed(Civilizations.Carthaginian, [Roman], earth)).to
      .false;
    expect(civilizationAllowed(Roman, [Civilizations.Carthaginian], earth)).to
      .false;
    expect(civilizationAllowed(Civilizations.Carthaginian, [Zulu], earth)).to
      .true;
    expect(civilizationAllowed(Civilizations.Carthaginian, [Roman], random)).to
      .true;
  });

  // Civ1's spare names go to any civilization that has run out of its own, so one of these there could name two cities:
  //  these take theirs (Prague, Dublin, Utica…) out of the spares.
  it("takes the city names it shares with Civ1's spare names out of the spares", (): void => {
    const spare = new CityNameRegistry();

    registerCiv1CityNames(spare);

    const spareNames = spare.entries().map((cityName) => cityName.name()),
      names = cityNameRegistryInstance
        .entries()
        .filter((cityName) =>
          civilizations.includes(cityName.civilization() as typeof Civilization)
        )
        .map((cityName) => cityName.name()),
      left = cityNameRegistryInstance
        .entries()
        .filter((cityName) => cityName.civilization() === null)
        .map((cityName) => cityName.name());

    expect(names).to.not.be.empty;
    expect(spareNames).to.include.members(['Prague', 'Utica']);
    expect(names.filter((name) => left.includes(name))).to.eql([]);
    expect(names).to.include.members([
      'Prague',
      'Dublin',
      'Lisbon',
      'Toronto',
      'Utica',
    ]);
  });

  [
    ...earthMaps.map(({ width, height, startTiles }) => ({
      map: { topologyId: 'square', generatorId: 'earth', width, height },
      startTiles,
    })),
    ...hexEarthMaps.map(
      ({ generatorId, map: { width, height }, startTiles }) => ({
        map: { topologyId: 'hex-odd-r', generatorId, width, height },
        startTiles,
      })
    ),
  ].forEach(({ map, startTiles }) => {
    const name = `${map.topologyId}/${map.generatorId}/${map.width}x${map.height}`;

    it(`gives each of base-civilizations' civilizations a start of its own, off Civilization's, on ${name}`, (): void => {
      const taken = new Set<string>([
        ...startTiles.map(([, { x, y }]) => `${x},${y}`),
        ...earthStartTiles
          .filter(([CivilizationType]) => !rostered.includes(CivilizationType))
          .map(([CivilizationType]) => {
            const { x, y } = startOn(CivilizationType, map)!;

            return `${x},${y}`;
          }),
      ]);

      rostered.forEach((CivilizationType) => {
        const start = startOn(CivilizationType, map);

        expect(start, CivilizationType.name).to.not.be.null;

        const key = `${start!.x},${start!.y}`;

        expect(taken.has(key), CivilizationType.name).to.be.false;

        taken.add(key);
      });
    });

    it(`gives each city state a start of its own, near no civilization it can play beside, on ${name}`, (): void => {
      const taken = new Set<string>([
        ...startTiles.map(([, { x, y }]) => `${x},${y}`),
        ...earthStartTiles
          .filter(
            ([CivilizationType]) => !cityStateTypes.includes(CivilizationType)
          )
          .map(([CivilizationType]) => {
            const { x, y } = startOn(CivilizationType, map)!;

            return `${x},${y}`;
          }),
      ]);

      cityStateTypes.forEach((CityStateType) => {
        const start = startOn(CityStateType, map);

        expect(start, CityStateType.name).to.not.be.null;

        const key = `${start!.x},${start!.y}`;

        expect(taken.has(key), CityStateType.name).to.be.false;

        taken.add(key);
        startTiles.forEach(([CivilizationType, other]) => {
          const near = distanceOn(map, start!, other) <= tooClose;

          // Whichever of the two is chosen first.
          expect(
            civilizationAllowed(CityStateType, [CivilizationType], map)
          ).to.equal(!near);
          expect(
            civilizationAllowed(CivilizationType, [CityStateType], map)
          ).to.equal(!near);
        });
      });
    });

    it(`still seats a full game of 7, each far enough from the rest, on ${name}`, (): void => {
      const starts = [
          ...startTiles.map(([, coordinates]) => coordinates),
          ...earthStartTiles.map(
            ([CivilizationType]) => startOn(CivilizationType, map)!
          ),
        ],
        seated: typeof starts = [];

      starts.forEach((start) => {
        if (seated.every((other) => distanceOn(map, start, other) > tooClose)) {
          seated.push(start);
        }
      });

      expect(seated.length).to.be.at.least(7);
    });
  });

  it('names every leader and city state for the page, in ui-civilizations', (): void => {
    const en = readFileSync(
        resolve(__dirname, '../../ui-civilizations/translations/en.ts'),
        'utf8'
      )
        // The names, and not the add-on's own words after them.
        .split("addResources('en', 'civilization'")[1]
        .split('\n});')[0],
      missing = [
        ...leaders,
        ...cityStates.flatMap(([, leaders]) => leaders),
      ].filter(
        (LeaderType) => !en.includes(`'Leader.${LeaderType.name}.name':`)
      );

    expect(missing.map((LeaderType) => LeaderType.name)).to.be.empty;
    cityStateTypes.forEach(({ name }) =>
      ['name', 'nation', 'plural'].forEach((key) =>
        expect(en, `${name}.${key}`).to.include(`'${name}.${key}':`)
      )
    );
  });

  it("borrows a Civ1 civilization's national theme", (): void => {
    const themeOf = (CivilizationType: typeof Civilization) =>
      attributeRegistryInstance
        .getByCivilization(CivilizationType)
        .filter((attribute) => attribute.name() === 'nationalTheme')
        .map((attribute) => attribute.value());

    expect(themeOf(Civilizations.Malian)).to.eql([{ long: 10, short: 24 }]);
    expect(themeOf(Civilizations.Viking)).to.eql([{ long: 11, short: 25 }]);
    expect(themeOf(Civilizations.Inca)).to.eql(themeOf(Civilizations.Chukchi));

    civilizations.forEach((CivilizationType) =>
      expect(themeOf(CivilizationType)).to.have.lengthOf(1)
    );
  });
});
