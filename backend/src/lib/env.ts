/* eslint-disable node/no-process-env */
import fs from 'fs'
import path from 'path'
import { zEnvNonemptyTrimmed } from '@dl/shared/src/zod/zod'
import * as dotenv from 'dotenv'
import { z } from 'zod'

const findEnvFilePath = (dir: string, pathPart: string): string | null => {
    const maybeEnvFilePath = path.join(dir, pathPart)
    if (fs.existsSync(maybeEnvFilePath)) {
        return maybeEnvFilePath
    }
    if (dir === '/') {
        return null
    }
    return findEnvFilePath(path.dirname(dir), pathPart)
}
const webappEnvFilePath = findEnvFilePath(__dirname, 'webapp/.env')
if (webappEnvFilePath) {
    dotenv.config({ path: webappEnvFilePath, override: true })
    dotenv.config({ path: `${webappEnvFilePath}.${process.env.NODE_ENV}`, override: true })
}
const backendEnvFilePath = findEnvFilePath(__dirname, 'backend/.env')
if (backendEnvFilePath) {
    dotenv.config({ path: backendEnvFilePath, override: true })
    dotenv.config({ path: `${backendEnvFilePath}.${process.env.NODE_ENV}`, override: true })
}

const zEnv = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']),
    PORT: zEnvNonemptyTrimmed,
    HOST_ENV: z.enum(['local', 'production']),
    DATABASE_URL: zEnvNonemptyTrimmed.refine((val) => {
        if (process.env.NODE_ENV !== 'test') {
            return true
        }
        const [databaseUrl] = val.split('?')

        const [databaseName] = databaseUrl.split('/').reverse()
        return databaseName.includes('test')
    }, `Data base name should ends with "-test" on test environment`),
    JWT_SECRET: zEnvNonemptyTrimmed,
    PASSWORD_SALT: zEnvNonemptyTrimmed,
    INITIAL_ADMIN_PASSWORD: zEnvNonemptyTrimmed,
    WEBAPP_URL: zEnvNonemptyTrimmed,
    BREVO_API_KEY: zEnvNonemptyTrimmed,
    FROM_EMAIL_NAME: zEnvNonemptyTrimmed,
    FROM_EMAIL_ADDRESS: zEnvNonemptyTrimmed,
    DEBUG: z
        .string()
        .optional()
        .refine(
            (val) =>
                process.env.HOST_ENV === 'local' || process.env.NODE_ENV !== 'production' || (!!val && val.length > 0),
            'Required on not local host on production'
        ),
})

export const env = zEnv.parse(process.env)
