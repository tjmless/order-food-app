#!/usr/bin/env python3
# 内网穿透脚本 - 让您的点餐小程序可以被任何网络访问

from pyngrok import ngrok
import time
import webbrowser

# 设置ngrok认证令牌（可选，但推荐）
# ngrok.set_auth_token("您的ngrok_token")

print("🚀 正在启动内网穿透服务...")

# 创建HTTP隧道，端口8000
tunnel = ngrok.connect(8000, "http")

# 获取公共URL
public_url = tunnel.public_url
print(f"✅ 内网穿透成功！")
print(f"🌐 您的点餐小程序现在可以通过以下链接访问：")
print(f"🔗 {public_url}")
print("\n📱 任何人都可以访问这个链接，无论他们使用什么网络！")
print("\n⚠️  注意：保持这个窗口打开，关闭后链接将失效")
print("💡 提示：按 Ctrl+C 停止服务")

# 自动打开浏览器
webbrowser.open(public_url)

# 保持运行
try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    print("\n👋 停止内网穿透服务...")
    ngrok.disconnect(tunnel.public_url)
    ngrok.kill()
    print("✅ 服务已停止")