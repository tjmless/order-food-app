#!/usr/bin/env python3
# 临时分享服务器 - 立即生效

import http.server
import socketserver
import webbrowser
import threading
import time
from urllib.parse import urlencode
import requests

class SimpleHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

def start_local_server():
    """启动本地服务器"""
    PORT = 8080
    
    with socketserver.TCPServer(("", PORT), SimpleHTTPRequestHandler) as httpd:
        print(f"🚀 本地服务器已启动: http://localhost:{PORT}")
        print("📱 同一WiFi下的设备可以访问: http://您的IP:8080")
        
        # 获取本机IP
        import socket
        hostname = socket.gethostname()
        local_ip = socket.gethostbyname(hostname)
        print(f"🌐 您的IP地址: {local_ip}")
        print(f"🔗 分享链接: http://{local_ip}:8080")
        
        # 自动打开浏览器
        webbrowser.open(f"http://localhost:{PORT}")
        
        # 保持服务器运行
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n👋 服务器已停止")

def create_shareable_link():
    """尝试创建可分享的链接"""
    print("🔍 正在尝试创建可外部访问的链接...")
    
    # 使用免费的在线服务
    services = [
        {
            'name': 'LocalXpose',
            'url': 'https://localxpose.io',
            'description': '免费内网穿透服务'
        },
        {
            'name': 'Serveo',
            'url': 'https://serveo.net',
            'description': 'SSH隧道服务'
        },
        {
            'name': 'Telegram Bot API',
            'url': 'https://core.telegram.org/bots/api',
            'description': '通过Telegram分享'
        }
    ]
    
    print("\n📋 立即分享方案:")
    print("=" * 50)
    
    # 方案1: 使用LocalXpose（推荐）
    print("\n🎯 方案1: 使用 LocalXpose（最推荐）")
    print("   1. 访问: https://localxpose.io")
    print("   2. 下载客户端（可选）")
    print("   3. 运行: localxpose tunnel --to localhost:8080")
    print("   4. 获得类似: https://xxx.loclx.io 的链接")
    
    # 方案2: 使用Serveo
    print("\n🎯 方案2: 使用 Serveo（简单）")
    print("   1. 确保已安装SSH")
    print("   2. 运行: ssh -R 80:localhost:8080 serveo.net")
    print("   3. 获得类似: https://xxx.serveo.net 的链接")
    
    # 方案3: 使用Telegram文件分享
    print("\n🎯 方案3: 打包为ZIP分享（最保险）")
    print("   1. 将项目文件打包为ZIP")
    print("   2. 通过微信/QQ发送给朋友")
    print("   3. 朋友下载后直接在浏览器打开index.html")

if __name__ == "__main__":
    print("🎪 点餐小程序临时分享工具")
    print("=" * 50)
    
    # 启动本地服务器
    server_thread = threading.Thread(target=start_local_server)
    server_thread.daemon = True
    server_thread.start()
    
    # 等待服务器启动
    time.sleep(2)
    
    # 显示分享方案
    create_shareable_link()
    
    print("\n" + "=" * 50)
    print("💡 提示: 保持此窗口打开，关闭后链接失效")
    print("🛑 按 Ctrl+C 停止服务")
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n✅ 服务已停止")
        
    print("\n📝 长期解决方案: 使用GitHub Pages（永久免费）")