// Each civilization's attributes and city names, which its package registers as it is imported.
import '@civ-clone/base-civilization-sioux';
import '@civ-clone/base-civilization-inca';
import '@civ-clone/base-civilization-brazilian';
import '@civ-clone/base-civilization-malian';
import '@civ-clone/base-civilization-kongo';
import '@civ-clone/base-civilization-ethiopian';
import '@civ-clone/base-civilization-viking';
import '@civ-clone/base-civilization-khmer';
import '@civ-clone/base-civilization-indonesian';
import '@civ-clone/base-civilization-japanese';
import '@civ-clone/base-civilization-australian';
import '@civ-clone/base-civilization-chukchi';
import added from './added';
import register from './register';

// The plugin loader imports this for its side effects, after the game's rule set: everything goes into the module
//  registries, which are the default game's.
added.push(...register());

export { register };
export default register;
