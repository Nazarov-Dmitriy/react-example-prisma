import { trpcLoggedProcedure } from '../../../../lib/trps'
import { zSetIdeaLikeIdeaTrpcInput } from './input'

export const setIdeaLikeTrpcRoute = trpcLoggedProcedure.input(zSetIdeaLikeIdeaTrpcInput).mutation(
    // async ({ ctx, input }) =>
    // const { ideaId, isLikeByMe } = input
    // if (!ctx.me) {
    //     throw new Error('UNAUTHORIZED')
    // }
    // const idea = await ctx.prisma.idea.findUnique({
    //     where: {
    //         id: ideaId,
    //     },
    // })
    // if (!idea) {
    //     throw new Error('NOT_FOUND')
    // }
    // if (isLikeByMe) {
    //     await ctx.prisma.ideaLike.upsert({
    //         where: {
    //             ideaId_userId: {
    //                 ideaId,
    //                 userId: ctx.me.id,
    //             },
    //         },
    //         create: {
    //             userId: ctx.me.id,
    //             ideaId,
    //         },
    //         update: {},
    //     })
    // } else {
    //     await ctx.prisma.ideaLike.delete({
    //         where: {
    //             ideaId_userId: {
    //                 ideaId,
    //                 userId: ctx.me.id,
    //             },
    //         },
    //     })
    // }
    // const likesCount = await ctx.prisma.ideaLike.count({
    //     where: {
    //         ideaId,
    //     },
    // })
    // return {
    //     idea: {
    //         id: idea.id,
    //         likesCount,
    //         isLikeByMe,
    //     },
    // }
    () => null
)
