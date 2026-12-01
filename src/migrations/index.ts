import * as migration_20261130_021007_initial from './20261130_021007_initial';
import * as migration_20261130_022131_email from './20261130_022131_email';
import * as migration_20261130_065812_s3_storage from './20261130_065812_s3_storage';
import * as migration_20261201_012100_cart_checkout from './20261201_012100_cart_checkout';
import * as migration_20261201_034659_updated_by from './20261201_034659_updated_by';

export const migrations = [
  {
    up: migration_20261130_021007_initial.up,
    down: migration_20261130_021007_initial.down,
    name: '20261130_021007_initial',
  },
  {
    up: migration_20261130_022131_email.up,
    down: migration_20261130_022131_email.down,
    name: '20261130_022131_email',
  },
  {
    up: migration_20261130_065812_s3_storage.up,
    down: migration_20261130_065812_s3_storage.down,
    name: '20261130_065812_s3_storage',
  },
  {
    up: migration_20261201_012100_cart_checkout.up,
    down: migration_20261201_012100_cart_checkout.down,
    name: '20261201_012100_cart_checkout',
  },
  {
    up: migration_20261201_034659_updated_by.up,
    down: migration_20261201_034659_updated_by.down,
    name: '20261201_034659_updated_by'
  },
];
