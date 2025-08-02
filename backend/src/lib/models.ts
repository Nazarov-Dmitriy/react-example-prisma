import { pick } from '@dl/shared/src/pick'
import { type User } from '@prisma/client'

export const toClientMe = (user: User | null) => user && pick(user, ['id', 'nick', 'name'])
