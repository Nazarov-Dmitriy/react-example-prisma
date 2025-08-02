import { zEnvNonemptyTrimmed } from '@dl/shared/src/zod/zod'
import { z } from 'zod'

export const zBlockdeaTrpcInput = z.object({
    ideaId: zEnvNonemptyTrimmed,
})
