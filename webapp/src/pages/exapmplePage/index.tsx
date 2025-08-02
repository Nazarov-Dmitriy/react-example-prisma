// import type { TrpcRouterOutput } from '@dl/backend/src/router'
// import { canBlockIdeas } from '@dl/backend/src/utils/can'
import { zGetIdeasTrpcInput } from '@dl/backend/src/router/example/getIdeas/input'
import { useFormik } from 'formik'
import { withZodSchema } from 'formik-validator-zod'
import { useMemo } from 'react'
import InfiniteScroll from 'react-infinite-scroller'
import { useDebounceValue } from 'usehooks-ts'
import { Input } from '../../component/form/input'
import { Loader } from '../../component/loader/Loader'
// import { useMe } from '../../lib/provider/ctx'
import { trpc } from '../../lib/trpc'

export const MianPage = () => {
    const formik = useFormik({
        initialValues: {
            search: '',
        },
        validate: withZodSchema(zGetIdeasTrpcInput.pick({ search: true })),
        onSubmit: () => {},
    })
    const [search] = useDebounceValue(formik.values.search, 500)
    const { data, isError, isLoading, hasNextPage, fetchNextPage, isFetchingNextPage } = trpc.getIdeas.useInfiniteQuery(
        {
            search,
            limit: 1,
        },
        {
            getNextPageParam: (lastpage) => {
                // return lastpage.nextCursor as any
                return lastpage
            },
        }
    )
    // const me = useMe()
    // const dataPeges = useMemo(() => data?.pages.flatMap((page) => page.ideas) || [], [data])
    const dataPeges = useMemo(() => data?.pages.flatMap((page) => page) || [], [data])

    return (
        <div className="flex flex-col gap-2 mx-5 grow">
            <title>Get Ideas</title>

            <div className="">
                <Input maxWidth={100} label="Search" name="search" formik={formik} />
            </div>
            {isLoading ? (
                <Loader type="page" color="red" />
            ) : isError ? (
                <p>Error...</p>
            ) : !data.pages[0].length ? (
                // ) : !data.pages[0].ideas.length ? (
                <p className="text-green-500">Nothing found by search</p>
            ) : (
                <div className="">
                    <InfiniteScroll
                        threshold={150}
                        loadMore={() => {
                            if (!isFetchingNextPage && hasNextPage) {
                                void fetchNextPage()
                            }
                        }}
                        hasMore={hasNextPage}
                        useWindow={true}
                        key={1}
                    >
                        {dataPeges.map(() => {
                            return (
                                <div
                                    className="flex flex-col ring-1 ring-amber-600 rounded-2xl p-3 mx-2 gap-2"
                                    // key={idea.id}
                                >
                                    {/* <p>{idea.name}</p>
                                    <p>{idea.description}</p>
                                    <p>{format(idea.createdAt, 'yyyy-MM-dd:HH:mm')}</p>
                                    <p> Author : {idea.author.nick}</p>
                                    <p> NAme : {idea.author.name}</p>
                                    <p> Лайки : {idea.likesCount}</p>
                                    {me && <LikeButton idea={idea}></LikeButton>}
                                    {canBlockIdeas(me) && <BlockIdea idea={idea}></BlockIdea>}
                                    <Link to={`/ideas/${idea.nick}/edit`}>link idea</Link> */}
                                </div>
                            )
                        })}
                    </InfiniteScroll>
                </div>
            )}
        </div>
    )
}

// const LikeButton = ({ idea }: { idea: NonNullable<TrpcRouterOutput['getIdeas']['ideas'][0]> }) => {
//     const trpcUtils = trpc.useUtils()
//     const setIdeaLike = trpc.setIdeaLike.useMutation({
//         onMutate: ({ isLikeByMe, ideaId }) => {
//             const oldGetIdeasData = trpcUtils.getIdeas.getData()
//             if (oldGetIdeasData?.ideas && oldGetIdeasData?.ideas?.length > 0) {
//                 const newGetIdeasData = {
//                     ...oldGetIdeasData,
//                     ideas: oldGetIdeasData.ideas.map((el: any) => {
//                         if (el.id === ideaId) {
//                             return {
//                                 ...idea,
//                                 isLikeByMe,
//                                 likesCount: +idea.likesCount + (isLikeByMe ? 1 : -1),
//                             }
//                         } else {
//                             return idea
//                         }
//                     }),
//                 }
//                 trpcUtils.getIdeas.setData({}, newGetIdeasData)
//             }
//         },
//         onSuccess: () => {
//             void trpcUtils.getIdeas.invalidate()
//         },
//     })
//     return (
//         <button
//             className="w-fit px-2 py-1 rounded-lg ring-1 ring-gray-700 cursor-pointer"
//             onClick={() => {
//                 void setIdeaLike.mutateAsync({ ideaId: idea.id, isLikeByMe: !idea.isLikedByMe })
//             }}
//         >
//             {idea.isLikedByMe ? 'Unlike' : 'Like'}
//         </button>
//     )
// }

// const BlockIdea = ({ idea }: { idea: NonNullable<TrpcRouterOutput['getIdeas']['ideas'][0]> }) => {
//     const blockIdea = trpc.blockIdea.useMutation()
//     const trpcUtils = trpc.useUtils()
//     const formik = useFormik({
//         initialValues: {},
//         onSubmit: async () => {
//             await blockIdea.mutateAsync({ ideaId: idea.id })
//             await trpcUtils.getIdeas.refetch()
//         },
//     })
//     return (
//         <button
//             className="w-fit px-2 py-1 rounded-lg ring-1 ring-gray-700 cursor-pointer"
//             onClick={() => {
//                 formik.handleSubmit()
//             }}
//         >
//             заблакировать
//         </button>
//     )
// }
