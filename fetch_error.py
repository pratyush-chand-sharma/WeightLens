import urllib.request
import json

url = "http://127.0.0.1:8081/node_modules/expo-router/entry.bundle?platform=web"
try:
    req = urllib.request.Request(url, headers={'Accept': 'application/json'})
    with urllib.request.urlopen(req) as response:
        print("HTTP", response.getcode())
        data = response.read()
        print(data.decode('utf-8')[:5000])
except urllib.error.HTTPError as e:
    print("HTTP Error:", e.code)
    print(e.read().decode('utf-8')[:5000])
except Exception as e:
    print("Error:", e)
