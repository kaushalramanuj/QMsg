"""add profile_photo to user

Revision ID: c51d31aa1d91
Revises: b16795de03bc
Create Date: 2025-07-08 16:43:17.824196

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'c51d31aa1d91'
down_revision: Union[str, None] = 'b16795de03bc'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade():
    op.add_column('users', sa.Column('profile_photo', sa.String(length=512), nullable=True))

def downgrade():
    op.drop_column('users', 'profile_photo')