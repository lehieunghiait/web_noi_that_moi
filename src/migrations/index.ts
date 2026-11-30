import * as migration_20261130_021007_initial from './20261130_021007_initial';
import * as migration_20261130_022131_email from './20261130_022131_email';

export const migrations = [
  {
    up: migration_20261130_021007_initial.up,
    down: migration_20261130_021007_initial.down,
    name: '20261130_021007_initial',
  },
  {
    up: migration_20261130_022131_email.up,
    down: migration_20261130_022131_email.down,
    name: '20261130_022131_email'
  },
];
