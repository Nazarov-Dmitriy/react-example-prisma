import { zEmailRequired, zEnvNonemptyTrimmed, zNickRequired } from '@dl/shared/src/zod/zod'
import { z } from 'zod'

export const zSignUpTrpcInput = z.object({
    nick: zNickRequired,
    email: zEmailRequired,
    password: zEnvNonemptyTrimmed,
})
