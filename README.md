# plugin-civilizations

Every civilization civ-clone has, as a plugin any game can be played with (civ-clone/web-renderer#2298). Ticked in
New Game's Rules section, it adds the civilizations the game's own rules don't have, with their leaders and what the
rules need of them. A civilization the rules have already is left to them.

| Package              | What it is                                                                                                                                                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `civilizations`      | The add-on (`civ-clone.addOn: { id: 'civilizations' }`): each civilization, its leaders and their attitudes (aggression, development and militarism, the traits Civilization and Civilization II both give their leaders). |
| `civilizations-civ1` | With Civilization's rules (`civ1-civilization`): a national theme for each, borrowed from one of Civilization's own until they have their own (civ-clone/web-renderer#801), and a start tile on every Earth map.           |
| `ui-civilizations`   | The renderer's part: the names, and the tradition each one's buildings are built in on the 3D map.                                                                                                                         |

Today it has the twelve that came from `civ1-world-civilizations` (civ-clone/web-renderer#466):

| Civilization | Leaders                         |
| ------------ | ------------------------------- |
| Sioux        | Sitting Bull                    |
| Incas        | Pachacuti, Huayna Capac         |
| Brazilians   | Pedro II                        |
| Malians      | Mansa Musa, Sundiata Keita      |
| Kongolese    | Mvemba a Nzinga, Nzinga Mbande  |
| Ethiopians   | Menelik II, Haile Selassie      |
| Vikings      | Ragnar Lodbrok, Harald Hardrada |
| Khmer        | Jayavarman VII, Suryavarman II  |
| Indonesians  | Gajah Mada, Gitarja             |
| Japanese     | Oda Nobunaga, Tokugawa Ieyasu   |
| Australians  | John Curtin                     |
| Chukchi      | Amulyat Khergyntov              |

Each comes from its own `base-civilization-*` package (people, nation, colours, city names, leaders). Their Earth start
tiles were placed together with Civilization's own 14, at least 5 tiles from any other, by `civ1-earth-generator`'s
`tools/earth-maps`.

They are registered in that order, after the rules' own: a random draw picks from the registry in order, so changing it
changes which civilizations a seeded game gets.

## Building and testing

```bash
pnpm install --ignore-scripts
npm test
```

The compiled `.js` files are committed, as web-renderer installs these packages from GitHub.
