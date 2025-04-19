import { ValidationErrors } from "./type";

export const validateInputs = (data: {
  email?: string;
  password?: string;
  confirmPassword?: string;
  newPassword?: string;
  newPassword?: string;
  oldPassword?: string;
  firstname?: string;
  lastname?: string;
  username?: string;
  otpInput?: string;
  question?: string;
  answer?: string;
  priceValue?: string;
  selectedPlatform?: string;
  selectedCategory?: string;
  selectedDuration?: string;
  description?: string;
  folderName?: string;
  rating?: string;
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
  if ("newPassword" in data) {
    if (!data.newPassword) {
      errors.newPassword = "New password cannot be left blank";
    } else if (data.newPassword.length < 8) {
      errors.newPassword = "New password must be at least 8 characters long";
    } else if (
      !/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])/.test(data.newPassword)
    ) {
      errors.newPassword =
        "New password must include uppercase, lowercase, number, and special character";
    }
  }
  if ("confirmPassword" in data) {
    if (!data.confirmPassword) {
      errors.confirmPassword = "Confirm password cannot be left blank";
    } else if (data.confirmPassword.length < 8) {
      errors.confirmPassword =
        "Confirm password must be at least 8 characters long";
    } else if (
      !/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])/.test(
        data.confirmPassword
      )
    ) {
      errors.confirmPassword =
        "Confirm password must include uppercase, lowercase, number, and special character";
    }
  }
  if ("newPassword" in data) {
    if (!data.newPassword) {
      errors.newPassword = "New password cannot be left blank";
    } else if (data.newPassword.length < 8) {
      errors.newPassword = "New password must be at least 8 characters long";
    } else if (
      !/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])/.test(data.newPassword)
    ) {
      errors.newPassword =
        "New password must include uppercase, lowercase, number, and special character";
    }
  }
  if ("oldPassword" in data) {
    if (!data.oldPassword) {
      errors.oldPassword = "Old password cannot be left blank";
    } else if (data.oldPassword.length < 8) {
      errors.oldPassword = "Old password must be at least 8 characters long";
    } else if (
      !/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])/.test(data.oldPassword)
    ) {
      errors.oldPassword =
        "Old password must include uppercase, lowercase, number, and special character";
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
  if ("priceValue" in data) {
    if (!data.priceValue) {
      errors.priceValue = "Price cannot be left blank";
    }
  }
  if ("selectedPlatform" in data) {
    if (!data.selectedPlatform) {
      errors.selectedPlatform = "Platform cannot be left blank";
    }
  }
  if ("selectedCategory" in data) {
    if (!data.selectedCategory) {
      errors.selectedCategory = "Category cannot be left blank";
    }
  }
  if ("selectedDuration" in data) {
    if (!data.selectedDuration) {
      errors.selectedDuration = "Duration cannot be left blank";
    }
  }
  if ("description" in data) {
    if (!data.description) {
      errors.description = "Description cannot be left blank";
    }
  }
  if ("folderName" in data) {
    if (!data.folderName) {
      errors.folderName = "Folder Name cannot be left blank";
    }
  }
  if ("rating" in data) {
    if (!data.rating) {
      errors.rating = "Rating cannot be left empty";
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
