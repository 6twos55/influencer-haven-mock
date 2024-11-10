import { FormikProps } from 'formik';

export const getInputPropsFromFormik = <T extends Record<string, any>>(formik: FormikProps<T>) => {
  const { values, handleBlur, handleChange } = formik;
  const props: Record<keyof T, {}> = {} as Record<keyof T, {}>;

  Object.keys(values).forEach((key) => {
    props[key as keyof T] = {
      name: key,
      value: values[key as keyof T],
      onBlur: handleBlur,
      onChange: handleChange,
    };
  });

  return props;
};
