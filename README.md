# EcomTool Backend API

Backend API đơn giản bằng Node.js và Express để lưu email vào database.json.

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

## Chạy Server

### Development mode (với nodemon - auto reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

Server sẽ chạy trên `http://localhost:3000`

## API Endpoints

### POST /api/save-email
Lưu email vào database.

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Email saved successfully",
  "data": {
    "email": "user@example.com",
    "timestamp": "2024-01-01T12:00:00.000Z",
    "id": "1704110400000"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "Email is required"
}
```

### GET /api/emails
Lấy tất cả emails đã lưu (dùng để test).

**Response:**
```json
{
  "success": true,
  "count": 2,
  "emails": [
    {
      "email": "user1@example.com",
      "timestamp": "2024-01-01T12:00:00.000Z",
      "id": "1704110400000"
    }
  ]
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## Database

Emails được lưu trong file `database.json` với format:
```json
{
  "emails": [
    {
      "email": "user@example.com",
      "timestamp": "2024-01-01T12:00:00.000Z",
      "id": "1704110400000"
    }
  ]
}
```

## Tích hợp với Frontend

Ví dụ sử dụng JavaScript fetch:

```javascript
async function saveEmail(email) {
    try {
        const response = await fetch('http://localhost:3000/api/save-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: email })
        });
        
        const data = await response.json();
        
        if (data.success) {
            console.log('Email saved:', data.data);
        } else {
            console.error('Error:', data.message);
        }
    } catch (error) {
        console.error('Network error:', error);
    }
}
```

## Port

Mặc định server chạy trên port 3000. Có thể thay đổi bằng biến môi trường:
```bash
PORT=8080 npm start
```

