// Format price with currency
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  }).format(price);
};

// Format date
export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

// Validate email
export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate phone number (Russian format)
export const validatePhone = (phone: string): boolean => {
  const re = /^(\+7|8)?[\s-]?\(?[489][0-9]{2}\)?[\s-]?[0-9]{3}[\s-]?[0-9]{2}[\s-]?[0-9]{2}$/;
  return re.test(phone);
};

// Generate order number
export const generateOrderNumber = (): string => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${year}${month}${day}-${random}`;
};

// Calculate total price with quantity
export const calculateTotal = (price: number, quantity: number): number => {
  return Math.round(price * quantity * 100) / 100;
};

// Truncate text with ellipsis
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

// Get status color
export const getStatusColor = (status: string): string => {
  const statusColors: { [key: string]: string } = {
    pending: '#ffa726', // Orange
    processing: '#29b6f6', // Light Blue
    shipped: '#66bb6a', // Green
    delivered: '#43a047', // Dark Green
    cancelled: '#ef5350', // Red
  };
  return statusColors[status.toLowerCase()] || '#757575'; // Grey default
};

// Format file size
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Debounce function
export const debounce = <F extends (...args: any[]) => any>(
  func: F,
  waitFor: number
) => {
  let timeout: ReturnType<typeof setTimeout>;

  return (...args: Parameters<F>): Promise<ReturnType<F>> =>
    new Promise(resolve => {
      if (timeout) {
        clearTimeout(timeout);
      }

      timeout = setTimeout(() => resolve(func(...args)), waitFor);
    });
};

// Scroll to element
export const scrollToElement = (elementId: string): void => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// Get browser locale
export const getBrowserLocale = (): string => {
  return navigator.language || 'ru-RU';
};

// Check if device is mobile
export const isMobile = (): boolean => {
  return window.innerWidth <= 768;
};

// Generate random color
export const generateRandomColor = (): string => {
  return '#' + Math.floor(Math.random()*16777215).toString(16);
};

export default {
  formatPrice,
  formatDate,
  validateEmail,
  validatePhone,
  generateOrderNumber,
  calculateTotal,
  truncateText,
  getStatusColor,
  formatFileSize,
  debounce,
  scrollToElement,
  getBrowserLocale,
  isMobile,
  generateRandomColor,
}; 