# 💍 How to Create the Executable (.exe) File

## Quick Steps:

### Step 1: Install PyInstaller
Open Command Prompt or PowerShell in this folder and run:
```
pip install pyinstaller
```

### Step 2: Create the Executable
Run this command:
```
python create_exe.py
```

**OR** run directly:
```
pyinstaller --onefile --windowed --name=MarriageProposal --add-data="index.html;." --add-data="customize.json;." --add-data="img;img" --add-data="style;style" --add-data="script;script" --add-data="song;song" server_launcher.py
```

### Step 3: Find Your Executable
After running, you'll find the .exe file in:
```
dist/MarriageProposal.exe
```

---

## What the Executable Does:

1. ✅ Starts a local web server automatically
2. ✅ Opens the proposal page in the browser
3. ✅ No installation needed for the recipient
4. ✅ Just double-click to run!

---

## Sharing the Executable:

### Option 1: Share Just the .exe
- The .exe file is **standalone** - it contains everything!
- Just send `MarriageProposal.exe` to the person
- They double-click it and it works!

### Option 2: Share the Whole Folder
- Zip the entire `valentine-day-special` folder
- Include the .exe file
- They can use either the .exe or just open `index.html`

---

## Troubleshooting:

**Problem:** "pyinstaller is not recognized"
- **Solution:** Install it first: `pip install pyinstaller`

**Problem:** "No module named http.server"
- **Solution:** You're using Python 2. Use Python 3 instead.

**Problem:** Executable is large
- **Solution:** This is normal - it includes Python runtime. Usually 10-20 MB.

**Problem:** Antivirus flags the .exe
- **Solution:** This is a false positive. PyInstaller executables sometimes trigger antivirus. You can:
  - Add exception in antivirus
  - Or share the folder with `index.html` instead

---

## Alternative: Use Online Tools

If you don't want to create the exe yourself, you can:
1. Use the `START.bat` file (simpler)
2. Or just share the folder with `index.html` (easiest)

The .exe is just for convenience - the HTML file works great on its own!

---

Made with ❤️ for Cutu
