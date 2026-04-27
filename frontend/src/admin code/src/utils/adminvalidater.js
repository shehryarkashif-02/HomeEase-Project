export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return re.test(password);
};

export const validatePhone = (phone) => {
  const re = /^\+?[\d\s-]{10,}$/;
  return re.test(phone);
};

export const validateName = (name) => {
  return name.length >= 2 && name.length <= 50;
};

export const validateDocument = (file) => {
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
  const maxSize = 5 * 1024 * 1024; // 5MB
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Invalid file type. Allowed: PDF, JPEG, PNG' };
  }
  
  if (file.size > maxSize) {
    return { valid: false, error: 'File too large. Max size: 5MB' };
  }
  
  return { valid: true };
};

export const validateContract = (contract) => {
  const errors = [];
  
  if (!contract.employerId) errors.push('Employer is required');
  if (!contract.employeeId) errors.push('Employee is required');
  if (!contract.serviceType) errors.push('Service type is required');
  if (!contract.startDate) errors.push('Start date is required');
  if (!contract.endDate) errors.push('End date is required');
  if (!contract.amount) errors.push('Amount is required');
  if (contract.amount <= 0) errors.push('Amount must be greater than 0');
  
  return {
    valid: errors.length === 0,
    errors
  };
};

export const validateUserData = (user) => {
  const errors = [];
  
  if (!validateName(user.firstName)) {
    errors.push('First name must be 2-50 characters');
  }
  
  if (!validateName(user.lastName)) {
    errors.push('Last name must be 2-50 characters');
  }
  
  if (!validateEmail(user.email)) {
    errors.push('Invalid email address');
  }
  
  if (user.phone && !validatePhone(user.phone)) {
    errors.push('Invalid phone number');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};