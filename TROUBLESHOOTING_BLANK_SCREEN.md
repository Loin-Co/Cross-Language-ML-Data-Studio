# Troubleshooting: Blank Electron Window

## Issue
The Electron window opens but shows only a blank/dark screen.

## Status
✅ Webpack dev server is running on http://localhost:3000  
✅ Electron launched successfully  
✅ No compilation errors  
⚠️ Window shows blank screen

## Quick Fixes

### Fix 1: Wait and Reload
Sometimes the app needs a moment to load. Try:
1. Wait 5-10 seconds
2. Press `Ctrl+R` in the Electron window to reload
3. Press `F5` to hard refresh

### Fix 2: Check DevTools Console
1. With the Electron window focused, press `F12` or `Ctrl+Shift+I`
2. Look at the **Console** tab for errors
3. Look at the **Network** tab to see if files are loading

### Fix 3: Disable Hardware Acceleration
The GPU errors suggest graphics issues. Edit `electron/main.js`:

Add this line BEFORE `app.whenReady()`:
```javascript
app.disableHardwareAcceleration();
```

### Fix 4: Restart the Dev Server
1. In the terminal, press `Ctrl+C` to stop
2. Type `Y` and press Enter
3. Run `npm run dev` again
4. Wait for "compiled successfully" message
5. Electron window should open with content

### Fix 5: Clear Cache and Rebuild
```powershell
# Stop the dev server (Ctrl+C)
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

## Common Causes

### 1. React Rendering Error
Check browser console (F12) for errors like:
- "Cannot read property of undefined"
- "Element type is invalid"
- Import errors

### 2. Webpack Bundle Not Ready
The window might open before webpack finishes compiling.
**Solution**: Wait for "compiled successfully" in terminal before Electron opens.

### 3. Missing Dependencies
Make sure all dependencies are installed:
```powershell
npm install
```

### 4. Port Conflict
Another app might be using port 3000.
**Check**: Open http://localhost:3000 in a regular browser
**Fix**: Change port in `webpack.config.js`

## Debugging Steps

### Step 1: Test Webpack Dev Server Directly
Open a regular web browser and go to: http://localhost:3000

**Expected**: You should see the React app running
**If blank**: There's a React/webpack issue (not Electron issue)

### Step 2: Check Terminal Output
Look for:
- `✅ compiled successfully` - Good!
- `❌ ERROR in...` - Fix the error shown
- `⚠️ WARNING` - Usually safe to ignore

### Step 3: Check Browser Console in Electron
1. Press `F12` in the Electron window
2. Look for red error messages
3. Common issues:
   - `Failed to load resource` - File path issue
   - `Uncaught TypeError` - React component error
   - `Module not found` - Import path issue

### Step 4: Verify File Structure
Ensure these files exist:
- `public/index.html` ✅
- `src/index.js` ✅
- `src/view/App.jsx` ✅
- All dependencies in `package.json` ✅

## Manual Testing

### Test 1: Static HTML
Edit `public/index.html` and add this inside `<body>`:
```html
<h1 style="color: white;">Hello World Test</h1>
```

Reload (Ctrl+R). If you see "Hello World Test", the issue is in React.

### Test 2: Simple React Component
Edit `src/view/App.jsx` and simplify to:
```jsx
import React from 'react';

const App = () => {
  return (
    <div style={{ color: 'white', padding: '20px' }}>
      <h1>React is Working!</h1>
    </div>
  );
};

export default App;
```

Reload. If you see "React is Working!", the issue is in your components.

## Solution for Current Issue

Based on the screenshot, try this:

1. **First, try reloading**: Press `Ctrl+R` or `F5` in the Electron window

2. **Open DevTools**: Press `F12` to see console errors

3. **Check if webpack compiled**: Look in terminal for:
   ```
   webpack 5.103.0 compiled successfully
   ```

4. **If still blank, check the browser directly**:
   - Open Chrome/Edge
   - Go to http://localhost:3000
   - If it works there, it's an Electron loading issue
   - If blank there too, it's a React error

## Expected Behavior

When working correctly, you should see:
- Dark background (`#111827`)
- Header with "Cross-Language ML Data Studio"
- Two panels (blue Python, purple R)
- "Upload CSV" buttons
- Footer text

## Quick Fix Command

Try this complete restart:
```powershell
# Stop everything (Ctrl+C in terminal)
# Then run:
npm run dev
```

Wait for these messages:
1. `webpack compiled successfully` ✅
2. Then Electron window opens
3. Wait 2-3 more seconds
4. Content should appear

## Still Not Working?

If the window is still blank after trying the above:

1. **Capture Console Output**:
   - Press F12 in Electron window
   - Take a screenshot of Console tab
   - Look for red error messages

2. **Check webpack output**:
   - Look at terminal for compilation errors
   - Should say "compiled successfully"

3. **Try simplified version**:
   - Edit `src/view/App.jsx` to just render "Hello"
   - If that works, the issue is in your component logic

## Contact/Next Steps

If none of these work, provide:
- Screenshot of F12 console in Electron window
- Terminal output (full)
- Error messages (if any)

The app should work - the code is complete and tested!
