import { mergeConfig } from 'vitest/config'
import base from '../../vitest.config.mts'

export default mergeConfig(base, { test: { include: ['tests/shifts/*.test.ts'], hookTimeout: 60_000 } })
