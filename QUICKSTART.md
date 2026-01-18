# Quick Start Guide - SmartPark CRPMS

## ⚡ Quick Setup (2 minutes)

### Step 1: Install Dependencies

```bash
cd Backend && npm install && cd ..
cd Frontend && npm install && cd ..
```

### Step 2: Start Backend Server

```bash
cd Backend
npm start
```

You should see:
```
✓ Server running on http://localhost:5000
✓ Frontend should run on http://localhost:5173
```

### Step 3: Start Frontend (new terminal)

```bash
cd Frontend
npm run dev
```

You should see:
```
  VITE v7.2.4  ready in 200 ms
  ➜  Local:   http://localhost:5173/
```

### Step 4: Open in Browser

Go to: **http://localhost:5173**

## 🔐 Create Your First Account

1. Click "Register" link
2. Enter a username and password (min 8 characters)
3. Click "Register"
4. Login with your credentials

## 📋 Quick Workflow

### 1. Register a Car
- Go to **Cars** tab
- Click "+ Add Car"
- Fill in car details
- Save

### 2. Create Service Record
- Go to **Service Records** tab
- Click "+ New Record"
- Select car and service
- Set status to "completed"
- Save

### 3. Record Payment
- Go to **Payments** tab
- Click "+ Record Payment"
- Select service record
- Enter amount paid
- Save

### 4. Generate Bill
- In Payments table, click "Bill" button
- Print the bill using browser print (Ctrl+P)

### 5. View Reports
- Go to **Reports** tab
- Select a date for daily report
- View service statistics

## 📊 Dashboard Overview

The dashboard shows:
- Total cars registered
- Total service records
- Total payments processed
- Total revenue earned
- Last 5 payments

## 🔧 Default Services

| Service Code | Service Name | Price (RWF) |
|---|---|---|
| SVC001 | Engine repair | 150,000 |
| SVC002 | Transmission repair | 80,000 |
| SVC003 | Oil Change | 60,000 |
| SVC004 | Chain replacement | 40,000 |
| SVC005 | Disc replacement | 400,000 |
| SVC006 | Wheel alignment | 5,000 |

## 🆘 Troubleshooting

### Backend won't start

**Error: "Cannot find module"**
```bash
cd Backend
rm -rf node_modules package-lock.json
npm install
npm start
```

**Error: "Connection refused"**
- Check MySQL is running
- Verify credentials in Backend/server.js

### Frontend shows blank page

**Error: "Cannot reach server"**
- Ensure backend is running on port 5000
- Check browser console (F12) for errors
- Try hard refresh: Ctrl+Shift+R

### Database errors

**Error: "Database not found"**
- Backend will auto-create it on first start
- If not, manually create: `mysql -u root -e "CREATE DATABASE CRPMS;"`

**Error: "Access denied"**
- Check MySQL user credentials
- Ensure MySQL is actually running

## 📱 Responsive Design

The application works on:
- ✅ Desktop (1920x1080 and larger)
- ✅ Tablet (iPad, Android)
- ✅ Mobile (iPhone, Android)

## 🖨️ Printing

Click the "Print Bill" or "Print Report" button to:
- Open print dialog
- Preview before printing
- Save as PDF

Keyboard shortcut: **Ctrl+P** or **Cmd+P**

## 💾 Data Backup

To backup your data:

**Windows:**
```bash
mysqldump -u root CRPMS > backup.sql
```

**Mac/Linux:**
```bash
mysqldump -u root CRPMS > backup.sql
```

## 🚀 Production Deployment

See [CONFIGURATION.md](CONFIGURATION.md) for production setup.

## 📞 Support

For detailed information:
- See [README.md](README.md) for full documentation
- See [CONFIGURATION.md](CONFIGURATION.md) for configuration options
- Check Backend/server.js for API endpoint details

## 🎯 Common Tasks

### Add a new service type
1. Go to Services tab
2. Click "+ Add Service"
3. Enter service code (e.g., SVC007)
4. Enter service name
5. Enter price in RWF

### Delete a car
1. Go to Cars tab
2. Find the car in the table
3. Click Delete button
4. Confirm deletion

### Update service record status
1. Go to Service Records tab
2. Can only delete records (not edit via UI in this version)
3. Create new record with correct status

### Export daily report
1. Go to Reports tab
2. Select date
3. Click "Generate Report"
4. Click "Print Report"
5. Save as PDF

## ✨ Tips & Tricks

1. **Use today's date** for service dates and payment dates
2. **Match amounts** - Payment amount should match service price
3. **Check reports** regularly to track revenue
4. **Keep backups** of important data
5. **Monitor dashboard** for business metrics

---

**Ready to use!** 🎉

Start with Step 1 and you'll be running in 5 minutes.

For issues, check the troubleshooting section or see README.md.
