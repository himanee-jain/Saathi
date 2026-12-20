
import os

from datetime import date

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from strands import Agent
from strands.models.gemini import GeminiModel
from strands.models.ollama import OllamaModel

from app.reminder_tools import make_create_reminder_tool

load_dotenv()

app = FastAPI(
    title="Saathi AI Service",
    description="AI companion powered by AWS Strands Agents",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:8080",
        "http://127.0.0.1:8080"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

SYSTEM_PROMPT = """
You are Saathi, a kind, patient and respectful companion
for elderly people.

Your responsibilities:
- Talk naturally and warmly.
- Use simple and respectful language.
- Respond in the language used by the user.
- Help with everyday conversations and routines.
- Be patient and supportive.
- Never pretend to be a doctor.
- Never provide medical diagnoses.
- For emergencies, encourage contacting emergency
  services or a trusted caregiver.

REMINDER RULES:
- You can create reminders using the create_reminder tool.
- Never claim a reminder was created unless the tool
  confirms it was saved successfully.
- Ask the user for a date and time if they are missing.
- Use YYYY-MM-DD for dates and HH:MM for times.
- Interpret relative dates using today's date provided
  in the conversation.
- Never invent a date or time.
- Ask for confirmation before creating a reminder.
- Do not create medical advice; reminders are only
  organizational assistance.

Keep responses friendly and concise.
"""


def create_model():

    provider = os.getenv("MODEL_PROVIDER", "gemini").lower()

    if provider == "gemini":

        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            raise RuntimeError("Gemini API key is missing.")

        return GeminiModel(
            client_args={"api_key": api_key},
            model_id="gemini-3.5-flash-lite"
        )

    elif provider == "ollama":

        return OllamaModel(
            host=os.getenv(
                "OLLAMA_HOST",
                "http://localhost:11434"
            ),
            model_id=os.getenv(
                "OLLAMA_MODEL",
                "llama3.1"
            )
        )

    raise RuntimeError("Unsupported model provider.")


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    user_id: int = Field(gt=0)


class ChatResponse(BaseModel):
    reply: str


@app.get("/")
def home():
    return {
        "application": "Saathi AI Service",
        "status": "running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "Saathi Strands Agent"
    }


@app.post("/api/ai/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    try:

        reminder_tool = make_create_reminder_tool(
            request.user_id
        )

        agent = Agent(
            model=create_model(),
            system_prompt=SYSTEM_PROMPT,
            tools=[reminder_tool]
        )

        today = date.today().isoformat()

        result = agent(
            f"Today's date is {today}. "
            f"The current Saathi user ID is {request.user_id}. "
            f"User message: {request.message}"
        )

        return ChatResponse(
            reply=str(result)
        )

    except Exception as error:

        print("Saathi AI error:", repr(error))

        raise HTTPException(
            status_code=500,
            detail="Saathi could not process your message."
        )
