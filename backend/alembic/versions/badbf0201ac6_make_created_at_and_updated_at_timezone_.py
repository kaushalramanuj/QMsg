"""Make created_at and updated_at timezone aware

Revision ID: badbf0201ac6
Revises: c51d31aa1d91
Create Date: 2025-07-10 12:52:31.850483

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'badbf0201ac6'
down_revision: Union[str, None] = 'c51d31aa1d91'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade():
    # Users table
    op.alter_column('users', 'created_at',
        type_=sa.TIMESTAMP(timezone=True),
        existing_type=sa.TIMESTAMP(timezone=False),
        postgresql_using="created_at AT TIME ZONE 'UTC'"
    )
    op.alter_column('users', 'updated_at',
        type_=sa.TIMESTAMP(timezone=True),
        existing_type=sa.TIMESTAMP(timezone=False),
        postgresql_using="updated_at AT TIME ZONE 'UTC'"
    )

    # Messages table
    op.alter_column('messages', 'created_at',
        type_=sa.TIMESTAMP(timezone=True),
        existing_type=sa.TIMESTAMP(timezone=False),
        postgresql_using="created_at AT TIME ZONE 'UTC'"
    )
    op.alter_column('messages', 'read_at',
        type_=sa.TIMESTAMP(timezone=True),
        existing_type=sa.TIMESTAMP(timezone=False),
        postgresql_using="read_at AT TIME ZONE 'UTC'"
    )

def downgrade():
    # Users table
    op.alter_column('users', 'created_at',
        type_=sa.TIMESTAMP(timezone=False),
        existing_type=sa.TIMESTAMP(timezone=True),
        postgresql_using="created_at"
    )
    op.alter_column('users', 'updated_at',
        type_=sa.TIMESTAMP(timezone=False),
        existing_type=sa.TIMESTAMP(timezone=True),
        postgresql_using="updated_at"
    )

    # Messages table
    op.alter_column('messages', 'created_at',
        type_=sa.TIMESTAMP(timezone=False),
        existing_type=sa.TIMESTAMP(timezone=True),
        postgresql_using="created_at"
    )
    op.alter_column('messages', 'read_at',
        type_=sa.TIMESTAMP(timezone=False),
        existing_type=sa.TIMESTAMP(timezone=True),
        postgresql_using="read_at"
    )