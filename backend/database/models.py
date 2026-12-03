
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Date,
    DateTime,
    BigInteger,
    Enum,
    ForeignKey,
    func
)

from database.db import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), nullable=False, unique=True)
    password = Column(String(255), nullable=False)
    profile_image = Column(String(255), nullable=True)
    plan = Column(
        Enum("Free", "Pro", "Premium"),
        nullable=True,
        server_default="Free"
    )
    ai_credits = Column(Integer, nullable=True, server_default="100")
    created_at = Column(DateTime, nullable=True, server_default=func.now())


class Video(Base):
    __tablename__ = "videos"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, nullable=True)
    youtube_url = Column(Text, nullable=False)
    video_id = Column(String(100), nullable=True)
    title = Column(String(255), nullable=True)
    description = Column(Text, nullable=True)
    thumbnail = Column(Text, nullable=True)
    channel_name = Column(String(255), nullable=True)
    duration = Column(String(50), nullable=True)
    views = Column(BigInteger, nullable=True)
    likes = Column(BigInteger, nullable=True)
    upload_date = Column(Date, nullable=True)
    category = Column(String(100), nullable=True)
    created_at = Column(DateTime, nullable=True, server_default=func.now())


class History(Base):
    __tablename__ = "history"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, nullable=True)
    video_id = Column(Integer, nullable=True)
    viewed_at = Column(DateTime, nullable=True, server_default=func.now())


class Analysis(Base):
    __tablename__ = "analysis"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    video_id = Column(Integer, nullable=True)
    executive_summary = Column(Text, nullable=True)
    detailed_notes = Column(Text, nullable=True)
    short_notes = Column(Text, nullable=True)
    timeline = Column(Text, nullable=True)
    keywords = Column(Text, nullable=True)
    important_quotes = Column(Text, nullable=True)
    sentiment = Column(String(50), nullable=True)
    emotion = Column(String(50), nullable=True)
    difficulty = Column(String(50), nullable=True)
    created_at = Column(DateTime, nullable=True, server_default=func.now())


class Note(Base):
    __tablename__ = "notes"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    video_id = Column(Integer, nullable=True)
    note_type = Column(String(100), nullable=True)
    title = Column(String(255), nullable=True)
    content = Column(Text, nullable=True)
    created_at = Column(DateTime, nullable=True, server_default=func.now())


class Quiz(Base):
    __tablename__ = "quizzes"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    video_id = Column(Integer, nullable=True)
    question = Column(Text, nullable=True)
    option_a = Column(String(255), nullable=True)
    option_b = Column(String(255), nullable=True)
    option_c = Column(String(255), nullable=True)
    option_d = Column(String(255), nullable=True)
    correct_answer = Column(String(1), nullable=True)
    explanation = Column(Text, nullable=True)
    created_at = Column(DateTime, nullable=True, server_default=func.now())


class InterviewQuestion(Base):
    __tablename__ = "interview_questions"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    video_id = Column(Integer, nullable=True)
    level = Column(
        Enum("Beginner", "Intermediate", "Advanced"),
        nullable=True
    )
    question = Column(Text, nullable=True)
    answer = Column(Text, nullable=True)
    created_at = Column(DateTime, nullable=True, server_default=func.now())
