from cryptography.fernet import Fernet
import json
import base64
import hashlib


class PIIEncryption:
    """Encrypt PII fields using Fernet (AES-128)"""
    
    def __init__(self, encryption_key: str):
        """
        Args:
            encryption_key: 32-byte base64-encoded key
        """
        self.cipher = Fernet(encryption_key.encode())
    
    def encrypt(self, plaintext: str) -> str:
        """Encrypt plaintext to base64 string"""
        encrypted_bytes = self.cipher.encrypt(plaintext.encode())
        return base64.b64encode(encrypted_bytes).decode()
    
    def decrypt(self, ciphertext: str) -> str:
        """Decrypt base64 string to plaintext"""
        encrypted_bytes = base64.b64decode(ciphertext.encode())
        decrypted_bytes = self.cipher.decrypt(encrypted_bytes)
        return decrypted_bytes.decode()
    
    @staticmethod
    def hash_ssn(ssn: str) -> str:
        """Generate SHA-256 hash of SSN"""
        return hashlib.sha256(ssn.encode()).hexdigest()
    
    @staticmethod
    def generate_key() -> str:
        """Generate new Fernet key"""
        return Fernet.generate_key().decode()


# Example usage
if __name__ == "__main__":
    # Generate new key (store in Azure Key Vault)
    key = PIIEncryption.generate_key()
    print(f"Generated key: {key}")
    
    # Encrypt customer data
    encryptor = PIIEncryption(key)
    
    customer = {
        "first_name": "John",
        "last_name": "Doe",
        "email": "john.doe@example.com",
        "ssn": "111-22-3333"
    }
    
    encrypted_customer = {
        "ssn_hash": encryptor.hash_ssn(customer["ssn"]),
        "ssn_last_4": customer["ssn"][-4:],
        "pii_encrypted": {
            "first_name": encryptor.encrypt(customer["first_name"]),
            "last_name": encryptor.encrypt(customer["last_name"]),
            "email": encryptor.encrypt(customer["email"])
        }
    }
    
    print(json.dumps(encrypted_customer, indent=2))
    
    # Decrypt for use
    decrypted_first_name = encryptor.decrypt(encrypted_customer["pii_encrypted"]["first_name"])
    print(f"\nDecrypted first name: {decrypted_first_name}")