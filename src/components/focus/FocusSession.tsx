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
import { getTabId } from "../../utils/tabSession";
import { GetUserBlueprintAsync } from "../../services/blueprintService";

interface FocusSessionProps {
  onSessionCompleted: () => Promise<void>;
  selectedBlueprintId: number | null;
  onRestoreBlueprint: (blueprintId: number | null) => void;
  onOpenBlueprintLibrary: () => void;
}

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

function FocusSession({
  onSessionCompleted,
  selectedBlueprintId,
  onRestoreBlueprint,
  onOpenBlueprintLibrary,
}: FocusSessionProps) {
  const { token } = useAuth();
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [remainingSeconds, setRemainingSeconds] = useState(
    Number(selectedDuration) * 60,
  );
  const [isRunning, setIsRunning] = useState(false);
  const [activeSession, setSession] = useState<FocusSessionData | null>(null);
  const [isEditingDuration, setIsEditingDuration] = useState(false);

  const [selectedBpName, setSelectedBpname] = useState("");

  //fetch user blueprint nad set its name
  useEffect(() => {
    if (!token || selectedBlueprintId == null) return;
    setSelectedBpname("");

    const fetchUserBp = async () => {
      try {
        const userBp = await GetUserBlueprintAsync(token, selectedBlueprintId);
        setSelectedBpname(userBp.name);
        console.log(
          "blueprint selected: ",
          userBp.name,
          " id: ",
          selectedBlueprintId,
        );
      } catch (error) {
        (console.error("couldnt fetch user bp"), error);
      }
    };
    fetchUserBp();
  }, [token, selectedBlueprintId]);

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
        await onSessionCompleted();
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
    const getExistingSession = async () => {
      if (!token) {
        return;
      }
      try {
        const existingSession = await getActiveFocusSessionAsync(
          token,
          getTabId(),
        );
        // console.log("Current tab ID:", getTabId());
        if (!existingSession) return;

        onRestoreBlueprint(existingSession.blueprintId);

        const startedAt = new Date(existingSession.startedAt).getTime();
        const elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
        const plannedSeconds = existingSession.plannedDurationMinutes * 60;
        const remaining = plannedSeconds - elapsedSeconds;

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

  //START SESSION
  const handleStartSession = async (plannedDuration: number) => {
    if (!token) return;

    try {
      const sessionData: CreateFocusSessionData = {
        plannedDurationMinutes: plannedDuration,
        blueprintId: selectedBlueprintId,
        tabId: getTabId(),
      };

      const session = await createFocusSessionAsync(sessionData, token);
      setSession(session);
      setRemainingSeconds(selectedDuration * 60);
      setIsRunning(true);
      //set blue
    } catch (error) {
      console.error("Couldnt create session", error);
    }
  };

  // ABANDON SESSION
  const handleAbandonSession = async () => {
    if (!token) return;

    try {
      const session = await abandonFocusSessionAsync(token);
      setSession(session);
      setIsRunning(false);
      setRemainingSeconds(selectedDuration * 60);
      setSelectedBpname("");
      onRestoreBlueprint(null);
      console.log(
        "%c Blueprint name:",
        "color: pink; font-weight: bold;",
        selectedBpName,
      );
      console.log(
        "%c blueprint id",
        "color: pink; font-weight: bold;",
        selectedBlueprintId,
      );
    } catch (error) {
      console.error("Couldnt end the session", error);
    }
  };

  //PROGRESS BAR
  const progressPercent = activeSession
    ? Math.min(
        100,
        Math.max(
          0,
          ((activeSession.plannedDurationMinutes * 60 - remainingSeconds) /
            (activeSession.plannedDurationMinutes * 60)) *
            100,
        ),
      )
    : 0;

  return (
    <section className="focus-section">
      <div className="focus-panel">
        {/* Timer / Duration selection */}
        {isRunning ? (
          <div className="focus-timer">{formatTime(remainingSeconds)}</div>
        ) : isEditingDuration ? (
          <input
            className="duration-input"
            type="number"
            min="1"
            max="180"
            autoFocus
            value={selectedDuration}
            onChange={(event) => {
              const duration = Number(event.target.value);
              if (duration >= 1 && duration <= 180) {
                setSelectedDuration(duration);
              }
            }}
            onBlur={() => setIsEditingDuration(false)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                setIsEditingDuration(false);
              }
            }}
          />
        ) : (
          <div
            className="focus-timer duration-display-btn"
            onClick={() => setIsEditingDuration(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                setIsEditingDuration(true);
              }
            }}
          >
            {formatTime(selectedDuration * 60)}
          </div>
        )}

        {/* Crafting progress */}
        {isRunning && (
          <div className="crafting-info">
            <span>
              {selectedBlueprintId != null
                ? `Working hard`
                : `Carfting: ${selectedBpName}`}
            </span>

            <div className="crafting-progress">
              <div
                className="crafting-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Blueprint selection */}
        {!isRunning && (
          <div className="focus-setup">
            <button
              type="button"
              className="add-bp-trigger"
              onClick={onOpenBlueprintLibrary}
            >
              {" "}
              {selectedBlueprintId
                ? `Selected to craft: ${selectedBpName}`
                : "+ Select a blueprint to craft"}
            </button>
          </div>
        )}

        {/* Session controls */}
        {isRunning ? (
          <button
            type="button"
            className="abandon-session-btn"
            onClick={handleAbandonSession}
          >
            Abandon Session
          </button>
        ) : (
          <button
            type="button"
            className="start-session-btn"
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
