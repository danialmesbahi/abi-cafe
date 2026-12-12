import { mergeConfig } from 'vitest/config'
import base from '../../vitest.config.mts'
import { requireTestCluster } from './environment'

requireTestCluster()
export default mergeConfig(base, { test: { include: ['tests/tasks/data.test.ts'], hookTimeout: 90_000 } })
