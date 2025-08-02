import { env } from './env'
import { promises as fs } from 'fs'
import path from 'path'
import { type User } from '@prisma/client'
import { type Record } from '@prisma/client/runtime/library'
import fg from 'fast-glob'
import Handlebars from 'handlebars'
import _ from 'lodash'
import { sendEmailThroughBrevo } from './brevo'
import { logger } from './logger'

const getHbrTemplates = _.memoize(async () => {
    const htmlPathsPattern = 'src/emails//dist/*.html'
    const htmlPaths = fg.sync(htmlPathsPattern)
    const hbrTemplates: Record<string, any> = {}
    for (const htmlPath of htmlPaths) {
        const templateName = path.basename(htmlPath, '.html')
        const htmlTemplate = await fs.readFile(htmlPath, 'utf8')
        hbrTemplates[templateName] = Handlebars.compile(htmlTemplate)
    }
    return hbrTemplates
})

const getEmialTemplate = async (templateName: string, templateVariables: Record<string, string> = {}) => {
    const hbrTemplates = await getHbrTemplates()
    const hbrTemplate = hbrTemplates[templateName]
    const html = hbrTemplate(templateVariables)
    return html
}

const sendEmail = async ({
    to,
    subject,
    templateName,
    templateVariables = {},
}: {
    to: string
    subject: string
    templateName: string
    templateVariables?: Record<string, any>
}) => {
    try {
        const fullTemplateVaraibles = {
            ...templateVariables,
            homeUrl: env.WEBAPP_URL,
        }
        const html = await getEmialTemplate(templateName, fullTemplateVaraibles)
        const { loggableResponse } = await sendEmailThroughBrevo({ to, html, subject })
        logger.info('sendEmail', 'sendEmail', {
            to,
            templateName,
            templateVariables,
            response: loggableResponse,
        })
        return { ok: true }
    } catch (error) {
        logger.error('email', error)
        return { ok: false }
    }
}

export const sendWelcomeEmail = async ({ user }: { user: Pick<User, 'nick' | 'email'> }) =>
    await sendEmail({
        to: user.email,
        subject: 'Thanks For Registration!',
        templateName: 'welcome',
        templateVariables: {
            userNick: user.nick,
            addIdeaUrl: `/`,
        },
    })

export const sendIdeaBlockedEmail = async ({ user }: { user: Pick<User, 'email'> }) =>
    await sendEmail({
        to: user.email,
        subject: 'Your Idea Blocked!',
        templateName: 'ideaBlocked',
        templateVariables: {
            ideaNick: 'ss',
        },
    })

export const sendMostLikedIdeasEmail = async ({
    user,
    ideas,
}: {
    user: Pick<User, 'email'>
    ideas: Array<Pick<any, 'nick' | 'name'>>
}) =>
    await sendEmail({
        to: user.email,
        subject: 'Most Liked Ideas!',
        templateName: 'mostLikedIdeas',
        templateVariables: {
            ideas: ideas.map((idea) => ({
                name: idea.name,
                addIdeaUrl: `/`,
            })),
        },
    })
