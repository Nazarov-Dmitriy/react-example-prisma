import { zEnvNonemptyTrimmed } from '@dl/shared/src/zod/zod'
import { z } from 'zod'

export const zSignInTrpcInput = z.object({
    nick: zEnvNonemptyTrimmed,
    password: zEnvNonemptyTrimmed,
})
