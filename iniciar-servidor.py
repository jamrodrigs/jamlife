#!/usr/bin/env python3
"""Servidor local simples para rodar o JamLife como PWA."""
import http.server
import socketserver
import webbrowser
import os

PORTA = 8080
DIRETORIO = os.path.dirname(os.path.abspath(__file__))
os.chdir(DIRETORIO)

class HandlerPWA(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

if __name__ == "__main__":
    with socketserver.TCPServer(("127.0.0.1", PORTA), HandlerPWA) as httpd:
        url = f"http://localhost:{PORTA}/index.html"
        print(f"JamLife rodando em {url}")
        print("Pressione Ctrl+C para encerrar.")
        try:
            webbrowser.open(url)
        except Exception:
            pass
        httpd.serve_forever()
