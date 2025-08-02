import { zEnvNonemptyTrimmed } from '@dl/shared/src/zod/zod'
import { z } from 'zod'

export const zSetIdeaLikeIdeaTrpcInput = z.object({
    ideaId: zEnvNonemptyTrimmed,
    isLikeByMe: z.boolean(),
})
