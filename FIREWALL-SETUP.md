# Firewall Configuration for CTF Frontend

## Problem
Your React app is running on port 3000 but other devices on the network can't access it because Windows Firewall is blocking the connection.

## Solution - Choose ONE method:

### ⭐ METHOD 1: Using Batch File (EASIEST - RECOMMENDED)

1. **Right-click** on `fix-firewall.bat`
2. Select **"Run as administrator"**
3. Click **"Yes"** when prompted
4. Done! ✅

---

### METHOD 2: Using PowerShell Script

1. **Right-click** on `add-firewall-rule.ps1`
2. Select **"Run with PowerShell"**
3. If you get an execution policy error, first run this in PowerShell (Admin):
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
4. Then run the script again

---

### METHOD 3: Manual Command (PowerShell Admin)

1. Press **Windows + X**
2. Select **"Windows PowerShell (Admin)"** or **"Terminal (Admin)"**
3. Copy and paste this command:
   ```powershell
   New-NetFirewallRule -DisplayName "React Dev Server" -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow -Enabled True -Profile Any
   ```
4. Press Enter

---

### METHOD 4: Windows Firewall GUI

1. Press **Windows + R**
2. Type `wf.msc` and press Enter
3. Click **"Inbound Rules"** (left sidebar)
4. Click **"New Rule..."** (right sidebar)
5. Select **"Port"** → Click **Next**
6. Select **"TCP"**
7. Select **"Specific local ports"**: type `3000` → Click **Next**
8. Select **"Allow the connection"** → Click **Next**
9. **Check ALL THREE boxes**: Domain, Private, Public → Click **Next**
10. Name: `React Dev Server` → Click **Finish**

---

## Verify Firewall Rule

After adding the rule, verify it worked:

```powershell
Get-NetFirewallRule -DisplayName "React Dev Server" | Format-Table DisplayName, Enabled, Direction, Action
```

You should see:
```
DisplayName         Enabled Direction Action
-----------         ------- --------- ------
React Dev Server    True    Inbound   Allow
```

---

## Access Your App

Once the firewall rule is added:

- **On your computer**: http://localhost:3000
- **From other devices**: http://192.168.144.1:3000

---

## Troubleshooting

If it still doesn't work:

1. **Check if the server is running**:
   ```
   npm start
   ```

2. **Verify the .env file exists** with:
   ```
   HOST=0.0.0.0
   DANGEROUSLY_DISABLE_HOST_CHECK=true
   ```

3. **Check if port is listening**:
   ```powershell
   netstat -ano | findstr :3000
   ```

4. **Temporarily disable Windows Firewall** (for testing):
   - Open Windows Security
   - Go to "Firewall & network protection"
   - Turn off firewall for Private network
   - Test if app is accessible
   - Turn firewall back on

5. **Make sure both devices are on the same network**

---

## Remove Firewall Rule (if needed)

```powershell
Remove-NetFirewallRule -DisplayName "React Dev Server"
```

Or use:
```
netsh advfirewall firewall delete rule name="React Dev Server"
```
