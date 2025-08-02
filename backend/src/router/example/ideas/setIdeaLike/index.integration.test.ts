// import { appContext, createIdeaWithAuthor, createUser, getTrpcCaller } from '../../../../test/integration'

describe('setIdeaLike', () => {
    // it('create like', async () => {
    //     const { idea } = await createIdeaWithAuthor({ number: 1 })
    //     const liker = await createUser({ number: 2 })
    //     const trpcCallerForLiker = getTrpcCaller(liker)
    // const result = await trpcCallerForLiker.trpcRouter.setIdeaLike({
    //     ideaId: idea.id,
    //     // ideaId: idea.id,
    //     isLikeByMe: true,
    // })
    // const ideaLikes = await appContext.prisma.ideaLike.findMany()
    // expect(ideaLikes).toHaveLength(1)
    // expect(ideaLikes[0]).toMatchObject({
    //     ideaId: idea.id,
    //     userId: liker.id,
    // })
    // expect(result).toMatchObject({
    //     idea: {
    //         isLikeByMe: true,
    //         likesCount: 1,
    //     },
    // })
    // })
    // it('remove like', async () => {
    //     const { idea } = await createIdeaWithAuthor({ number: 1 })
    //     const liker = await createUser({ number: 2 })
    //     const trpcCallerForLiker = getTrpcCaller(liker)
    //     const result1 = await trpcCallerForLiker.trpcRouter.setIdeaLike({
    //         ideaId: idea.id,
    //         isLikeByMe: true,
    //     })
    //     expect(result1).toMatchObject({
    //         idea: {
    //             isLikeByMe: true,
    //             likesCount: 1,
    //         },
    //     })
    //     const result2 = await trpcCallerForLiker.trpcRouter.setIdeaLike({
    //         ideaId: idea.id,
    //         isLikeByMe: false,
    //     })
    //     expect(result2).toMatchObject({
    //         idea: {
    //             isLikeByMe: false,
    //             likesCount: 0,
    //         },
    //     })
    //     const ideaLikes = await appContext.prisma.ideaLike.findMany()
    //     expect(ideaLikes).toHaveLength(0)
    // })
})
