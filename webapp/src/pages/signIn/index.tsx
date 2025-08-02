import { zSignInTrpcInput } from '@dl/backend/src/router/auth/signIn/input'
import { useFormik } from 'formik'
import { withZodSchema } from 'formik-validator-zod'
import Cookies from 'js-cookie'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { twMerge } from 'tailwind-merge'
import { Input } from '../../component/form/input'
import { trpc } from '../../lib/trpc'

export const SignInPage = () => {
    const navigate = useNavigate()
    const [submittingError, setSubmittingError] = useState<string | null>(null)
    const signIn = trpc.signIn.useMutation()
    const trpsUtils = trpc.useUtils()

    const formik = useFormik({
        initialValues: {
            nick: '',
            password: '',
        },
        validate: withZodSchema(zSignInTrpcInput),
        onSubmit: async (values) => {
            try {
                setSubmittingError(null)
                const { token } = await signIn.mutateAsync(values)
                Cookies.set('token', token, { expires: 99999 })
                void trpsUtils.invalidate()
                navigate('/')
            } catch (error: any) {
                setSubmittingError(error.message)
            }
        },
    })

    return (
        <div className={twMerge(' mx-auto max-w-100')}>
            <form
                onSubmit={(e) => {
                    e.preventDefault()
                    formik.handleSubmit()
                }}
                className="flex flex-col w-full gap-2"
            >
                <Input label="Nick" name="nick" formik={formik} />
                <Input label="Password" name="password" type="password" formik={formik} />
                {!formik.isValid && !!formik.submitCount && <div style={{ color: 'red' }}>Some fields are invalid</div>}
                {!!submittingError && <div style={{ color: 'red' }}>{submittingError}</div>}
                <button
                    type="submit"
                    className="w-fit px-2 py-1 rounded-lg ring-1 ring-gray-700 cursor-pointer"
                    disabled={formik.isSubmitting}
                >
                    Авторизиция
                </button>
            </form>
        </div>
    )
}
