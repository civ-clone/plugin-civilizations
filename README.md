# plugin-civilizations

Every civilization civ-clone has, as a plugin any game can be played with (civ-clone/web-renderer#2298). Ticked in
New Game's Rules section, it adds the civilizations the game's own rules don't have, with their leaders and what the
rules need of them. A civilization the rules have already is left to them, but
for leaders they lack: with Civilization's rules the Russians have Joseph Stalin, and get Catherine the Great and Peter
the Great.

| Package              | What it is                                                                                                                                                                                                                                                                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `civilizations`      | The add-on (`civ-clone.addOn: { id: 'civilizations' }`): each civilization, its leaders and their attitudes (aggression, development and militarism, the traits Civilization and Civilization II both give their leaders).                                                                                                                   |
| `civilizations-civ1` | With Civilization's rules (`civ1-civilization`): a national theme for each, borrowed from one of Civilization's own until they have their own (civ-clone/web-renderer#801), a start tile on every Earth map, and `civ1-earth-generator`'s rule that keeps two whose starts there are too close off the same Earth map, registered for these. |
| `civilizations-civ2` | With Civilization II's rules (`civ2-civilization`): a place on its Earth for each it hasn't got, by the latitude and longitude of its capital, and `civ2-earth-generator`'s rule that keeps two whose starts there are too close off the same Earth, registered for these.                                                                   |
| `civilizations-civ3` | With Civilization III's rules (`civ3`): what each it hasn't got is good at, what it knows from the start, the governments it likes and can't abide in others, and its culture group.                                                                                                                                                         |
| `civilizations-civ4` | With Civilization IV's rules (`civ4`): what each it hasn't got knows from the start, and what each leader it hasn't got is good at.                                                                                                                                                                                                          |
| `ui-civilizations`   | The renderer's part: the names, and the tradition each one's buildings are built in on the 3D map.                                                                                                                                                                                                                                           |

Today it has the twelve that came from `civ1-world-civilizations` (civ-clone/web-renderer#466), and Civilization II's four that Civilization hasn't got:

| Civilization  | Leaders                         |
| ------------- | ------------------------------- |
| Sioux         | Sitting Bull                    |
| Incas         | Pachacuti, Huayna Capac         |
| Brazilians    | Pedro II                        |
| Malians       | Mansa Musa, Sundiata Keita      |
| Kongolese     | Mvemba a Nzinga, Nzinga Mbande  |
| Ethiopians    | Menelik II, Haile Selassie      |
| Vikings       | Ragnar Lodbrok, Harald Hardrada |
| Khmer         | Jayavarman VII, Suryavarman II  |
| Indonesians   | Gajah Mada, Gitarja             |
| Japanese      | Oda Nobunaga, Tokugawa Ieyasu   |
| Australians   | John Curtin                     |
| Chukchi       | Amulyat Khergyntov              |
| Carthaginians | Hannibal Barca                  |
| Celts         | Brennus                         |
| Persians      | Xerxes I                        |
| Spanish       | Isabella I, Philip II           |

After them come the 43 of [base-civilizations](https://github.com/civ-clone/base-civilizations)' `roster`, from the Serbs
to the Arabs, Byzantines and the rest of Civilization III's, and the Holy Roman Empire. Its extra leaders join the
civilizations above, and those every game has (`gameLeaders`), so every civilization and leader of Civilization III and
Civilization IV can be played in any game: 73 civilizations, with 237 leaders.

Each of the sixteen above comes from its own `base-civilization-*` package (people, nation, colours, city names, leaders). Their Earth start
tiles were placed together with Civilization's own 14, at least 5 tiles from any other, by `civ1-earth-generator`'s
`tools/earth-maps`. Civilization II's four were placed after them, on the land nearest their capitals, so many are too
close to a neighbour to play beside it on an Earth map: there, the one added later in New Game, or drawn at random, is
left out (core-world-generator's `CivilizationAllowed`). On a random map every civilization can play.

The attitudes of Civilization II's four leaders are its own, from its leaders' attack, expand and civilize; Philip II
has Isabella I's.

Civilization II has 21 civilizations of its own, so with its rules the add-on brings the other 52. Civilization III has
31, and gets the other 42. None of those has a unit of its own, so a golden age comes to them only from Wonders.
Civilization IV has 34, with 52 leaders, and gets the other 39, and 185 leaders besides. None of those has a unit or
a building of its own, and its computer players take each to be of an ordinary
temper towards others: how they build and expand goes by the add-on's attitudes.

City states are an add-on of their own, [plugin-city-states](https://github.com/civ-clone/plugin-city-states). Neither needs
the other, and with both ticked any of these civilizations can be a city state.

## Order

The civilizations are registered in that order, after the rules' own: a random draw picks from the registry in order, so changing it
changes which civilizations a seeded game gets.

## Building and testing

```bash
pnpm install --ignore-scripts
npm test
```

The compiled `.js` files are committed, as web-renderer installs these packages from GitHub.
