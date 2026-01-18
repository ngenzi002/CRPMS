# SmartPark CRPMS Configuration Guide

## Database Configuration

### Connection Details
- **Host**: localhost
- **User**: root
- **Password**: (empty by default)
- **Database**: CRPMS
- **Port**: 3306

**Connection file location**: `Backend/config/database.js`

To modify database credentials, edit `Backend/config/database.js`:

```javascript
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "CRPMS",
  // ... other settings
});
```

## Server Configuration

### Backend Port
- Default Port: **5000**
- Edit: `Backend/server.js` line `const PORT = 5000;`

### Frontend Port
- Default Port: **5173** (Vite)
- Edit: `Frontend/vite.config.js`

## API Configuration

### Base URL
Edit in `Frontend/src/api/api.js`:
```javascript
const API_URL = "http://localhost:5000/api";
```

## Session Configuration

Session settings in `Backend/server.js`:
- Timeout: 24 hours
- Secret: "smartpark-secret-key-2025"

To change secret for production:
```javascript
app.use(session({
  secret: "your-production-secret-key",
  // ... other settings
}));
```

## CORS Configuration

Frontend URL allowed: `http://localhost:5173`

To allow other origins in `Backend/server.js`:
```javascript
app.use(cors({
  origin: "http://your-domain.com",
  credentials: true
}));
```

## Database Backup

Backup your data:
```bash
mysqldump -u root CRPMS > backup.sql
```

Restore from backup:
```bash
mysql -u root CRPMS < backup.sql
```

## Troubleshooting

### Backend Connection Failed
- Verify MySQL is running
- Check credentials in `Backend/config/database.js`
- Ensure CRPMS database exists

### Port Already in Use
- Backend: Kill process on port 5000 or change port in server.js
- Frontend: Vite auto-uses next available port

### CORS Errors
- Check Frontend URL in Backend CORS config
- Ensure `credentials: true` in axios config (`Frontend/src/api/api.js`)

---

**Last Updated**: January 2026

