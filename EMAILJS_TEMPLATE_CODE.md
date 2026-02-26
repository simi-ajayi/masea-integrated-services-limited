# EmailJS Template Code

Copy and paste this code into your EmailJS template editor:

## Subject Line
```
Contact Form: {{subject}}
```

## HTML Template Code

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f7fa; line-height: 1.6;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 0;">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #0066cc 0%, #004499 100%); padding: 30px 20px; text-align: center;">
            <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; letter-spacing: 0.5px;">
                MASEA INTEGRATED SERVICES LIMITED Contact Form
            </h1>
        </div>

        <!-- Main Content -->
        <div style="padding: 30px 20px;">
            <div style="background-color: #f8f9fa; border-left: 4px solid #0066cc; padding: 15px 20px; margin-bottom: 25px; border-radius: 4px;">
                <p style="margin: 0; color: #2c3e50; font-size: 14px; font-weight: 500;">
                    A message from MASEA INTEGRATED SERVICES LIMITED has been received. Kindly respond at your earliest convenience.
                </p>
            </div>

            <!-- Contact Information Card -->
            <div style="background-color: #ffffff; border: 1px solid #e1e8ed; border-radius: 8px; padding: 25px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                <table style="width: 100%; border-collapse: collapse;" role="presentation">
                    <tbody>
                        <tr>
                            <td style="vertical-align: top; width: 60px; padding-right: 15px;">
                                <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #0066cc 0%, #004499 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px;">
                                    👤
                                </div>
                            </td>
                            <td style="vertical-align: top;">
                                <div style="margin-bottom: 20px;">
                                    <div style="color: #2c3e50; font-size: 18px; font-weight: 600; margin-bottom: 5px;">
                                        <span style="color: #0066cc; text-transform: uppercase; font-size: 11px; letter-spacing: 1px; font-weight: 700;">Name</span>
                                        <div style="color: #1a1a1a; font-size: 20px; margin-top: 5px;">{{from_name}}</div>
                                    </div>
                                    <div style="color: #95a5a6; font-size: 12px; margin-top: 8px;">
                                        {{time}}
                                    </div>
                                </div>

                                <div style="border-top: 1px solid #e1e8ed; padding-top: 20px; margin-top: 20px;">
                                    <table style="width: 100%; border-collapse: collapse;" role="presentation">
                                        <tbody>
                                            <tr>
                                                <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
                                                    <div style="color: #7f8c8d; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; margin-bottom: 5px;">Email</div>
                                                    <div style="color: #2c3e50; font-size: 15px; font-weight: 500;">
                                                        <a href="mailto:{{from_email}}" style="color: #0066cc; text-decoration: none;">{{from_email}}</a>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
                                                    <div style="color: #7f8c8d; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; margin-bottom: 5px;">Phone</div>
                                                    <div style="color: #2c3e50; font-size: 15px; font-weight: 500;">{{phone}}</div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 12px 0;">
                                                    <div style="color: #7f8c8d; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; margin-bottom: 5px;">Subject</div>
                                                    <div style="color: #2c3e50; font-size: 15px; font-weight: 500;">{{subject}}</div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Message Section -->
            <div style="background-color: #f8f9fa; border-radius: 8px; padding: 20px; border-left: 4px solid #0066cc;">
                <div style="color: #7f8c8d; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; margin-bottom: 12px;">Message</div>
                <div style="color: #2c3e50; font-size: 15px; line-height: 1.7; white-space: pre-wrap;">{{message}}</div>
            </div>
        </div>

        <!-- Footer -->
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center; border-top: 1px solid #e1e8ed;">
            <p style="margin: 0; color: #95a5a6; font-size: 12px;">
                This email was sent from the MASEA INTEGRATED SERVICES LIMITED contact form.
            </p>
            <p style="margin: 8px 0 0 0; color: #95a5a6; font-size: 12px;">
                <a href="mailto:{{from_email}}" style="color: #0066cc; text-decoration: none; font-weight: 500;">Reply to {{from_email}}</a>
            </p>
        </div>
    </div>
</body>
</html>
```

## Template Variables Used

Make sure these variables are available in your EmailJS template:
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{phone}}` - Sender's phone number
- `{{subject}}` - Message subject
- `{{message}}` - Message content
- `{{time}}` - Timestamp (optional, you may need to add this)

## Features

✅ Modern, professional design
✅ Responsive layout
✅ Email client compatible (uses inline styles)
✅ Clean typography
✅ Brand colors (MASEA blue)
✅ Easy to read and scan
✅ Clickable email link
✅ Reply functionality

## How to Use

1. Go to your EmailJS dashboard
2. Navigate to **Email Templates**
3. Edit your template (or create a new one)
4. Paste the HTML code above
5. Set the subject line to: `Contact Form: {{subject}}`
6. Save the template

The template will automatically use the variables sent from your contact form!
