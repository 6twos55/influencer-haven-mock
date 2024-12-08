import { ValidationErrors } from "./type";

export const validateInputs = (data: {
  email?: string;
  password?: string;
  firstname?: string;
  lastname?: string;
  username?: string;
  otpInput?: string;
  question?: string;
  answer?: string;
}): ValidationErrors => {
  const errors: ValidationErrors = {};

  if ("email" in data) {
    if (!data.email) {
      errors.email = "Email cannot be left blank";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.email = "Invalid email format";
    }
  }

  if ("password" in data) {
    if (!data.password) {
      errors.password = "Password cannot be left blank";
    } else if (data.password.length < 8) {
      errors.password = "Password must be at least 8 characters long";
    } else if (
      !/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])/.test(data.password)
    ) {
      errors.password =
        "Password must include uppercase, lowercase, number, and special character";
    }
  }

  if ("firstname" in data) {
    if (!data.firstname) {
      errors.firstname = "First name cannot be left blank";
    } else if (data.firstname.length < 2) {
      errors.firstname = "First name must be at least 2 characters long";
    }
  }

  if ("lastname" in data) {
    if (!data.lastname) {
      errors.lastname = "Last name cannot be left blank";
    } else if (data.lastname.length < 2) {
      errors.lastname = "Last name must be at least 2 characters long";
    }
  }

  if ("username" in data) {
    if (!data.username) {
      errors.username = "Username cannot be left blank";
    } else if (data.username.length < 3) {
      errors.username = "Username must be at least 3 characters long";
    } else if (/[,+=@!]/.test(data.username)) {
      errors.username = "Username cannot contain the characters: , + @ !";
    }
  }

  if ("otpInput" in data) {
    if (!data.otpInput) {
      errors.otpInput = "OTP cannot be left blank";
    } else if (data.otpInput.length !== 6) {
      errors.otpInput = "OTP must be 6 characters long";
    }
  }

  if ("question" in data) {
    if (!data.question) {
      errors.question = "Question cannot be left blank";
    }
  }
  if ("answer" in data) {
    if (!data.answer) {
      errors.answer = "Answer cannot be left blank";
    }
  }

  return errors;
};

export const isValidInput = (
  errors: ValidationErrors,
  requiredFields: string[]
): boolean => {
  const relevantErrors = Object.keys(errors).filter((key) =>
    requiredFields.includes(key)
  );
  return relevantErrors.length === 0;
};
