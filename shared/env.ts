/* eslint-disable node/no-process-env */
import { z } from 'zod'
import { zEnvNonemptyTrimmed } from './src/zod/zod'

declare global {
    const webappEnvFromBackend: Record<string, string> | undefined
}

// eslint-disable-next-line no-undef
const windowEnv = typeof webappEnvFromBackend !== 'undefined' ? webappEnvFromBackend : {}

const getSharedEnvVariable = (key: string) =>
    windowEnv[`VITE_${key}`] || windowEnv[key] || process.env[`VITE_${key}`] || process.env[key]

const sharedEnvRaw = {
    WEBAPP_URL: getSharedEnvVariable('WEBAPP_URL'),
}

const zEnv = z.object({
    WEBAPP_URL: zEnvNonemptyTrimmed,
})

export const sharedEnv = zEnv.parse(sharedEnvRaw)
