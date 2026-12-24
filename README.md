
# MediBook – Doctor Appointment Booking Platform

MediBook is a full-stack doctor appointment booking platform where patients can find doctors, book appointments, and make online payments. Doctors can manage their appointments, while admins can manage users and monitor payments.

## Live Links

- **Live Website:** https://medibook-three-lake.vercel.app/
- **Backend API:** https://medibook-server.vercel.app/
- **Client Repository:** https://github.com/Eva-004/medibook
- **Server Repository:** https://github.com/Eva-004/medibook-server

## User Roles

MediBook has three roles with different permissions:

### 1. Patient
- Register and log in using email/password or Google.
- Browse and search doctors.
- View doctor details and availability.
- Book appointments.
- Pay for approved appointments through Stripe.
- View appointment history and payment status.

### 2. Doctor
- Create and update doctor profiles.
- Set available days and time slots.
- View appointment requests.
- Approve or reject pending appointments.
- Mark approved appointments as completed.
- View dashboard statistics.

### 3. Admin
- View all registered users.
- Change user roles.
- Block and unblock users.
- View all payment transactions.
- Monitor total revenue and payment statistics.

## Features

- Email and password authentication.
- Google authentication.
- Role-based dashboards.
- Public doctor listing and doctor details.
- Doctor profile management.
- Appointment booking with availability validation.
- Appointment status management.
- Stripe Checkout integration.
- Payment history and transaction management.
- Dashboard statistics based on database data.
- Admin user and payment management.
- Responsive user interface.
- Loading, empty, and error states.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Better Auth Client

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Better Auth
- Stripe

## Authentication

MediBook uses Better Auth for email/password and Google authentication.

The frontend communicates with the backend using session cookies. The browser sends credentials with private API requests, and the backend verifies the session before allowing access.

Session cookies are used instead of manually storing authentication tokens in localStorage. This helps protect session credentials from JavaScript access.

## Payment System

MediBook uses Stripe Checkout for online payments.

1. A patient books an appointment.
2. The doctor approves the appointment.
3. The patient starts the Stripe Checkout process.
4. Stripe processes the payment.
5. The backend verifies the payment through a Stripe webhook.
6. The appointment payment status is updated in MongoDB.

## Environment Variables

Create a `.env.local` file in the client root directory:

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:5000
```

For production, replace the URL with your deployed backend URL.

## Installation and Setup

```bash
# Clone the repository
git clone https://github.com/Eva-004/medibook.git

# Go to the project directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:3000 in your browser.

## Test Login Credentials

### Admin
- Email: admin@gmail.com
- Password: Admin1234

### Doctor
- Email: doctor@gmail.com
- Password: Doctor1234

### Patient
- Email: test@gmail.com
- Password: Test1234

## Design Decision

I chose a clean navy-blue and white color scheme for MediBook because a healthcare platform should feel simple, professional, and easy to navigate.

I also used separate dashboards for patients, doctors, and admins so that each role can easily access the features and information relevant to them.

## Author

**Foreda Jannat Eva**

CSE Student | Full-Stack Web Developer
