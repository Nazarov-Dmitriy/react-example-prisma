import { zSignUpTrpcInput } from '@dl/backend/src/router/auth/signUp/input'
import { zEnvNonemptyTrimmed, zPasswordsMustBeTheSame } from '@dl/shared/src/zod/zod'
import { useFormik } from 'formik'
import { withZodSchema } from 'formik-validator-zod'
import Cookies from 'js-cookie'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { twMerge } from 'tailwind-merge'
import { Input } from '../../component/form/input'
import { trpc } from '../../lib/trpc'

export const SignUpPage = () => {
    const [submittingError, setSubmittingError] = useState<string | null>(null)
    const signUp = trpc.signUp.useMutation()
    const navigate = useNavigate()
    const trpsUtils = trpc.useUtils()

    const formik = useFormik({
        initialValues: {
            nick: '',
            email: '',
            password: '',
            passwordAgain: '',
        },
        validate: withZodSchema(
            zSignUpTrpcInput
                .extend({
                    passwordAgain: zEnvNonemptyTrimmed,
                })
                .superRefine(zPasswordsMustBeTheSame('password', 'passwordAgain'))
        ),

        onSubmit: async (values) => {
            try {
                setSubmittingError(null)
                const { token } = await signUp.mutateAsync(values)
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
                <Input label="Email" name="email" formik={formik} />
                <Input label="Password" name="password" type="password" formik={formik} />
                <Input label="Password again" name="passwordAgain" type="password" formik={formik} />
                {!formik.isValid && !!formik.submitCount && <div style={{ color: 'red' }}>Some fields are invalid</div>}
                {!!submittingError && <div style={{ color: 'red' }}>{submittingError}</div>}
                <button
                    type="submit"
                    className="w-fit px-2 py-1 rounded-lg ring-1 ring-gray-700 cursor-pointer"
                    disabled={formik.isSubmitting}
                >
                    Регистрация
                </button>
            </form>
        </div>
    )
}
