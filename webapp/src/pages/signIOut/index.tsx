import Cookies from 'js-cookie'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSigInpRoute } from '../../lib/routes'
import { trpc } from '../../lib/trpc'

export const SignOutPage = () => {
    const navigate = useNavigate()
    const trpcUtils = trpc.useUtils()
    useEffect(() => {
        Cookies.remove('token')
        void trpcUtils.invalidate().then(() => {
            navigate(getSigInpRoute.definition)
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return <p>Loading...</p>
}
