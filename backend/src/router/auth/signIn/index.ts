import { trpcLoggedProcedure } from '../../../lib/trps'
import { getPasswordHash } from '../../../utils/getPasswordHash'
import { signJWT } from '../../../utils/signJwt'
import { zSignInTrpcInput } from './input'

export const signInTrpcRoute = trpcLoggedProcedure.input(zSignInTrpcInput).mutation(async ({ input, ctx }) => {
    const user = await ctx.prisma.user.findFirst({
        where: {
            nick: input.nick,
            password: getPasswordHash(input.password),
        },
    })

    if (!user) {
        throw Error('Не правильный логин или пароль')
    }

    const token = signJWT(user.id)

    return { token }
})
