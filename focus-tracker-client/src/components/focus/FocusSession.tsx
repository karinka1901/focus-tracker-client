import { useAuth } from "../../context/AuthContext";
import { createFocusSessionAsync } from "../../services/sessionService";
import type {
  CreateFocusSessionData,
  FocusSessionData,
} from "../../types/FocusSessionType";
import "./FocusSession.css";
import { useState } from "react";

// type FocusSessionProps = {
//   focusSession: FocusSessionData;
// };

function FocusSession() {
  const { token } = useAuth();
  const [selectedDuration, setSelectedDuration] = useState(25);
  const [remainingSeconds, setRemainingSeconds] = useState(
    Number(selectedDuration) * 60,
  );
  const [isRunning, setIsRunning] = useState(false);
  const [activeSession, setSession] = useState<FocusSessionData | null>(null);

  const handleStartSession = async (plannedDuration: number) => {
    if (!token) return;

    try {
      const sessionData: CreateFocusSessionData = {
        plannedDurationMinutes: plannedDuration,
        blueprintId: null,
      };

      const session = await createFocusSessionAsync(sessionData, token);
      setSession(session);
      setIsRunning(true);
    } catch (error) {
      console.error("Couldnt create session", error);
    } finally {
    }
  };

  return (
    <section className="focus-section">
      <h2>Focus Session</h2>

      <div className="focus-panel">
        <h3>{selectedDuration}</h3>

        <button type="button" className="add-bp-trigger">
          + Select a blueprint to craft
        </button>

        <button
          type="button"
          onClick={() => handleStartSession(selectedDuration)}
        >
          Start Session
        </button>
      </div>
    </section>
  );
}

export default FocusSession;
