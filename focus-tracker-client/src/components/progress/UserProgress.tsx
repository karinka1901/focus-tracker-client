import "./UserProgress.css";

interface UserProgressProps {
  focusMinutes: number;
}

function UserProgress({ focusMinutes }: UserProgressProps) {
  return (
    <div className="user-progress">
      <span>{focusMinutes}</span>
      <img src="/acorn_icon.png" alt="Focus Minutes" />
    </div>
  );
}

export default UserProgress;
