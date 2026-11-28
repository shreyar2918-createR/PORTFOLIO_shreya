from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os


class SpaHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        clean_path = self.path.split("?")[0].split("#")[0].lstrip("/")
        target = Path(clean_path)
        if clean_path and target.exists() and target.is_file():
            return super().do_GET()
        if clean_path and "." in clean_path.split("/")[-1]:
            return super().do_GET()
        self.path = "/index.html"
        return super().do_GET()


if __name__ == "__main__":
    os.chdir(Path(__file__).resolve().parent)
    server = ThreadingHTTPServer(("localhost", 3000), SpaHandler)
    print("Serving SPA at http://localhost:3000")
    server.serve_forever()
