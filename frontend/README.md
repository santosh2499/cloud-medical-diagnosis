# Hospital Medical Diagnosis Portal - Frontend

React-based frontend for the cloud medical diagnosis system. Provides a user-friendly interface for doctors to upload and analyze medical images.

## Features

- 🔐 **Doctor Authentication** - Login with demo credentials
- 📤 **Image Upload** - Upload medical images for analysis
- 🤖 **Real-time Diagnosis** - Get instant predictions and confidence scores
- 📋 **Diagnosis History** - View previous diagnoses and results
- 📄 **PDF Reports** - Generate professional PDF reports
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations

## Prerequisites

- Node.js (v14+)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

1. Start the development server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Login with demo credentials:
   - Username: `doctor`
   - Password: `1234`

## Demo Credentials

```
Username: doctor
Password: 1234
```

## Project Structure

```
src/
├── App.js              # Main application component
├── App.css             # Global styles
├── Login.js            # Login page component
├── Login.css           # Login styles
├── Dashboard.js        # Main dashboard component
├── Dashboard.css       # Dashboard styles
├── History.js          # History view component
├── History.css         # History styles
├── index.js            # React entry point
└── index.css           # Index styles
```

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

## Backend API Integration

The frontend connects to the Flask backend on `http://127.0.0.1:5000` with the following endpoints:

- `POST /upload` - Upload and analyze medical images
- `GET /history` - Fetch diagnosis history
- `GET /generate_report` - Generate PDF report

All API calls require the `Authorization: demo-token` header.

## API Communication

The frontend uses `axios` for HTTP requests and includes proper error handling and loading states.

Example API request:
```javascript
const res = await axios.post(
  "http://127.0.0.1:5000/upload",
  formData,
  {
    headers: {
      Authorization: "demo-token",
      "Content-Type": "multipart/form-data",
    },
  }
);
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Team Assignment (DAY 11)

**Member A**: Create and maintain this React frontend
- Handle login/authentication
- Image upload interface
- Results display

## Notes

- The frontend expects the backend to be running on `http://127.0.0.1:5000`
- All API requests are protected with a demo token
- Doctor name from login is displayed in the dashboard header
- Images are previewed before upload
- Results show prediction and confidence score
- Reports can be generated after successful diagnosis

## Future Enhancements

- Real user authentication system
- Patient management
- Advanced filtering and search in history
- Export to multiple formats
- Real-time notifications
- Dark mode

## License

This project is part of the Medical Diagnosis FaaS system.
