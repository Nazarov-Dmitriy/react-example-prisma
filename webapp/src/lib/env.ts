import { zEnvNonemptyTrimmed } from '@dl/shared/src/zod/zod'
import { z } from 'zod'

export const zEnv = z.object({
    VITE_BACKEND_URL: zEnvNonemptyTrimmed,
    VITE_WEBAPP_URL: zEnvNonemptyTrimmed,
    NODE_ENV: z.enum(['development', 'production']),
})

const envFromBackend = (window as any).webappEnvFromBackend
// eslint-disable-next-line node/no-process-env
export const env = zEnv.parse(envFromBackend?.replaceMeWithPublicEnv ? process.env : envFromBackend)
