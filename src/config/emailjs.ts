// EmailJS Configuration
// To use this, you need to:
// 1. Sign up at https://www.emailjs.com/
// 2. Create an email service (Gmail, Outlook, etc.)
// 3. Create an email template
// 4. Replace the IDs below with your actual IDs

export const EMAILJS_CONFIG = {
  SERVICE_ID: 'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY', // Replace with your EmailJS public key
};

// Example template variables that should be in your EmailJS template:
// {{student_name}} - Student's full name
// {{class}} - Selected class
// {{email}} - Student's email
// {{phone}} - Phone number
// {{guardian_name}} - Guardian's name
// {{guardian_phone}} - Guardian's phone
// {{address}} - Full address
// {{registration_date}} - Date of registration
// {{all_details}} - Complete form data in formatted text