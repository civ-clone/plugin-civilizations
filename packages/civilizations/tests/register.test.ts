import {
  Carthaginian,
  Celtic,
  Japanese,
  Persian,
  Sioux,
  Spanish,
  Viking,
} from '../Civilizations';
import AttributeRegistry from '@civ-clone/core-civilization/AttributeRegistry';
import CityNameRegistry from '@civ-clone/core-civilization/CityNameRegistry';
import { RagnarLodbrok, HaraldHardrada } from '../Leaders';
import CivilizationRegistry from '@civ-clone/core-civilization/CivilizationRegistry';
import LeaderRegistry from '@civ-clone/core-civilization/LeaderRegistry';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
import catalogue from '../catalogue';
import gameLeaders from '../gameLeaders';
import CatherineTheGreat from '@civ-clone/base-civilization-russian/Leaders/CatherineTheGreat';
import JosephStalin from '@civ-clone/base-civilization-russian/Leaders/JosephStalin';
import PeterTheGreat from '@civ-clone/base-civilizations/ExtraLeaders/Russian/PeterTheGreat';
import { expect } from 'chai';
import register, { claimCityName } from '../register';
import Czech from '@civ-clone/base-civilizations/Czech/Czech';
import Slovak from '@civ-clone/base-civilizations/Slovak/Slovak';
import Sumerian from '@civ-clone/base-civilizations/Sumerian/Sumerian';
import Tuvan from '@civ-clone/base-civilizations/Tuvan/Tuvan';
import Babylonian from '@civ-clone/base-civilization-babylonian/Babylonian';
import CityName from '@civ-clone/core-civilization/CityName';
import Russian from '@civ-clone/base-civilization-russian/Russian';
import {
  cityStates,
  extraCityNames,
  extraLeaders,
} from '@civ-clone/base-civilizations/roster';

