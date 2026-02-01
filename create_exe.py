"""
Script to create executable for Marriage Proposal
Run this to create the .exe file
"""
import subprocess
import sys
import os

def install_pyinstaller():
    """Install PyInstaller if not already installed"""
    try:
        import PyInstaller
        print("PyInstaller is already installed!")
    except ImportError:
        print("Installing PyInstaller...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "pyinstaller"])
        print("PyInstaller installed successfully!")

def create_exe():
    """Create the executable file"""
    print("\n" + "="*50)
    print("Creating Marriage Proposal Executable...")
    print("="*50 + "\n")
    
    # PyInstaller command
    cmd = [
        "pyinstaller",
        "--onefile",  # Single executable file
        "--windowed",  # No console window
        "--name=MarriageProposal",  # Name of exe
        "--icon=NONE",  # No icon (can add icon later)
        "--add-data=index.html;.",  # Include HTML
        "--add-data=customize.json;.",  # Include JSON
        "--add-data=img;img",  # Include images folder
        "--add-data=style;style",  # Include styles folder
        "--add-data=script;script",  # Include scripts folder
        "--add-data=song;song",  # Include song folder
        "server_launcher.py"  # Main script
    ]
    
    try:
        subprocess.check_call(cmd)
        print("\n" + "="*50)
        print("✅ SUCCESS! Executable created!")
        print("="*50)
        print("\nLocation: dist/MarriageProposal.exe")
        print("\nYou can now share this .exe file!")
        print("The recipient just needs to double-click it to run.")
    except subprocess.CalledProcessError as e:
        print(f"\n❌ Error creating executable: {e}")
        print("\nMake sure PyInstaller is installed:")
        print("  pip install pyinstaller")
    except FileNotFoundError:
        print("\n❌ PyInstaller not found!")
        print("Installing PyInstaller...")
        install_pyinstaller()
        print("\nPlease run this script again.")

if __name__ == "__main__":
    install_pyinstaller()
    create_exe()
