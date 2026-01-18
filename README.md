# SmartPark - Car Repair Payment Management System (CRPMS)

A comprehensive web-based application for managing car repair services, payments, and generating reports for SmartPark, located in Rubavu District, Rwanda.

## Project Overview

SmartPark was struggling with inefficiencies due to its manual, paper-based system for managing repairing services. This application digitizes the entire process, allowing the chief mechanic to:

- Register and manage cars
- Manage repair services and pricing
- Track service records
- Record and track payments
- Generate invoices/bills
- Generate daily and service reports
- Manage user accounts with secure authentication

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 5.2.1
- **Database**: MySQL
- **Authentication**: bcryptjs (password hashing)
- **Session Management**: express-session
- **CORS**: Enabled for frontend communication

### Frontend
- **Framework**: React 19.2.0
- **Build Tool**: Vite
- **Routing**: React Router DOM 7.12.0
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS 4.1.18
- **CSS Processing**: PostCSS with Autoprefixer

## Project Structure

```
CRPMS/
├── Backend/
│   ├── models/
│   │   ├── db.js (Database connection pool)
│   │   ├── User.js
│   │   ├── Service.js
│   │   ├── Car.js
│   │   ├── ServiceRecord.js
│   │   └── Payment.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── serviceController.js
│   │   ├── carController.js
│   │   ├── serviceRecordController.js
│   │   └── paymentController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── serviceRoutes.js
│   │   ├── carRoutes.js
│   │   ├── serviceRecordRoutes.js
│   │   └── paymentRoutes.js
│   ├── database.js (DB initialization)
│   ├── server.js (Main server file)
│   └── package.json
└── Frontend/
    ├── src/
    │   ├── api/
    │   │   └── api.js (Axios instance and API calls)
    │   ├── context/
    │   │   └── AuthContext.jsx (Auth state management)
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Layout.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Cars.jsx
    │   │   ├── Services.jsx
    │   │   ├── ServiceRecords.jsx
    │   │   ├── Payments.jsx
    │   │   └── Reports.jsx
    │   ├── App.jsx (Main app with routing)
    │   ├── main.jsx (Entry point)
    │   ├── App.css
    │   └── index.css (Tailwind directives)
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── package.json
    └── eslint.config.js
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Backend Setup

1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create MySQL database:
```bash
mysql -u root -p
mysql> CREATE DATABASE CRPMS;
```

4. Update database connection in `server.js` if needed (default: localhost, root, no password)

5. Start the server:
```bash
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the Frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will run on `http://localhost:5173`

## Default Services

The system comes with 6 pre-configured services:

1. **Engine repair** - 150,000 RWF
2. **Transmission repair** - 80,000 RWF
3. **Oil Change** - 60,000 RWF
4. **Chain replacement** - 40,000 RWF
5. **Disc replacement** - 400,000 RWF
6. **Wheel alignment** - 5,000 RWF

## Features

### Authentication
- User registration with password validation (minimum 8 characters)
- Secure password encryption using bcryptjs
- Session-based login system
- Logout functionality

### Car Management
- Add new cars with details: license plate, type, model, manufacturing year, driver phone, assigned mechanic
- View all registered cars
- Delete car records

### Service Management
- View all available repair services
- Add new services with pricing
- Update service details
- Delete services

### Service Records
- Create service records linking cars to services
- Track service dates and status (pending, completed, cancelled)
- Add notes to service records
- View all service history
- Update and delete service records

### Payment Management
- Record payments for completed services
- Track payment methods (cash, card, cheque)
- View payment history
- Generate bills for each payment
- Print bills directly

### Reporting
- Daily payment reports with transaction details
- Service statistics showing revenue per service
- Total revenue tracking
- Payment summaries
- Printable reports

### Dashboard
- Summary statistics (total cars, service records, payments, revenue)
- Recent payments display
- Quick access to all modules

## Database Schema

