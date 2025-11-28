# Debugging Account Page Loading Issue

## Quick Fix: Manually Set Token

If your token is not in localStorage, you can manually set it in the browser console:

1. Open browser DevTools (F12)
2. Go to Console tab
3. Run this command:
```javascript
localStorage.setItem('auth_token', 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJtb0BnbWFpbC5jb20iLCJpYXQiOjE3NjQyOTQ0OTksImV4cCI6MTc2NDM4MDg5OX0.PPl4cSjqlI10VRp3Ubqt4qmwRUsFQVWlFvgN2JUDRYhZnZjkNA0yKMjayrS9sbayz11nugWfTRWAISsy-ZDuZA');
localStorage.setItem('current_user', JSON.stringify({email: 'mo@gmail.com', name: 'Mohamed Reda', userId: 1}));
location.reload();
```

## Check What's Happening

1. **Open Browser Console** (F12 → Console tab)
2. **Check for errors** - Look for red error messages
3. **Check Network tab** - See if the request to `/api/user/profile` is:
   - Being sent
   - What status code it returns
   - How long it takes

## Common Issues

### Issue 1: Token Not in localStorage
**Symptom**: Console shows "No token found"
**Fix**: Login again or manually set token (see above)

### Issue 2: CORS Error
**Symptom**: Console shows "CORS policy" error
**Fix**: Check backend CORS configuration allows `http://localhost:4200`

### Issue 3: Request Hanging
**Symptom**: Network tab shows request pending forever
**Fix**: 
- Check if backend is running on port 8080
- Check backend logs for errors
- Verify network connectivity

### Issue 4: 401 Unauthorized
**Symptom**: Request returns 401
**Fix**: Token might be expired - login again

## Debug Steps

1. Check localStorage:
```javascript
console.log('Token:', localStorage.getItem('auth_token'));
console.log('User:', localStorage.getItem('current_user'));
```

2. Test API directly:
```javascript
fetch('http://localhost:8080/api/user/profile', {
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('auth_token')
  }
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
```

3. Check if backend is running:
```javascript
fetch('http://localhost:8080/api/products')
.then(r => r.json())
.then(data => console.log('Backend is running, products:', data.length))
.catch(err => console.error('Backend not reachable:', err));
```

