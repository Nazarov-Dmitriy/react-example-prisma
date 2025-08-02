import { toClientMe } from '../../lib/models'
import { trpcLoggedProcedure } from '../../lib/trps'

export const getMeTrpcRoute = trpcLoggedProcedure.query(({ ctx }) => ({ me: toClientMe(ctx.me) }))
