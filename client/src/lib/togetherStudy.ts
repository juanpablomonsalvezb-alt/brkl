export function togetherStudyHref(oaId: string, title: string) {
  return `/together?${new URLSearchParams({ oa: oaId, meta: title.slice(0, 120) })}`;
}

export function aulaStudyHref(oaId: string) {
  return `/vortice/aula/${encodeURIComponent(oaId)}`;
}

export function validStudyObjective(oaId: unknown): oaId is string {
  return typeof oaId === "string" && /^[a-z0-9-]{1,80}$/i.test(oaId);
}

type StudyReminder = { oaId: string; goal: string; next: "seguir" | "ayuda" };

function reminderKey(userId: string) {
  return `together:next:v1:${userId}`;
}

export function readStudyReminder(userId: string): StudyReminder | null {
  try {
    const reminder = JSON.parse(localStorage.getItem(reminderKey(userId)) ?? "null");
    return reminder && validStudyObjective(reminder.oaId) &&
      typeof reminder.goal === "string" && reminder.goal.trim() && reminder.goal.length <= 120 &&
      (reminder.next === "seguir" || reminder.next === "ayuda") ? reminder : null;
  } catch {
    return null;
  }
}

export function saveStudyReminder(userId: string, reminder: StudyReminder | null) {
  try {
    if (reminder) localStorage.setItem(reminderKey(userId), JSON.stringify(reminder));
    else localStorage.removeItem(reminderKey(userId));
    return true;
  } catch {
    return false;
  }
}
