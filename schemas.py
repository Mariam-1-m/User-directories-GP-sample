from typing import Literal
from pydantic import BaseModel

class UserBase(BaseModel):
    name: str
    email: str
    role: Literal["admin", "standard"]

class UserCreate(UserBase):
    pass

class UserUpdate(UserBase):
    pass

class UserSchema(UserBase):
    id: int

    model_config = {"from_attributes": True}