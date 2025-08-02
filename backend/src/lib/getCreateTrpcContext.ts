import type * as trpcExpress from '@trpc/server/adapters/express'
import { type ExpressRequest } from '../utils/types'
import type { AppContext } from './ctx'

export const getCreateTrpcContext =
    (appContext: AppContext) =>
    ({ req }: trpcExpress.CreateExpressContextOptions) => ({
        ...appContext,
        me: (req as ExpressRequest).user || null,
    })
