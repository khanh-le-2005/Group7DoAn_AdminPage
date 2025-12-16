import requests
import urllib3
# Tắt cảnh báo bảo mật
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

def get_alienvault_alarms():
    """
    Hàm trả về dữ liệu GIẢ LẬP (Hard-coded) để demo
    """
    return [
        {
            "id": "AV-ALERT-2024-001",
            "risk": "high",
            "intent": "Brute Force Authentication (Đăng nhập sai 15 lần)",
            "source_ip": "192.168.1.50",
            "timestamp": "2025-12-03 08:30:00",
            "username": "khanh_admin",
            "email": "khanh071125@gmail.com" # 👈 Đã có dấu phẩy ở dòng trên nên dòng này ko lỗi nữa
        },

        {
            "id": "AV-ALERT-2024-001",
            "risk": "high",
            "intent": "lọ quá nhiều (lọ chí tôn)",
            "source_ip": "192.168.1.50",
            "timestamp": "2025-12-03 08:30:00",
            "username": "HCường",
            "email": "chuttois2s3@gmail.com" # 👈 Đã có dấu phẩy ở dòng trên nên dòng này ko lỗi nữa
        },

        {
            "id": "AV-ALERT-2024-002",
            "risk": "medium",
            "intent": "Data Exfiltration (Download dữ liệu trái phép)",
            "source_ip": "10.0.0.5",
            "timestamp": "2025-12-03 09:15:00",
            "username": "Hlong",
            "email": "taotenlinh0003@gmail.com"
        }
    ]