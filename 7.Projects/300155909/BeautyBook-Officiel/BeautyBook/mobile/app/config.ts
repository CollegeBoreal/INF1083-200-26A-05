// Use your HTTPS API deployment or a public HTTPS tunnel for a physical device.
// Android emulator: http://10.0.2.2:8000 (requires a development-only cleartext policy).
// iOS simulator: http://127.0.0.1:8000 (requires a development-only ATS exception).
// The safe default below intentionally requires configuration; never ship demo HTTP exceptions.
export const API_BASE = 'https://YOUR-BEAUTYBOOK-API.example.com';