### Users Table
```sql
CREATE TABLE Users (
  UserID INT AUTO_INCREMENT PRIMARY KEY,
  Username VARCHAR(50) UNIQUE NOT NULL,
  Password VARCHAR(255) NOT NULL,
  Role ENUM('admin', 'mechanic') DEFAULT 'mechanic',
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Services Table
```sql
CREATE TABLE Services (
  ServiceCode VARCHAR(50) PRIMARY KEY,
  ServiceName VARCHAR(100) NOT NULL,
  ServicePrice DECIMAL(10, 2) NOT NULL
);
```

### Car Table
```sql
CREATE TABLE Car (
  PlateNumber VARCHAR(50) PRIMARY KEY,
  Type VARCHAR(50) NOT NULL,
  Model VARCHAR(100) NOT NULL,
  ManufacturingYear INT NOT NULL,
  DriverPhone VARCHAR(20) NOT NULL,
  MechanicName VARCHAR(100) NOT NULL,
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### ServiceRecord Table
```sql
CREATE TABLE ServiceRecord (
  RecordNumber INT AUTO_INCREMENT PRIMARY KEY,
  PlateNumber VARCHAR(50) NOT NULL,
  ServiceCode VARCHAR(50) NOT NULL,
  ServiceDate DATE NOT NULL,
  Status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
  Notes TEXT,
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (PlateNumber) REFERENCES Car(PlateNumber),
  FOREIGN KEY (ServiceCode) REFERENCES Services(ServiceCode)
);
```

### Payment Table
```sql
CREATE TABLE Payment (
  PaymentNumber INT AUTO_INCREMENT PRIMARY KEY,
  RecordNumber INT NOT NULL,
  AmountPaid DECIMAL(10, 2) NOT NULL,
  PaymentDate DATE NOT NULL,
  PaymentMethod ENUM('cash', 'card', 'cheque') DEFAULT 'cash',
  Status ENUM('pending', 'completed', 'refunded') DEFAULT 'pending',
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (RecordNumber) REFERENCES ServiceRecord(RecordNumber)
);
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create new service
- `PUT /api/services/:serviceCode` - Update service
- `DELETE /api/services/:serviceCode` - Delete service

### Cars
- `GET /api/cars` - Get all cars
- `POST /api/cars` - Create new car
- `PUT /api/cars/:plateNumber` - Update car
- `DELETE /api/cars/:plateNumber` - Delete car

### Service Records
- `GET /api/service-records` - Get all records
- `POST /api/service-records` - Create new record
- `PUT /api/service-records/:recordNumber` - Update record
- `DELETE /api/service-records/:recordNumber` - Delete record

### Payments
- `GET /api/payments` - Get all payments
- `POST /api/payments` - Record payment
- `PUT /api/payments/:paymentNumber` - Update payment
- `DELETE /api/payments/:paymentNumber` - Delete payment
- `GET /api/payments/report/daily?date=YYYY-MM-DD` - Daily report
- `GET /api/payments/bill/:paymentNumber` - Generate bill

## Usage Guide

### First Time Setup

1. Register a new user account
2. Login with your credentials
3. Go to Services and verify default services are loaded
4. Add cars as they arrive at the garage
5. Create service records linking cars to services
6. Mark services as completed
7. Record payments for completed services
8. Generate reports as needed

### Typical Workflow

1. **Car Arrival**: Add car details in Cars section
2. **Service Assignment**: Create a service record linking the car to the required service
3. **Service Completion**: Mark the service record as "completed"
4. **Payment Recording**: Record the payment in Payments section
5. **Invoice Generation**: Generate and print bill for the customer
6. **Reporting**: View daily reports and service statistics

## Security Features

- Strong password validation (minimum 8 characters)
- Password encryption using bcryptjs
- Session-based authentication
- CORS protection
- Database connection pooling
- Input validation on all forms

## Responsive Design

The application is fully responsive and works on:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Tablets (iPad, Android tablets)
- Mobile devices (iPhone, Android phones)

Built with Tailwind CSS for modern, mobile-first design.

## Printing & Reporting

- Bills and reports are optimized for printing
- Print functionality available for bills and daily reports
- Professional invoice format with all required details

## Troubleshooting

### Backend Issues
- Ensure MySQL is running: `mysql -u root -p`
- Check database connection in `server.js`
- Verify port 5000 is not in use: `lsof -i :5000`

### Frontend Issues
- Clear browser cache if components don't update
- Check console for API errors
- Ensure backend is running on port 5000

### Database Issues
- Verify database credentials match in `server.js`
- Check MySQL user has appropriate permissions
- Run database initialization again if tables are missing

## Development Notes

### Adding New Services
1. Services are auto-loaded in dropdown menus
2. Can be added through the Services page
3. Pricing should be in RWF (Rwandan Francs)

### Customization
- Modify Tailwind colors in `tailwind.config.js`
- Update API base URL in `src/api/api.js`
- Adjust session timeout in `server.js`

## Performance

- Database connection pooling for efficiency
- API caching where applicable
- Optimized Tailwind CSS bundle
- Lazy loading of components

## Future Enhancements

- SMS notifications for payment confirmations
- Email bill delivery
- Advanced analytics and charts
- Multi-user support with role management
- Vehicle service history timeline
- Preventive maintenance reminders

## Support

For issues or questions, refer to the code comments or contact the development team.

## License

This project is developed for SmartPark, Rubavu District, Rwanda.

---

**Last Updated**: January 2026
**Version**: 1.0.0
