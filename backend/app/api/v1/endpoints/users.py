from fastapi import APIRouter, UploadFile, File, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
import uuid
import os

from app.core.database import get_db
from app.models.models import User, Message
from app.schemas.schemas import UserResponse, UserPublicKey, UserList
from app.api.v1.endpoints.auth import get_current_user

router = APIRouter()

UPLOAD_DIR = "static/profile_photos"

@router.post("/profile/photo")
async def upload_profile_photo(
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Only allow images
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Only image files are allowed.")

    # Save file
    ext = os.path.splitext(file.filename)[1]
    filename = f"{current_user.id}_{uuid.uuid4().hex}{ext}"
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    file_path = os.path.join(UPLOAD_DIR, filename)
    with open(file_path, "wb") as f:
        f.write(await file.read())

    # Update user profile
    current_user.profile_photo = f"/{file_path.replace(os.sep, '/')}"
    db.add(current_user)
    await db.commit()
    await db.refresh(current_user)
    return {"profile_photo": current_user.profile_photo}

@router.get("/me", response_model=UserResponse)
async def read_user_me(current_user: User = Depends(get_current_user)):
    return current_user

@router.get("/list", response_model=UserList)
async def get_users(
    skip: int = 0,
    limit: int = 50,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get list of all users (excluding current user)
    """
    # Get total count
    count_query = select(User).where(User.id != current_user.id)
    count_result = await db.execute(count_query)
    total = len(count_result.scalars().all())
    
    # Get users with pagination
    query = select(User).where(User.id != current_user.id).offset(skip).limit(limit)
    result = await db.execute(query)
    users = result.scalars().all()
    
    return UserList(users=users, total=total)

@router.get("/search", response_model=List[UserResponse])
async def search_users(
    query: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    search = f"%{query}%"
    stmt = select(User).where(
        (User.username.ilike(search)) | (User.email.ilike(search))
    ).where(User.id != current_user.id)
    
    result = await db.execute(stmt)
    users = result.scalars().all()
    return users

@router.get("/{user_id}/public-key", response_model=UserPublicKey)
async def get_user_public_key(
    user_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = select(User).where(User.id == user_id)
    result = await db.execute(query)
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return {"user_id": user.id, "public_key": user.kyber_public_key} 

@router.delete("/me")  # Remove status_code=status.HTTP_204_NO_CONTENT
async def delete_account(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Delete the current user's account and all associated data
    """
    try:
        # Delete all messages sent by this user
        sent_messages = select(Message).where(Message.sender_id == current_user.id)
        result = await db.execute(sent_messages)
        for message in result.scalars().all():
            await db.delete(message)
        
        # Delete all messages received by this user
        received_messages = select(Message).where(Message.recipient_id == current_user.id)
        result = await db.execute(received_messages)
        for message in result.scalars().all():
            await db.delete(message)
        
        # Delete the user
        await db.delete(current_user)
        await db.commit()
        
        return {"message": "Account deleted successfully"}
        
    except Exception as e:
        await db.rollback()
        print(f"Error deleting account: {str(e)}")  # Add logging
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to delete account: {str(e)}"
        )