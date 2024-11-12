import * as Yup from "yup";

export const yupSchemas = {
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  referral: Yup.string().optional(),

  firstname: Yup.string()
    .min(2, "First name must be at least 2 characters")
    .required("First name is required"),
  lastname: Yup.string()
    .min(2, "Last name must be at least 2 characters")
    .required("Last name is required"),
  username: Yup.string()
    .min(3, "Username must be at least 3 characters")
    .matches(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores"
    )
    .required("Username is required"),
  /**
   * @todo: Enable these password validations later
   */
  // .matches(/(?=.*[A-Z])/, 'Password should contain an uppercase letter')
  // .matches(/(?=.*[!@#$&*])/, 'Password should contain a special character')
  // .matches(/(?=.*[0-9])/, 'Password should contain a digit'),
};
