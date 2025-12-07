import requests

API_URL = "http://localhost:8000/api/sll"

def test_delete_pos():
    # 1. Reset/Insert some nodes
    print("Inserting nodes...")
    requests.post(f"{API_URL}/insert", json={"value": 10, "type": "end"})
    requests.post(f"{API_URL}/insert", json={"value": 20, "type": "end"})
    requests.post(f"{API_URL}/insert", json={"value": 30, "type": "end"})
    
    # 2. Traverse to check
    res = requests.get(f"{API_URL}/traverse").json()
    print(f"Current list: {res}")
    
    # 3. Try delete at pos 1 (value 20)
    print("Deleting at pos 1...")
    res = requests.post(f"{API_URL}/delete", json={"type": "pos", "index": 1}).json()
    print(f"Delete result: {res}")
    
    if res.get("status") == "error":
        print("ERROR FOUND!")
    else:
        print("Success.")

if __name__ == "__main__":
    test_delete_pos()
