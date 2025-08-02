import { type inferRouterInputs, type inferRouterOutputs } from '@trpc/server'
import { createTrpcRouter } from '../lib/trps'
// @index('./**/index.ts', f => `import { ${f.path.split('/').slice(0, -1).pop()}TrpcRoute } from '${f.path.split('/').slice(0, -1).join('/')}'`)
import { signInTrpcRoute } from './auth/signIn'
import { signUpTrpcRoute } from './auth/signUp'
import { createIdeaTrpcRoute } from './example/createIdea'
import { getIdeasTrpcRoute } from './example/getIdeas'
import { blockIdeaTrpcRoute } from './example/ideas/blockIdea'
import { setIdeaLikeTrpcRoute } from './example/ideas/setIdeaLike'
import { getMeTrpcRoute } from './getMe'
// @endindex

export const trpcRouter = createTrpcRouter({
    // @index('./**/index.ts', f => `${f.path.split('/').slice(0, -1).pop()}: ${f.path.split('/').slice(0, -1).pop()}TrpcRoute,`)
    signIn: signInTrpcRoute,
    signUp: signUpTrpcRoute,
    createIdea: createIdeaTrpcRoute,
    getIdeas: getIdeasTrpcRoute,
    blockIdea: blockIdeaTrpcRoute,
    setIdeaLike: setIdeaLikeTrpcRoute,
    getMe: getMeTrpcRoute,
    // @endindex
})

export type TrpcRouter = typeof trpcRouter
export type TrpcRouterInput = inferRouterInputs<TrpcRouter>
export type TrpcRouterOutput = inferRouterOutputs<TrpcRouter>
