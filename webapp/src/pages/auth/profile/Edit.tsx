// import { zUpdateProfileTrpcInput } from '@dl/backend/src/router/auth/updateProfile/input'
import { useFormik } from 'formik'
// import { withZodSchema } from 'formik-validator-zod'
import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { Input } from '../../../component/form/input'
import { useMe } from '../../../lib/provider/ctx'
// import { trpc } from '../../../lib/trpc'

export const EditProfilePage = () => {
    const [submittingError, setSubmittingError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)
    // const updateProfile = trpc.updateProfile.useMutation()
    // const trpsUtils = trpc.useUtils()
    const me = useMe()
    const formik = useFormik({
        initialValues: {
            nick: me?.nick || '',
            name: me?.name || '',
        },
        // validate: withZodSchema(zUpdateProfileTrpcInput),
        onSubmit: async () => {
            try {
                setSubmittingError(null)
                // const updateMe = await updateProfile.mutateAsync(values)
                // trpsUtils.getMe.setData(undefined, { me: updateMe })
                setSuccessMessage('Пользователь обновлен')
            } catch (error: any) {
                setSubmittingError(error.message)
                setSuccessMessage(null)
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
                <Input label="Name" name="name" formik={formik} />
                {!formik.isValid && !!formik.submitCount && <div style={{ color: 'red' }}>Some fields are invalid</div>}
                {!!submittingError && <div style={{ color: 'red' }}>{submittingError}</div>}
                {successMessage && <div style={{ color: 'green' }}>{successMessage}</div>}
                <button
                    type="submit"
                    className="w-fit px-2 py-1 rounded-lg ring-1 ring-gray-700 cursor-pointer"
                    disabled={formik.isSubmitting}
                >
                    редактировать
                </button>
            </form>
        </div>
    )
}
