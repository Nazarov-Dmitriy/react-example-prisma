// import { omit } from '@dl/shared/src/omit'
import { trpcLoggedProcedure } from '../../../lib/trps'
import { zGetIdeasTrpcInput } from './input'

export const getIdeasTrpcRoute = trpcLoggedProcedure.input(zGetIdeasTrpcInput).query(
    // async ({ ctx, input }) =>
    // const rawIdeas = await ctx.prisma.idea.findMany({
    //     select: {
    //         id: true,
    //         nick: true,
    //         name: true,
    //         description: true,
    //         createdAt: true,
    //         serialNumber: true,
    //         author: {
    //             select: {
    //                 id: true,
    //                 nick: true,
    //                 name: true,
    //             },
    //         },
    //         ideasLikes: {
    //             select: {
    //                 id: true,
    //             },
    //             where: {
    //                 userId: ctx.me?.id,
    //             },
    //         },
    //         _count: {
    //             select: {
    //                 ideasLikes: true,
    //             },
    //         },
    //     },
    //     where: {
    //         blockedAt: null,
    //         ...(!input.search
    //             ? undefined
    //             : {
    //                   OR: [
    //                       {
    //                           name: {
    //                               contains: input.search,
    //                           },
    //                       },
    //                       {
    //                           description: {
    //                               contains: input.search,
    //                           },
    //                       },
    //                       {
    //                           text: {
    //                               contains: input.search,
    //                           },
    //                       },
    //                   ],
    //               }),
    //     },
    //     orderBy: [
    //         {
    //             createdAt: 'asc',
    //         },
    //         {
    //             serialNumber: 'asc',
    //         },
    //     ],
    //     cursor: input.cursor ? { serialNumber: input.cursor } : undefined,
    //     take: input.limit + 1,
    // })
    // const nextIdea = rawIdeas.at(input.limit)
    // const nextCursor = nextIdea?.serialNumber
    // const ideas = rawIdeas.map((idea) => {
    //     const isLikedByMe = !!idea?.ideasLikes.length
    //     const likesCount = idea?._count.ideasLikes || 0
    //     return { ...omit(idea, ['ideasLikes', '_count']), isLikedByMe, likesCount }
    // })
    // const ideasExceptNext = ideas.slice(0, input.limit)
    // return { ideas: ideasExceptNext, nextCursor }
    () => []
)
