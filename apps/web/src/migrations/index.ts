import * as migration_20260929_223055_initial from './20260929_223055_initial';

export const migrations = [
  {
    up: migration_20260929_223055_initial.up,
    down: migration_20260929_223055_initial.down,
    name: '20260929_223055_initial'
  },
];
