import { pgr } from '../utils/pumpGetRoute'

export const getMainRoute = pgr(() => '/')

export const getSignUpRoute = pgr(() => '/sign-up')

export const getSigInpRoute = pgr(() => '/sign-in')

export const getSignOutRoute = pgr(() => '/sign-out')

// export const editIdeasRouteParams = pgr({ ideaNick: true }, ({ ideaNick }) => `/ideas/${ideaNick}/edit`)
