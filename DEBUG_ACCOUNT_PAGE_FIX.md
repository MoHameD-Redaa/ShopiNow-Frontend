# Debugging Account Page - Step by Step

## Quick Test: Set Token Manually

Open browser console (F12) and run:

```javascript
// Set your token
localStorage.setItem('auth_token', 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJtb0BnbWFpbC5jb20iLCJpYXQiOjE3NjQyOTQ0OTksImV4cCI6MTc2NDM4MDg5OX0.PPl4cSjqlI10VRp3Ubqt4qmwRUsFQVWlFvgN2JUDRYhZnZjkNA0yKMjayrS9sbayz11nugWfTRWAISsy-ZDuZA');
localStorage.setItem('current_user', JSON.stringify({email: 'mo@gmail.com', name: 'Mohamed Reda', userId: 1}));

// Reload page
location.reload();
```

## Check Console Logs

After refreshing, you should see logs like:
- `[Account] Component initialized`
- `[Account] Init - Token exists: true`
- `[Account] Starting to load profile and orders...`
- `[Interceptor] Added token to request: http://localhost:8080/api/user/profile`
- `[API] getUserProfile - URL: ...`
- `[Account] Profile loaded successfully in Xms`

## Check Network Tab

1. Open DevTools (F12)
2. Go to **Network** tab
3. Refresh the page
4. Look for request to `/api/user/profile`
5. Check:
   - **Status**: Should be 200 (green) or 401 (red)
   - **Headers**: Should have `Authorization: Bearer ...`
   - **Response**: Should show user data

## Common Issues

### Issue 1: No Token in localStorage
**Check**: Run `localStorage.getItem('auth_token')` in console
**Fix**: Login again or set token manually (see above)

### Issue 2: Request Not Being Sent
**Check**: Network tab - no request to `/api/user/profile`
**Fix**: Check console for errors, verify component is loading

### Issue 3: Request Hanging (Pending)
**Check**: Network tab shows request as "pending"
**Fix**: 
- Check if backend is running: `curl http://localhost:8080/api/products`
- Check CORS settings
- Check backend logs

### Issue 4: 401 Unauthorized
**Check**: Network tab shows status 401
**Fix**: Token expired - login again

### Issue 5: CORS Error
**Check**: Console shows "CORS policy" error
**Fix**: Backend CORS config needs to allow `http://localhost:4200`

## What to Look For

1. **Console logs** - Should see `[Account]` and `[API]` prefixed logs
2. **Network request** - Should see request to `/api/user/profile`
3. **Request headers** - Should include `Authorization: Bearer ...`
4. **Response** - Should be 200 with user data

If you see the logs but no network request, the issue is in the component.
If you see the network request but it's pending, the issue is network/backend.
If you see 401, the token is invalid/expired.

