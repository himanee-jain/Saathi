
import os
import httpx

from strands import tool


def make_create_reminder_tool(user_id: int):
    """
    Create a reminder tool bound to the current Saathi user.
    The AI cannot choose or change the user ID.
    """

    backend_url = os.getenv(
        "SAATHI_BACKEND_URL",
        "http://localhost:8080"
    )

    @tool
    def create_reminder(
        category: str,
        title: str,
        reminder_date: str,
        reminder_time: str,
        notes: str = ""
    ) -> str:
        """
        Create a scheduled reminder for the current Saathi user.

        Args:
            category: MEDICINE, MEAL, HYDRATION, or CUSTOM.
            title: Short name of the reminder.
            reminder_date: Date in YYYY-MM-DD format.
            reminder_time: Time in HH:MM 24-hour format.
            notes: Optional additional instructions.
        """

        payload = {
            "userId": user_id,
            "category": category,
            "title": title,
            "reminderDate": reminder_date,
            "reminderTime": reminder_time,
            "notes": notes,
            "enabled": True
        }

        try:
            response = httpx.post(
                f"{backend_url}/api/reminders/schedules",
                json=payload,
                timeout=15.0
            )

            response.raise_for_status()

            return (
                f"Reminder successfully saved for "
                f"{reminder_date} at {reminder_time}. "
                f"Title: {title}."
            )

        except httpx.HTTPStatusError as error:
            return (
                "Reminder could not be saved. "
                f"Backend returned HTTP "
                f"{error.response.status_code}."
            )

        except httpx.RequestError:
            return (
                "Could not connect to the Saathi backend. "
                "Please try again."
            )

    return create_reminder
