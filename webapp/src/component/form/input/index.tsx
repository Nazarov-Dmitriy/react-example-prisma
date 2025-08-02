import type { FormikProps } from 'formik'

export type InputType = {
    name: string
    label: string
    formik: FormikProps<any>
    maxWidth?: number
    type?: 'text' | 'password'
}

export const Input = ({ name, label, formik, type = 'text', maxWidth }: InputType) => {
    const value = formik.values[name]
    const error = formik.errors[name] as string | undefined
    const touched = formik.touched[name]

    return (
        <div className="w-full">
            <label htmlFor={name}>{label}</label>
            <br />
            <input
                type={type}
                onChange={(e) => {
                    void formik.setFieldValue(name, e.target.value)
                }}
                onBlur={() => {
                    void formik.setFieldTouched(name)
                }}
                value={value}
                name={name}
                id={name}
                className="outline-none ring-1 ring-gray-600 rounded-lg p-1 w-full"
                disabled={formik.isSubmitting}
                maxLength={maxWidth}
            />
            {!!touched && !!error && <div style={{ color: 'red' }}>{error}</div>}
        </div>
    )
}
