# Contact Form Setup Guide

## Overview

The Contact form section allows visitors to request early access to Supplier IQ. It includes:
- Form validation with Zod schema
- React Hook Form for efficient form management
- EmailJS integration for sending emails to info@lumaralabs.eu
- Success state with thank you message
- Inline error messages for validation
- Responsive design with two-column layout

## EmailJS Setup

To enable email submissions, you need to configure EmailJS:

### 1. Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (allows 200 emails/month)

### 2. Create an Email Service

1. In the EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID**

### 3. Create an Email Template

1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template structure:

```
Subject: New Contact Form Submission - {{from_name}}

From: {{from_name}} ({{from_email}})
Company: {{company_name}}
Company Size: {{company_size}}
Number of Suppliers: {{supplier_count}}

Message:
{{message}}

---
This email was sent from the Lumara Labs website contact form.
```

4. Copy your **Template ID**

### 4. Get Your Public Key

1. Go to "Account" → "General"
2. Copy your **Public Key**

### 5. Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your EmailJS credentials:
   ```
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. Restart your development server

## Form Fields

- **Full Name** (required): User's full name
- **Email** (required): User's email address with validation
- **Company Name** (required): User's company name
- **Company Size** (required): Dropdown with options:
  - Less than $50M
  - $50M - $250M
  - $250M - $500M
  - More than $500M
- **Number of Suppliers** (required): Dropdown with options:
  - Less than 100
  - 100 - 300
  - 300 - 500
  - More than 500
- **Message** (optional): Additional message from the user

## Validation

Form validation is handled by Zod schema (`src/utils/contactValidation.ts`):
- All required fields must be filled
- Email must be valid format
- Minimum character lengths for name and company
- Inline error messages appear below fields

## Success State

After successful submission:
- Form is replaced with a success message
- Checkmark animation appears
- User can click "Send Another Message" to return to the form
- Form is reset to empty state

## Error Handling

- Network errors show a toast message
- Users are provided with direct email fallback (info@lumaralabs.eu)
- Form remains filled if submission fails (user doesn't lose data)

## Testing Without EmailJS

If you haven't set up EmailJS yet, the form will:
- Still validate all fields
- Show a submission error
- Provide the direct email address as fallback

## Customization

### Change Email Recipient

The email is sent to `info@lumaralabs.eu` by default. To change this:
1. Update the EmailJS template in your EmailJS dashboard
2. Or modify the `to_email` parameter in `Contact.tsx`

### Modify Form Fields

To add or remove fields:
1. Update the Zod schema in `src/utils/contactValidation.ts`
2. Update the TypeScript types in `src/types/contact.ts`
3. Add/remove form inputs in `src/sections/Contact.tsx`
4. Update the EmailJS template to include new fields

### Styling

The form uses Tailwind CSS with the green theme:
- Background: Gradient from primary-600 to primary-700
- Form container: White/10 with backdrop blur
- Inputs: White/10 background with white/20 borders
- Focus states: Primary-300 ring color

## Requirements Met

This implementation satisfies the following requirements:
- **6.1**: Multiple contact opportunities with clear CTAs
- **6.2**: Email form submissions to info@lumaralabs.eu
- **6.4**: Consistent styling and messaging
- **6.5**: Contact opportunity in dedicated section
- **11.5**: Proper form labels and error messages for accessibility
