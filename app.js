
const createBtn = document.getElementById("createBtn");
const topicInput = document.getElementById("topic");
const message = document.getElementById("message");

function createScript(topic) {
  let hook = "Sometimes, your heart needs a reminder to turn back to Allah.";

  let reminder = "Whatever you are facing, never lose hope in Allah's mercy. Keep making dua and trust His wisdom.";

  let dua = "O Allah, guide my heart, forgive my shortcomings and grant me goodness in this life and the next. Ameen.";

  const t = topic.toLowerCase();

  if (t.includes("parent") || t.includes("mother") || t.includes("father")) {
    hook = "Never forget to remember your parents in your duas.";
    reminder = "Take a moment today to appreciate your parents and ask Allah to bless them.";
    dua = "O Allah, have mercy on my parents as they cared for me when I was young. Ameen.";
  } else if (t.includes("night") || t.includes("sleep")) {
    hook = "Before you sleep tonight, remember Allah.";
    reminder = "Let go of today's worries and ask Allah for forgiveness and protection.";
    dua = "O Allah, protect me through this night and let me wake up in goodness. Ameen.";
  } else if (t.includes("forgive") || t.includes("repent")) {
    hook = "Never lose hope in Allah's mercy.";
    reminder = "Turn back to Allah sincerely. Repentance is always important.";
    dua = "O Allah, forgive my sins, accept my repentance and guide me. Ameen.";
  } else if (t.includes("protect") || t.includes("protection")) {
    hook = "When life feels uncertain, seek protection from Allah.";
    reminder = "Ask Allah to protect you and those you love from harm.";
    dua = "O Allah, protect me and my family from harm and guide us. Ameen.";
  } else if (t.includes("hardship") || t.includes("patience")) {
    hook = "If life feels difficult, do not give up.";
    reminder = "Be patient, keep doing good and trust Allah through difficult times.";
    dua = "O Allah, grant me patience, strengthen my heart and ease my difficulties. Ameen.";
  }

  return {
    title: topic + " | Islamic Reminder",
    hook,
    reminder,
    dua,
    ending: "Share this reminder with someone who needs it today."
  };
}

createBtn.addEventListener("click", function () {
  const topic = topicInput.value.trim();

  if (!topic) {
    message.textContent = "Please enter a topic first.";
    return;
  }

  const script = createScript(topic);

  message.textContent =
    "TITLE: " + script.title + "\n\n" +
    "HOOK: " + script.hook + "\n\n" +
    "REMINDER: " + script.reminder + "\n\n" +
    "DUA: " + script.dua + "\n\n" +
    "ENDING: " + script.ending +
    "\n\nNote: This is a generated personal dua, not a Quran or Hadith quotation. Verify religious references before publishing.";
});
