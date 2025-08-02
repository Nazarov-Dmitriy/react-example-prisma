import { type FormikProps } from 'formik'

export type TextareaType = {
    name: string
    label: string
    formik: FormikProps<any>
}

export const Textarea = ({ name, label, formik }: TextareaType) => {
    const value = formik.values[name]
    const error = formik.errors[name] as string | undefined
    const touched = formik.touched[name]
    //   const invalid = !!touched && !!error
    //   const disabled = formik.isSubmitting
    return (
        <div className="w-full">
            <label htmlFor={name}>{label}</label>
            <br />
            <textarea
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
            />
            {!!touched && !!error && <div style={{ color: 'red' }}>{error}</div>}
        </div>
    )
}
