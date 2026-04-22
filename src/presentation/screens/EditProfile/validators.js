// validators.js
export const validateName = (name) => {
    if (!name.trim()) return "Name is required.";
    if (name.length < 3) return "Name must be at least 3 characters long.";
    return "";
  };
  
  export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) return "Email is required.";
    if (!emailRegex.test(email)) return "Invalid email format.";
    return "";
  };
  
  export const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    if (!phone.trim()) return "Phone number is required.";
    if (!phoneRegex.test(phone)) return "Phone number must be 10 digits.";
    return "";
  };
  
  export const validateCNIC = (cnic) => {
    const cnicRegex = /^[0-9]{13}$/;
    if (!cnic.trim()) return "CNIC number is required.";
    if (!cnicRegex.test(cnic)) return "CNIC number must be 13 digits.";
    return "";
  };