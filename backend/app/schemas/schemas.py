from pydantic import BaseModel, EmailStr, UUID4, validator, Field
from typing import Optional, List
from datetime import datetime
import base64
import uuid
import re

class DecryptedMessage(BaseModel):
    id: str
    sender_id: str
    recipient_id: str
    subject: str
    decrypted_content: str
    created_at: str
    read_at: Optional[str] = None
    is_deleted: bool
    sender_username: str
    decryption_failed: Optional[bool] = False

class ConversationResponse(BaseModel):
    success: bool
    messages: List[DecryptedMessage]

class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

    @validator('password')
    def password_strength(cls, v):
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        if not re.search(r'[A-Z]', v):
            raise ValueError('Password must contain at least one uppercase letter')
        if not re.search(r'[a-z]', v):
            raise ValueError('Password must contain at least one lowercase letter')
        if not re.search(r'[0-9]', v):
            raise ValueError('Password must contain at least one number')
        if not re.search(r'[^A-Za-z0-9]', v):
            raise ValueError('Password must contain at least one special character')
        return v

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: UUID4
    created_at: datetime
    profile_photo: Optional[str] = None

    class Config:
        from_attributes = True

class UserList(BaseModel):
    users: List[UserResponse]
    total: int

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    user_id: Optional[UUID4] = None

class MessageBase(BaseModel):
    recipient_id: UUID4
    subject: str
    content: str  # Plain text content to be encrypted

class MessageCreate(MessageBase):
    content: str = Field(..., max_length=2000)

class MessageResponse(BaseModel):
    id: UUID4
    sender_id: UUID4
    recipient_id: UUID4
    subject: str
    encrypted_content: bytes  # Will be base64 encoded in response
    encrypted_symmetric_key: bytes  # Will be base64 encoded in response
    created_at: datetime
    read_at: Optional[datetime]
    is_deleted: bool = False

    class Config:
        from_attributes = True

    @validator('encrypted_content', 'encrypted_symmetric_key')
    def encode_bytes(cls, v):
        return base64.b64encode(v).decode()

class UserPublicKey(BaseModel):
    user_id: UUID4
    public_key: bytes  # Will be base64 encoded in response

    class Config:
        from_attributes = True

    @validator('public_key')
    def encode_public_key(cls, v):
        return base64.b64encode(v).decode()

class MessageList(BaseModel):
    messages: List[MessageResponse]
    total: int

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class VerifyOTPRequest(BaseModel):
    email: EmailStr
    otp: str

class ResetPasswordRequest(BaseModel):
    email: EmailStr
    otp: str
    new_password: str

    @validator('new_password')
    def password_strength(cls, v):
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        if not re.search(r'[A-Z]', v):
            raise ValueError('Password must contain at least one uppercase letter')
        if not re.search(r'[a-z]', v):
            raise ValueError('Password must contain at least one lowercase letter')
        if not re.search(r'[0-9]', v):
            raise ValueError('Password must contain at least one number')
        if not re.search(r'[^A-Za-z0-9]', v):
            raise ValueError('Password must contain at least one special character')
        return v

class OTPResponse(BaseModel):
    message: str
    expires_in: int  # seconds until OTP expires 

class ChangePasswordRequest(BaseModel):
    old_password: str
    new_password: str

    @validator('new_password')
    def password_strength(cls, v):
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        if not re.search(r'[A-Z]', v):
            raise ValueError('Password must contain at least one uppercase letter')
        if not re.search(r'[a-z]', v):
            raise ValueError('Password must contain at least one lowercase letter')
        if not re.search(r'[0-9]', v):
            raise ValueError('Password must contain at least one number')
        if not re.search(r'[^A-Za-z0-9]', v):
            raise ValueError('Password must contain at least one special character')
        return v