import { Japanese, Sioux, Viking } from '../Civilizations';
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
      civilizations: new CivilizationRegistry(),
      leaders: new LeaderRegistry(),
      traits: new TraitRegistry(),
    };

    // As Civilization II registers its own Japanese, Vikings and Sioux.
    game.civilizations.register(Japanese, Viking, Sioux);

    const added = register(game);

    expect(added).to.have.lengthOf(9);
    expect(added).to.not.include.members([Japanese, Viking, Sioux]);
    expect(game.civilizations.entries()).to.have.lengthOf(12);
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
});
