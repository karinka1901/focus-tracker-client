import { AArrowDown } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  abandonFocusSessionAsync,
  completeFocusSessionAsync,
  createFocusSessionAsync,
  getActiveFocusSessionAsync,
} from "../../services/sessionService";
import type {
  CreateFocusSessionData,
  FocusSessionData,
} from "../../types/FocusSessionType";
import "./FocusSession.css";
import { useEffect, useState } from "react";

// type FocusSessionProps = {
//   focusSession: FocusSessionData;
// };

const formatTime = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remaining = seconds % 60;
  const formattedHours = hours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");
  const formattedSeconds = remaining.toString().padStart(2, "0");

  if (hours > 0)
    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  else return `${formattedMinutes}:${formattedSeconds}`;
};

function FocusSession() {
  const { token } = useAuth();
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [remainingSeconds, setRemainingSeconds] = useState(
    Number(selectedDuration) * 60,
  );
  const [isRunning, setIsRunning] = useState(false);
  const [activeSession, setSession] = useState<FocusSessionData | null>(null);

  //set up a timer
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setRemainingSeconds((previousSeconds) => {
        if (previousSeconds > 1) {
          return previousSeconds - 1;
        }

        return 0;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  //complete session when timer runs out
  useEffect(() => {
    if (!isRunning || remainingSeconds > 0) return;

    setIsRunning(false);
    const completeSession = async () => {
      if (!token) return;

      try {
        const completedSession = await completeFocusSessionAsync(token);
        setSession(completedSession);
      } catch (error) {
        console.error("Couldn't complete session", error);
      }
    };
    completeSession();
  }, [isRunning, remainingSeconds, token]);

  //time selection
  useEffect(() => {
    if (isRunning) return;
    setRemainingSeconds(selectedDuration * 60);
  }, [selectedDuration, isRunning]);

  //refreshing the page and resoring the active session
  useEffect(() => {
    console.log("Effect ran. Token:", token);

    const getExistingSession = async () => {
      if (!token) {
        console.log("No token yet");
        return;
      }

      try {
        const existingSession = await getActiveFocusSessionAsync(token);
        console.log("Existing session:", existingSession);

        if (!existingSession) return;
        console.log("Raw:", existingSession.startedAt);
        console.log(
          "Parsed:",
          new Date(existingSession.startedAt).toISOString(),
        );
        console.log("Now:", new Date().toISOString());

        const startedAt = new Date(existingSession.startedAt).getTime();
        const elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
        const plannedSeconds = existingSession.plannedDurationMinutes * 60;
        const remaining = plannedSeconds - elapsedSeconds;

        console.log("Remaining seconds:", remaining);

        setSession(existingSession);

        if (remaining > 0) {
          setRemainingSeconds(remaining);
          setSelectedDuration(existingSession.plannedDurationMinutes);
          setIsRunning(true);
        }
      } catch (error) {
        console.error("Couldn't get an active session", error);
      }
    };

    getExistingSession();
  }, [token]);

  const handleStartSession = async (plannedDuration: number) => {
    if (!token) return;

    try {
      const sessionData: CreateFocusSessionData = {
        plannedDurationMinutes: plannedDuration,
        blueprintId: null,
      };

      const session = await createFocusSessionAsync(sessionData, token);
      setSession(session);
      setRemainingSeconds(selectedDuration * 60);
      setIsRunning(true);
    } catch (error) {
      console.error("Couldnt create session", error);
    }
  };

  const handleAbandonSession = async () => {
    if (!token) return;

    try {
      const session = await abandonFocusSessionAsync(token);
      setSession(session);
      setIsRunning(false);
      setRemainingSeconds(selectedDuration * 60);
    } catch (error) {
      console.error("Couldnt end the session", error);
    }
  };

  return (
    <section className="focus-section">
      <h2>Focus Session</h2>

      <div className="focus-panel">
        {!isRunning ? (
          <>
            <label htmlFor="focus-duration">Set your focus time:</label>
            <input
              className="duration-input"
              disabled={isRunning}
              type="number"
              min="1"
              max="180"
              value={selectedDuration}
              onChange={(event) => {
                const duration = Number(event.target.value);
                if (duration > 180 || duration < 1) return;
                setSelectedDuration(duration);
              }}
            ></input>
            <button type="button" className="add-bp-trigger">
              + Select a blueprint to craft
            </button>
          </>
        ) : (
          <h3>{formatTime(remainingSeconds)}</h3>
        )}

        {isRunning ? (
          <button
            type="button"
            className="abandon-session-btn"
            onClick={() => handleAbandonSession()}
          >
            Abandon Session
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleStartSession(selectedDuration)}
          >
            Start Session
          </button>
        )}
      </div>
    </section>
  );
}

export default FocusSession;
