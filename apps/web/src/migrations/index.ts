import * as migration_20260929_223055_initial from './20260929_223055_initial';
import * as migration_20260930_015645_v2_music from './20260930_015645_v2_music';
import * as migration_20260930_022547_v2_menu_taste from './20260930_022547_v2_menu_taste';

export const migrations = [
  {
    up: migration_20260929_223055_initial.up,
    down: migration_20260929_223055_initial.down,
    name: '20260929_223055_initial',
  },
  {
    up: migration_20260930_015645_v2_music.up,
    down: migration_20260930_015645_v2_music.down,
    name: '20260930_015645_v2_music',
  },
  {
    up: migration_20260930_022547_v2_menu_taste.up,
    down: migration_20260930_022547_v2_menu_taste.down,
    name: '20260930_022547_v2_menu_taste'
  },
];
