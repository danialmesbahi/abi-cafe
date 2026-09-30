import * as migration_20260929_223055_initial from './20260929_223055_initial';
import * as migration_20260930_015645_v2_music from './20260930_015645_v2_music';

export const migrations = [
  {
    up: migration_20260929_223055_initial.up,
    down: migration_20260929_223055_initial.down,
    name: '20260929_223055_initial',
  },
  {
    up: migration_20260930_015645_v2_music.up,
    down: migration_20260930_015645_v2_music.down,
    name: '20260930_015645_v2_music'
  },
];
