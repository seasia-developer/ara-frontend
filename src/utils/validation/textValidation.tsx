export const handleDigitOnlyInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    formik: any,
    fieldPath: string
) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
        formik.setFieldValue(fieldPath, value);
    }
};