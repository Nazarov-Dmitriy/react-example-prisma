import { zEnvNonemptyTrimmed, zNickRequired, zStringMin } from '@dl/shared/src/zod/zod'
import { z } from 'zod'

export const zCreateIdeaTrpcInput = z.object({
    name: zEnvNonemptyTrimmed,
    nick: zNickRequired,
    description: zEnvNonemptyTrimmed,
    text: zStringMin(20),
})
