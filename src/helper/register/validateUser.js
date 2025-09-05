const validateUser = (user) => {
    // Initialize an errors object to hold validation errors
    const errors = {};

    // Helper function to add an error message for a specific field
    const addError = (field, message) => {
        errors[field] = message;
        errors.status = true;
    };

    // Validate firstname
    if (!user.firstname || user.firstname.trim() === '') {
        addError('firstname', 'First name is required');
    }

    // Validate lastname
    if (!user.lastname || user.lastname.trim() === '') {
        addError('lastname', 'Last name is required');
    }

    // Validate email
    if (!user.username || !isValidEmail(user.username)) {
        addError('username', 'Email is required / Invalid email format');
    }

    //Validate telephone number
    if (!user.tel || !isValidPhoneNumber(user.tel)) {
        addError('tel', 'Telephone number is required / Invalid telephone number format');
    }

    // Validate password
    if (!user.password || user.password.length < 8) {
        addError('password', 'Password must be at least 8 characters long');
    }

    // Validate confirm password
    if (user.password !== user.confirmPassword) {
        addError('confirmPassword', 'Passwords do not match');
    }

    // Validate gender 
    if (!user.gender) {
        addError('gender', 'Please select a gender');
    }

    // Validate date of birth
    if (!user.dob) {
        addError('dob', 'Date of birth is required');
    }

    // Return the errors object
    return { errors, hasErrors: errors.status };

}

// Helper function to validate email format using regex
const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Helper function to validate phone number format using regex
const isValidPhoneNumber = (phone) => {
    const regex = /^\+?[1-9]\d{1,14}$/; // E.164 format
    return regex.test(phone);
}

   export default validateUser;