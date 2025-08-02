// import { sendIdeaBlockedEmail } from '../../../../lib/email'
import { trpcLoggedProcedure } from '../../../../lib/trps'
// import { canBlockIdeas } from '../../../../utils/can'
import { zBlockdeaTrpcInput } from './input'

export const blockIdeaTrpcRoute = trpcLoggedProcedure.input(zBlockdeaTrpcInput).mutation(
    // async ({ ctx, input }) =>
    // const { ideaId } = input
    // if (!canBlockIdeas(ctx.me)) {
    //     throw new Error('PERMISSION_DENIED')
    // }
    // const idea = await ctx.prisma.idea.findUnique({
    //     where: {
    //         id: ideaId,
    //     },
    //     include: {
    //         author: true,
    //     },
    // })
    // if (!idea) {
    //     throw new Error('NOT_FOUND')
    // }
    // await ctx.prisma.idea.update({
    //     where: {
    //         id: ideaId,
    //     },
    //     data: {
    //         blockedAt: new Date(),
    //     },
    // })
    // void sendIdeaBlockedEmail({ user: idea.author, idea })
    () => true
)
