from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_env: str = "development"
    database_url: str = "sqlite:///./civluma_dev.db"
    cors_origins: str = "http://localhost:3000"
    bootstrap_org_name: str = "CIVLUMA"
    bootstrap_admin_email: str = ""
    bootstrap_admin_password: str = ""
    jwt_secret: str = ""
    jwt_expire_minutes: int = 480

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
