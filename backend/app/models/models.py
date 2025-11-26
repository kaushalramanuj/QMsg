from sqlalchemy import Column, String, LargeBinary, DateTime, Boolean, ForeignKey, Text, Integer
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime, timezone # Import the timezone object

from app.core.database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    username = Column(String(50), unique=True, nullable=False, index=True)
    email = Column(String(100), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    kyber_public_key = Column(LargeBinary, nullable=False)
    kyber_private_key = Column(LargeBinary, nullable=False)  # Encrypted with user's password
    reset_otp = Column(String, nullable=True)
    reset_otp_expires = Column(DateTime, nullable=True)
    otp_attempts = Column(Integer, default=0)
    last_otp_request = Column(DateTime, nullable=True)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
    profile_photo = Column(String(512), nullable=True)

    # Relationships
    sent_messages = relationship("Message", foreign_keys="Message.sender_id", back_populates="sender")
    received_messages = relationship("Message", foreign_keys="Message.recipient_id", back_populates="recipient")

class Message(Base):
    __tablename__ = "messages"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    sender_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    recipient_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    subject = Column(String(255))
    encrypted_content = Column(LargeBinary, nullable=False)
    encrypted_content_for_recipient = Column(LargeBinary, nullable=False)
    encrypted_content_for_sender = Column(LargeBinary, nullable=False)
    encrypted_symmetric_key = Column(LargeBinary, nullable=False)  # Kyber-encrypted AES key for recipient
    sender_encrypted_symmetric_key = Column(LargeBinary, nullable=False)  # For sender to decrypt the message
    
    # MODIFIED LINE: Changed default to be timezone-aware UTC
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    
    read_at = Column(DateTime, nullable=True)
    is_deleted = Column(Boolean, default=False)
    
    # Relationships
    sender = relationship("User", foreign_keys=[sender_id], back_populates="sent_messages")
    recipient = relationship("User", foreign_keys=[recipient_id], back_populates="received_messages")
