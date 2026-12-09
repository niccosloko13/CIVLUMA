from pydantic import BaseModel, ConfigDict, Field
from typing import Literal


class LoginInput(BaseModel):
    email: str = Field(min_length=3, max_length=254)
    password: str = Field(min_length=1, max_length=200)


class UserView(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    email: str
    role: str
    organization_id: str


class LoginView(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserView


class SurveyCreate(BaseModel):
    title: str = Field(min_length=3, max_length=220)
    purpose: str = Field(min_length=5, max_length=4000)
    target_population: str = Field(min_length=3, max_length=300)
    collection_modes: list[Literal["face_to_face", "online", "telephone"]] = Field(min_length=1)


class SurveyView(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    title: str
    purpose: str
    target_population: str
    methodology_status: str
    collection_modes: list[str]
    created_at: str
    municipality_name: str


class SourceView(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    name: str
    institution: str
    category: str
    url: str
    description: str
    integration_status: str
