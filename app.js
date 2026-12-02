
const createBtn = document.getElementById("createBtn");
const topicInput = document.getElementById("topic");
const message = document.getElementById("message");
const output = document.getElementById("scriptOutput");

let latestScript = null;

function buildScript(topic) {
  const t = topic.toLowerCase();

  let hook = "Pause for a moment. Your heart may need this reminder today.";
  let reminder = "Whatever you are facing, keep turning to Allah, do what is right, and never lose hope in His mercy.";
  let dua = "O Allah, guide me to what pleases You, forgive my shortcomings, and grant me goodness in this life and the next. Ameen.";

  if (/parent|mother|father|mum|mom|dad/.test(t)) {
    hook = "Never forget the people who cared for you before you could care for yourself.";
    reminder = "Show your parents kindness, speak to them gently, and remember them in your personal duas.";
    dua = "O Allah, forgive my parents, have mercy on them, and reward them for the care they gave me. Ameen.";
  } else if (/night|sleep|bed/.test(t)) {
    hook = "Before you close your eyes tonight, remember Allah.";
    reminder = "End your day with gratitude, seek forgiveness, and place tomorrow's worries in Allah's hands.";
    dua = "O Allah, forgive me, protect me through this night, and grant me a peaceful rest. Ameen.";
  } else if (/forgive|forgiveness|repent|tawbah|sin/.test(t)) {
    hook = "Never give up turning back to Allah.";
    reminder = "Make sincere repentance, leave the wrong action, and try your best not to return to it.";
    dua = "O Allah, forgive me, accept my sincere repentance, and help me become better. Ameen.";
  } else if (/protect|protection|safety|danger/.test(t)) {
    hook = "When you feel afraid, remember that you can ask Allah for help.";
    reminder = "Take sensible steps to stay safe and ask Allah for protection for yourself and those you love.";
    dua = "O Allah, protect me and those I love from harm, guide our steps, and keep us in goodness. Ameen.";
  } else if (/hardship|patience|difficult|struggle|stress|worry/.test(t)) {
    hook = "If today feels heavy, take a breath. This difficult moment is not your whole story.";
    reminder = "Be patient, seek support when you need it, keep doing what is right, and continue making dua.";
    dua = "O Allah, strengthen my heart, grant me patience, and make a way through my difficulties. Ameen.";
  } else if (/guidance|guide|decision|choice/.test(t)) {
    hook = "When you do not know which way to turn, ask Allah for guidance.";
    reminder = "Seek beneficial knowledge, think carefully, and ask Allah to guide you towards what is best.";
    dua = "O Allah, guide me to the right path and make what is good easy for me. Ameen.";
  } else if (/thank|gratitude|blessing/.test(t)) {
    hook = "Even on an ordinary day, there is something worth thanking Allah for.";
    reminder = "Notice the blessings you may overlook and remember to be grateful.";
    dua = "O Allah, help me remember Your blessings and make me truly grateful. Ameen.";
  }

  return {
    title: topic.charAt(0).toUpperCase() + topic.slice(1) + " | Islamic Reminder",
    hook,
    reminder,
    dua,
    ending: "Share this reminder with someone who may need it today."
  };
}

function scriptText() {
  if (!latestScript) return "";

  return [
    latestScript.title,
    "",
    "HOOK: " + latestScript.hook,
    "",
    "REMINDER: " + latestScript.reminder,
    "",
    "PERSONAL DUA: " + latestScript.dua,
    "",
    "ENDING: " + latestScript.ending,
    "",
    "NOTE: This is original suggested dua wording, not a Quran or Hadith quotation. Verify religious references before publishing."
  ].join("\n");
}

function renderScript(script) {
  output.replaceChildren();

  const title = document.createElement("h3");
  title.className = "result-title";
  title.textContent = script.title;
  output.appendChild(title);

  const sections = [
    ["HOOK", script.hook],
    ["REMINDER", script.reminder],
    ["PERSONAL DUA", script.dua],
    ["ENDING", script.ending]
  ];

  sections.forEach(([heading, content]) => {
    const card = document.createElement("article");
    card.className = "script-part";

    const h = document.createElement("h4");
    h.textContent = heading;

    const p = document.createElement("p");
    p.textContent = content;

    card.append(h, p);
    output.appendChild(card);
  });

  const note = document.createElement("p");
  note.className = "accuracy-note";
  note.textContent = "Religious accuracy: This is original suggested wording, not a Quran or Hadith quotation. Verify religious references with a trusted source before publishing.";
  output.appendChild(note);

  const actions = document.createElement("div");
  actions.className = "script-actions";

  const copy = document.createElement("button");
  copy.textContent = "Copy Script";
  copy.addEventListener("click", copyScript);

  const voice = document.createElement("button");
  voice.textContent = "Play Narration";
  voice.className = "secondary-btn";
  voice.addEventListener("click", playNarration);

  const stop = document.createElement("button");
  stop.textContent = "Stop Voice";
  stop.className = "secondary-btn";
  stop.addEventListener("click", stopNarration);

  const download = document.createElement("button");
  download.textContent = "Download Script";
  download.className = "secondary-btn";
  download.addEventListener("click", downloadScript);

  actions.append(copy, voice, stop, download);
  output.appendChild(actions);

  output.hidden = false;
}

async function copyScript() {
  const text = scriptText();

  try {
    await navigator.clipboard.writeText(text);
    message.textContent = "Your script has been copied!";
  } catch (error) {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();

    const success = document.execCommand("copy");
    area.remove();

    message.textContent = success
      ? "Your script has been copied!"
      : "Copy unavailable. Please use Download Script.";
  }
}

function playNarration() {
  if (!("speechSynthesis" in window)) {
    message.textContent = "Voice preview is not supported by this browser.";
    return;
  }

  stopNarration();

  const narration = [
    latestScript.hook,
    latestScript.reminder,
    latestScript.dua,
    latestScript.ending
  ].join(" ");

  const utterance = new SpeechSynthesisUtterance(narration);
  utterance.rate = 0.9;
  utterance.pitch = 1;

  speechSynthesis.speak(utterance);
  message.textContent = "Playing voice preview. This is browser narration, not an exported AI voice file.";
}

function stopNarration() {
  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
  }
}

function downloadScript() {
  const blob = new Blob([scriptText()], {
    type: "text/plain;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "yourdailyduash5p-script.txt";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
  message.textContent = "Your script download has started.";
}

createBtn.addEventListener("click", function () {
  const topic = topicInput.value.trim();

  if (!topic) {
    message.textContent = "Please enter a topic first.";
    topicInput.focus();
    return;
  }

  latestScript = buildScript(topic);
  renderScript(latestScript);

  message.textContent = "Your Islamic Short script is ready. Review before publishing.";
});

topicInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    createBtn.click();
  }
});
