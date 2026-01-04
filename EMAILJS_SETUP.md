# EmailJS Setup Instructions

## Overview
The registration form is configured to send student registration details to **rafi@decencode.com** using EmailJS. Follow these steps to enable email functionality.

## Setup Steps

### 1. Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (200 emails/month free)
3. Verify your email address

### 2. Add Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection instructions for your provider
5. Name your service (e.g., "Juneo Registration")
6. Click **Create Service**
7. Copy the **Service ID** (you'll need this)

### 3. Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Configure the template:

#### Template Settings:
- **Template Name**: Student Registration
- **To Email**: rafi@decencode.com
- **From Name**: {{from_name}}
- **From Email**: {{from_email}}
- **Reply To**: {{reply_to}}

#### Subject Line:
```
New Student Registration - {{student_name}} (Class {{class}})
```

#### Email Content:
```
Dear Admin,

A new student registration has been received.

QUICK SUMMARY:
--------------
Student Name: {{student_name}}
Class: {{class}}
Guardian: {{guardian_name}}
Contact Phone: {{phone}}
Registration Date: {{registration_date}}

COMPLETE DETAILS:
-----------------
{{all_details}}

---
This email was sent from the Juneo Life School registration form.
```

4. Click **Save**
5. Copy the **Template ID**

### 4. Get Your Public Key
1. Go to **Account** > **API Keys**
2. Copy your **Public Key**

### 5. Update Configuration
Edit the file `src/config/emailjs.ts` and replace the placeholder values:

```typescript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_xxxxxx',  // Your Service ID
  TEMPLATE_ID: 'template_xxxxxx', // Your Template ID
  PUBLIC_KEY: 'xxxxxxxxxxxxxx',   // Your Public Key
};
```

### 6. Test the Setup
1. Fill out the registration form
2. Submit the form
3. Check if the email is received at rafi@decencode.com

## Current Implementation Details

### What Gets Sent
When a student submits the registration form, the following information is sent via email:

- **Basic Details**: Name, Class, Gender, DOB, Contact info, etc.
- **Parent Details**: Father and Mother information
- **Guardian Details**: Guardian information and contact
- **Address Details**: Complete address
- **Registration Date & Time**

### Note on File Uploads
Photo uploads (student, parent, guardian photos) are NOT sent via email due to EmailJS limitations. If you need these files, consider:
1. Using a backend service with file storage
2. Using a service like Cloudinary for image uploads
3. Requesting photos separately via email

## Troubleshooting

### Email Not Sending?
1. Check browser console for errors
2. Verify all EmailJS IDs are correct
3. Check EmailJS dashboard for logs
4. Ensure you haven't exceeded free tier limits (200 emails/month)

### Common Issues
- **401 Error**: Invalid Public Key
- **422 Error**: Invalid Service or Template ID
- **Network Error**: Check internet connection

## Alternative Solutions

If EmailJS doesn't meet your needs, consider:

1. **Formspree**: [https://formspree.io/](https://formspree.io/)
2. **Netlify Forms**: If hosting on Netlify
3. **Backend API**: Create a Node.js/Express backend with Nodemailer
4. **Google Forms**: Embed a Google Form for registrations

## Support
For issues with the form implementation, contact the developer.
For EmailJS specific issues, check their documentation at [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)