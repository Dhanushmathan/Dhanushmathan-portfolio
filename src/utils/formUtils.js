/**
 * Validates an email address format.
 * @param {string} email
 * @returns {boolean}
 */

export const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/**
 * Checks if a string is empty or whitespace only.
 * @param {string} value
 * @returns {boolean}
 */

export const isEmpty = (value) =>
    !value || value.trim().length === 0;

/**
 * Validates the contact form fields.
 * @param {{ name: string, email: string, subject: string, message: string }} fields
 * @returns {{ valid: boolean, errors: Object }}
 */

export const validateContactForm = ({ name, email, subject, message }) => {
    const errors = {};
    if (isEmpty(name)) errors.name = "Name is required";
    if (isEmpty(email)) errors.email = "Email is required";
    else if (!validateEmail(email)) errors.email = "Enter a valid email";
    if (isEmpty(subject)) errors.subject = "Subject is required";
    if (isEmpty(message)) errors.message = "Message is required";
    return { valid: Object.keys(errors).length === 0, errors };
};