describe('register', (): void => {
  it("fills a game's own registries with every civilization, in the catalogue's order", (): void => {
    const game = {
      attributes: new AttributeRegistry(),
      cityNames: new CityNameRegistry(),
      civilizations: new CivilizationRegistry(),
      leaders: new LeaderRegistry(),
      traits: new TraitRegistry(),
    };

    expect(register(game)).to.eql(catalogue.map(([Type]) => Type));
    expect(game.civilizations.entries()).to.eql(
      catalogue.map(([Type]) => Type)
    );
    expect(game.leaders.entries()).to.eql(
      catalogue.flatMap(([, leaders]) => leaders)
    );
    expect(game.traits.entries()).to.have.lengthOf(game.leaders.length * 3);
  });

  it("leaves the civilizations a game's rules have to those rules, but for leaders they lack", (): void => {
    const game = {
      attributes: new AttributeRegistry(),
      cityNames: new CityNameRegistry(),
      civilizations: new CivilizationRegistry(),
      leaders: new LeaderRegistry(),
      traits: new TraitRegistry(),
    };

    // As Civilization II registers its own, these seven among them.
    const own = [
      Japanese,
      Viking,
      Sioux,
      Carthaginian,
      Celtic,
      Persian,
      Spanish,
    ];

    game.civilizations.register(...own);
    game.leaders.register(RagnarLodbrok);

    const added = register(game);

    expect(added).to.have.lengthOf(catalogue.length - own.length);
    expect(added).to.not.include.members(own);
    expect(game.civilizations.entries()).to.have.lengthOf(catalogue.length);
    expect(
      game.attributes
        .entries()
        .filter((attribute) => own.includes(attribute.civilization()))
    ).to.be.empty;
    expect(
      game.cityNames
        .entries()
        .filter((cityName) =>
          own.includes(cityName.civilization() as typeof Carthaginian)
        )
    ).to.be.empty;
    // The rules' own leader once and first, with the attitudes they give, which here is none.
    expect(game.leaders.getByCivilization(Viking)).to.eql([
      RagnarLodbrok,
      HaraldHardrada,
    ]);
    expect(
      game.traits.entries().filter((trait) => trait.leader() === RagnarLodbrok)
    ).to.be.empty;
    expect(
      game.traits.entries().filter((trait) => trait.leader() === HaraldHardrada)
    ).to.have.lengthOf(3);
  });

  it('gives civilizations only the rules have the leaders they lack, with attitudes', (): void => {
    const game = {
      attributes: new AttributeRegistry(),
      cityNames: new CityNameRegistry(),
      civilizations: new CivilizationRegistry(),
      leaders: new LeaderRegistry(),
      traits: new TraitRegistry(),
    };

    game.civilizations.register(...gameLeaders.map(([Type]) => Type));
    game.leaders.register(CatherineTheGreat);

    const added = register(game);

    expect(added).to.not.include(Russian);
    expect(game.leaders.getByCivilization(Russian)).to.eql([
      CatherineTheGreat,
      JosephStalin,
      PeterTheGreat,
    ]);
    gameLeaders
      .flatMap(([, leaders]) => leaders)
      .forEach((LeaderType) => {
        expect(
          game.leaders.filter((Registered) => Registered === LeaderType),
          LeaderType.name
        ).to.have.lengthOf(1);
        expect(
          game.traits
            .entries()
            .filter((trait) => trait.leader() === LeaderType),
          LeaderType.name
        ).to.have.lengthOf(LeaderType === CatherineTheGreat ? 0 : 3);
      });
  });

  it("has every one of base-civilizations' extra leaders, each once", (): void => {
    const leaders = [...catalogue, ...gameLeaders].flatMap(
      ([, leaders]) => leaders
    );

    expect(new Set(leaders).size).to.equal(leaders.length);
    expect(leaders).to.include.members(
      extraLeaders.flatMap(([, extra]) => extra)
    );
  });

  it('gives every leader in the catalogue its attitudes', (): void => {
    const game = {
      attributes: new AttributeRegistry(),
      cityNames: new CityNameRegistry(),
      civilizations: new CivilizationRegistry(),
      leaders: new LeaderRegistry(),
      traits: new TraitRegistry(),
    };

    register(game);

    catalogue
      .flatMap(([, leaders]) => leaders)
      .forEach((LeaderType) =>
        expect(
          game.traits
            .entries()
            .filter((trait) => trait.leader() === LeaderType),
          LeaderType.name
        ).to.have.lengthOf(3)
      );
  });

  it('gives the civilizations whose packages register nothing their attributes and city names, the capital first', (): void => {
    const game = {
      attributes: new AttributeRegistry(),
      cityNames: new CityNameRegistry(),
      civilizations: new CivilizationRegistry(),
      leaders: new LeaderRegistry(),
      traits: new TraitRegistry(),
    };

    register(game);

    [Carthaginian, Celtic, Persian, Spanish].forEach((CivilizationType) => {
      const names = game.cityNames
        .entries()
        .filter((name) => name.civilization() === CivilizationType);

      expect(
        game.attributes
          .getByCivilization(CivilizationType)
          .map((attribute) => attribute.name()),
        CivilizationType.name
      ).to.include.members(['people', 'nation', 'colors']);
      expect(names.length, CivilizationType.name).to.be.greaterThan(1);
      expect(names[0].capital(), CivilizationType.name).to.true;
      expect(
        names.slice(1).some((name) => name.capital()),
        CivilizationType.name
      ).to.false;
    });
  });

  it("gives base-civilizations' civilizations Civilization's spare names they have, and names another moves to them", (): void => {
    const game = {
      attributes: new AttributeRegistry(),
      cityNames: new CityNameRegistry(),
      civilizations: new CivilizationRegistry(),
      leaders: new LeaderRegistry(),
      traits: new TraitRegistry(),
    };

    // As Civilization does: Prague among its spare names, Kyzyl the Russians', Ur and Babilim the Babylonians'.
    game.civilizations.register(Babylonian, Russian);
    game.cityNames.register(
      new CityName('Prague', null),
      // One the game has already, as a package registers its own, and one nobody has.
      new CityName('babilim', null),
      new CityName('Atlantis', null),
      new CityName('Kyzyl', Russian),
      new CityName('Babilim', Babylonian, true),
      new CityName('Ur', Babylonian),
      new CityName('Bratislava', Russian)
    );

    register(game);

    const holders = (name: string) =>
      game.cityNames
        .entries()
        .filter((cityName) => cityName.name() === name)
        .map((cityName) => [cityName.civilization(), cityName.capital()]);

    expect(holders('Prague')).to.eql([[Czech, true]]);
    expect(holders('Kyzyl')).to.eql([[Tuvan, true]]);
    expect(holders('Ur')).to.eql([[Sumerian, true]]);
    expect(holders('Babilim')).to.eql([[Babylonian, true]]);
    expect(holders('babilim')).to.eql([]);
    expect(holders('Atlantis')).to.eql([[null, false]]);
    // Not a name base-civilizations moves, so the Slovaks go without, and their next name is their capital.
    expect(holders('Bratislava')).to.eql([[Russian, false]]);
    expect(
      game.cityNames
        .entries()
        .filter((cityName) => cityName.civilization() === Slovak)[0]
        .capital()
    ).to.true;
    // Babylon's own extra names, as the game has the Babylonians.
    expect(holders('Dur-Kurigalzu')).to.eql([[Babylonian, false]]);
  });

  it('gives no civilization extra names when the game lacks it', (): void => {
    const game = {
      attributes: new AttributeRegistry(),
      cityNames: new CityNameRegistry(),
      civilizations: new CivilizationRegistry(),
      leaders: new LeaderRegistry(),
      traits: new TraitRegistry(),
    };

    register(game);

    extraCityNames.forEach(
      ([CivilizationType]) =>
        expect(
          game.cityNames
            .entries()
            .filter((cityName) => cityName.civilization() === CivilizationType)
        ).to.be.empty
    );
  });

  it("claims a name no one has, or only spares and the civilization it's moved from", (): void => {
    const cityNames = new CityNameRegistry();

    cityNames.register(
      new CityName('Prague', null),
      new CityName('Kyzyl', Russian),
      new CityName('Moscow', Russian)
    );

    expect(claimCityName(cityNames, 'Nowhere', Czech)).to.true;
    expect(claimCityName(cityNames, 'Prague', Czech)).to.true;
    expect(claimCityName(cityNames, 'Kyzyl', Czech)).to.false;
    expect(claimCityName(cityNames, 'Kyzyl', Tuvan)).to.true;
    expect(claimCityName(cityNames, 'Moscow', Tuvan)).to.false;
    expect(cityNames.entries().map((cityName) => cityName.name())).to.eql([
      'Moscow',
    ]);
  });

  it('treats names differing only in case as one, as the registry does', (): void => {
    const cityNames = new CityNameRegistry();

    cityNames.register(
      new CityName('prague', null),
      new CityName('kyzyl', Russian),
      new CityName('MOSCOW', Russian)
    );

    expect(claimCityName(cityNames, 'Prague', Czech)).to.true;
    expect(claimCityName(cityNames, 'Kyzyl', Tuvan)).to.true;
    expect(claimCityName(cityNames, 'Moscow', Tuvan)).to.false;
    expect(cityNames.entries().map((cityName) => cityName.name())).to.eql([
      'MOSCOW',
    ]);
  });

  it("never takes a civilization's capital, even a name moved from it", (): void => {
    const cityNames = new CityNameRegistry();

    cityNames.register(new CityName('Ur', Babylonian, true));

    expect(claimCityName(cityNames, 'Ur', Sumerian)).to.false;
    expect(cityNames.entries()).to.have.length(1);
  });

  // The City states add-on is loaded first, and a city state's city is its capital, so a civilization here with the same
  //  name in its list would go without it.
  it("has no city name that's a city state's", (): void => {
    const game = {
        attributes: new AttributeRegistry(),
        cityNames: new CityNameRegistry(),
        civilizations: new CivilizationRegistry(),
        leaders: new LeaderRegistry(),
        traits: new TraitRegistry(),
      },
      taken = cityStates.flatMap(([, , , names]) =>
        names.map((name) => name.toLowerCase())
      );

    register(game);

    expect(
      [
        ...game.cityNames.entries().map((cityName) => cityName.name()),
        ...extraCityNames.flatMap(([, names]) => names),
      ].filter((name) => taken.includes(name.toLowerCase()))
    ).to.eql([]);
  });
});
