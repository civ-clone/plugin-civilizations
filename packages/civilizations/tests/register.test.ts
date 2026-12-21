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
import { expect } from 'chai';
import register from '../register';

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

  it("leaves the civilizations a game's rules have to those rules, with their leaders", (): void => {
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

    const added = register(game);

    expect(added).to.have.lengthOf(catalogue.length - own.length);
    expect(added).to.not.include.members(own);
    expect(game.civilizations.entries()).to.have.lengthOf(catalogue.length);
    expect(game.attributes.entries()).to.be.empty;
    expect(game.cityNames.entries()).to.be.empty;
    expect(game.leaders.entries()).to.not.include.members([
      RagnarLodbrok,
      HaraldHardrada,
    ]);
    expect(
      game.traits.entries().filter((trait) => trait.leader() === RagnarLodbrok)
    ).to.be.empty;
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
});
