import { env } from './lib/env'
import cors from 'cors'
import express from 'express'
import { applyCron } from './lib/cron'
import { type AppContext, createAppContext } from './lib/ctx'
import { logger } from './lib/logger'
import { applyPassportToExpressApp } from './lib/passport'
import { applyServeWebApp } from './lib/serveWebApp'
import { applyTrpcToExpressApp } from './lib/trps'
import { trpcRouter } from './router'
import { presetDb } from './scripts/presetDb'

void (async () => {
    let ctx: AppContext | null = null
    try {
        ctx = createAppContext()
        await presetDb(ctx)
        const expressApp = express()
        expressApp.use(cors())
        applyCron(ctx)
        applyPassportToExpressApp(expressApp, ctx)
        void applyTrpcToExpressApp(expressApp, ctx, trpcRouter)
        await applyServeWebApp(expressApp)
        expressApp.listen(env.PORT, () => {
            logger.info('app', 'Listening at http://localhost:3000')
        })
    } catch (error) {
        logger.error('app', error)
        await ctx?.stop()
    }
})()
