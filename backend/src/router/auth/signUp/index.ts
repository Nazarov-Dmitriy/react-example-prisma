import { sendWelcomeEmail } from '../../../lib/email'
import { trpcLoggedProcedure } from '../../../lib/trps'
import { getPasswordHash } from '../../../utils/getPasswordHash'
import { signJWT } from '../../../utils/signJwt'
import { zSignUpTrpcInput } from './input'

export const signUpTrpcRoute = trpcLoggedProcedure.input(zSignUpTrpcInput).mutation(async ({ input, ctx }) => {
    const exUserNick = await ctx.prisma.user.findUnique({
        where: {
            nick: input.nick,
        },
    })

    if (exUserNick) {
        throw Error('Ник занят')
    }
    const exUserEmail = await ctx.prisma.user.findUnique({
        where: {
            email: input.email,
        },
    })

    if (exUserEmail) {
        throw Error('Email занят')
    }
    const user = await ctx.prisma.user.create({
        data: { nick: input.nick, password: getPasswordHash(input.password), email: input.email },
    })
    void sendWelcomeEmail({ user })
    const token = signJWT(user.id)
    return { token }
})
