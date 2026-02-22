# PrimeEdge Corporate Website (React + Express)

This project includes:
- **Frontend:** React business/corporate website with React Router pages.
- **Backend:** Node/Express API endpoint for contact form email delivery via Nodemailer.

## Pages Included
1. Home Page (overview + value proposition)
2. About Us (mission, story, team)
3. Services/Offerings
4. Testimonials
5. Contact/Inquiry (responsive form)

## Contact Form Features
- Fields: Name, Email, Phone, Message
- Client-side validation:
  - Required fields
  - Valid email format
- Submits form data to `POST /api/send-email`
- Displays success/error notifications

## Project Structure
- `frontend/` React application (Vite)
- `backend/` Express API

## 1) Install Dependencies
From repo root:

```bash
npm install
npm run install:all
```

## 2) Configure Environment Variables (Backend)
Copy example file and update SMTP settings:

```bash
cp backend/.env.example backend/.env
```

Set these values in `backend/.env`:
- `PORT` (default `5000`)
- `SMTP_HOST` (e.g., `smtp.sendgrid.net` or your SMTP host)
- `SMTP_PORT` (e.g., `587`)
- `SMTP_SECURE` (`true` for SSL, often `false` for 587)
- `SMTP_USER`
- `SMTP_PASS`
- `EMAIL_FROM` (sender email)
- `EMAIL_TO` (destination mailbox for form inquiries)

### SendGrid SMTP example
- `SMTP_HOST=smtp.sendgrid.net`
- `SMTP_PORT=587`
- `SMTP_SECURE=false`
- `SMTP_USER=apikey`
- `SMTP_PASS=<YOUR_SENDGRID_API_KEY>`

## 3) Run Frontend + Backend
Start both servers from root:

```bash
npm run dev
```

Or run separately:

```bash
npm run dev:frontend
npm run dev:backend
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

## Build Frontend
```bash
npm run build
```
