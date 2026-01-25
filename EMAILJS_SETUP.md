# EmailJS Setup Guide

EmailJS is a client-side email service that works perfectly with Vite and React. No backend server needed!

## Setup Steps

### 1. Sign Up
Go to [https://www.emailjs.com/](https://www.emailjs.com/) and create a free account.

### 2. Create an Email Service
1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy the **Service ID** (e.g., `service_xxxxx`)

### 3. Create an Email Template
1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template structure:

**Subject:**
```
Contact Form: {{subject}}
```

**Content (HTML):**
```html
<h2>New Contact Form Submission</h2>
<p><strong>Name:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Phone:</strong> {{phone}}</p>
<p><strong>Subject:</strong> {{subject}}</p>
<h3>Message:</h3>
<p>{{message}}</p>
```

**To Email:**
```
olumideajayi@waterpoints.com.ng
```

**Reply To:**
```
{{reply_to}}
```

4. Save the template and copy the **Template ID** (e.g., `template_xxxxx`)

### 4. Get Your Public Key
1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `xxxxxxxxxxxxx`)

### 5. Configure Environment Variables
Create a `.env` file in the root directory:

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
```

### 6. Test the Form
Run your app and test the contact form:
```bash
npm run dev
```

## Template Variables Used

The contact form sends these variables to EmailJS:
- `to_email`: olumideajayi@waterpoints.com.ng
- `from_name`: User's name
- `from_email`: User's email
- `phone`: User's phone (or "Not provided")
- `subject`: Message subject
- `message`: Message content
- `reply_to`: User's email (for reply functionality)

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- All features included
- Perfect for small to medium websites

## Troubleshooting

If emails aren't sending:
1. Check that all environment variables are set correctly
2. Verify your Email Service is connected and active
3. Check the browser console for error messages
4. Make sure your email template variables match exactly
