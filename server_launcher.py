"""
Marriage Proposal Launcher
This script starts a local web server and opens the proposal page
"""
import http.server
import socketserver
import webbrowser
import os
import sys
import threading
import time

# Get the directory where the exe is located
if getattr(sys, 'frozen', False):
    # Running as compiled exe
    BASE_DIR = os.path.dirname(sys.executable)
else:
    # Running as script
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))

PORT = 7777

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)
    
    def log_message(self, format, *args):
        # Suppress server logs
        pass

def start_server():
    """Start the HTTP server"""
    os.chdir(BASE_DIR)
    
    try:
        with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
            print(f"Server started at http://localhost:{PORT}")
            httpd.serve_forever()
    except OSError as e:
        if "Address already in use" in str(e):
            print(f"Port {PORT} is already in use. Trying to open existing server...")
            webbrowser.open(f"http://localhost:{PORT}")
        else:
            print(f"Error starting server: {e}")
            input("Press Enter to exit...")

def open_browser():
    """Open browser after a short delay"""
    time.sleep(1.5)  # Wait for server to start
    url = f"http://localhost:{PORT}"
    print(f"Opening {url} in your browser...")
    webbrowser.open(url)

def main():
    """Main function"""
    print("="*50)
    print("  💍 Marriage Proposal for Cutu 💖")
    print("="*50)
    print("\nStarting server...")
    print(f"The page will open automatically at http://localhost:{PORT}")
    print("\nPress Ctrl+C to stop the server\n")
    
    # Start browser in a separate thread
    browser_thread = threading.Thread(target=open_browser, daemon=True)
    browser_thread.start()
    
    # Start server (this blocks)
    try:
        start_server()
    except KeyboardInterrupt:
        print("\n\nServer stopped. Goodbye! 💕")
    except Exception as e:
        print(f"\nError: {e}")
        input("\nPress Enter to exit...")

if __name__ == "__main__":
    main()
