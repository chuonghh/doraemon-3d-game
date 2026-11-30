from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
import webbrowser


ROOT = Path(__file__).resolve().parent
handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
url = f"http://127.0.0.1:{server.server_address[1]}/"

print("Doraemon 3D đang chạy tại:", url)
print("Giữ cửa sổ này mở khi chơi. Nhấn Ctrl+C để dừng máy chủ.")
threading.Timer(0.8, lambda: webbrowser.open(url)).start()

try:
    server.serve_forever()
except KeyboardInterrupt:
    print("\nĐã dừng game.")
finally:
    server.server_close()
