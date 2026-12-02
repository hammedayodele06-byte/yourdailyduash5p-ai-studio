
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
    dua = "O Allah, forgive my parents, have mercy on them, and reward them for their care. Ameen.";
  } else if (/night|sleep|bed/.test(t)) {
    hook = "Before you close your eyes tonight, remember Allah.";
    reminder = "End your day with gratitude, seek forgiveness, and place tomorrow's worries in Allah's hands.";
    dua = "O Allah, forgive me, protect me through this night, and grant me peaceful rest. Ameen.";
  } else if (/forgive|repent|tawbah|sin/.test(t)) {
    hook = "Never give up turning back to Allah.";
    reminder = "Make sincere repentance, leave the wrong action, and try your best not to return to it.";
    dua = "O Allah, forgive me, accept my sincere repentance, and help me become better. Ameen.";
  } else if (/protect|protection|safety/.test(t)) {
    hook = "When you feel afraid, remember that you can ask Allah for help.";
    reminder = "Take sensible steps to stay safe and ask Allah for protection.";
    dua = "O Allah, protect me and those I love from harm. Ameen.";
  } else if (/hardship|patience|difficult|struggle|stress/.test(t)) {
    hook = "If today feels heavy, take a breath.";
    reminder = "Be patient, seek support when you need it, and continue making dua.";
    dua = "O Allah, strengthen my heart, grant me patience, and make a way through my difficulties. Ameen.";
  } else if (/guidance|guide|decision/.test(t)) {
    hook = "When you do not know which way to turn, ask Allah for guidance.";
    reminder = "Seek beneficial knowledge, think carefully, and ask Allah to guide you.";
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
    "NOTE: Original suggested dua wording, not a Quran or Hadith quotation."
  ].join("\n");
}

function renderScript(script) {
  output.replaceChildren();

  const title = document.createElement("h3");
  title.className = "result-title";
  title.textContent = script.title;
  output.appendChild(title);

  [
    ["HOOK", script.hook],
    ["REMINDER", script.reminder],
    ["PERSONAL DUA", script.dua],
    ["ENDING", script.ending]
  ].forEach(([heading, content]) => {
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
  note.textContent = "This is original suggested wording, not a Quran or Hadith quotation. Verify religious references before publishing.";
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

  message.textContent = "Playing browser voice preview.";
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
  if (event.key === "Enter") createBtn.click();
});

// Quran verse lookup using AlQuran Cloud API
const quranBtn = document.getElementById("quranBtn");
const quranResult = document.getElementById("quranResult");

quranBtn.addEventListener("click", async function () {
  const surah = Number(document.getElementById("surahNumber").value);
  const verse = Number(document.getElementById("verseNumber").value);

  if (!Number.isInteger(surah) || surah < 1 || surah > 114 ||
      !Number.isInteger(verse) || verse < 1) {
    quranResult.textContent = "Enter a valid surah number (1–114) and verse number.";
    return;
  }

  quranResult.textContent = "Searching Quran reference...";

  try {
    const response = await fetch(
      `https://api.alquran.cloud/v1/ayah/${surah}:${verse}/editions/quran-uthmani,en.asad`
    );

    if (!response.ok) throw new Error("Network error");

    const result = await response.json();

    if (result.code !== 200 || !result.data || result.data.length < 2) {
      throw new Error("Verse not found");
    }

    const arabic = result.data[0];
    const translation = result.data[1];

    quranResult.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = `Surah ${arabic.surah.number}: ${arabic.surah.englishName} — Verse ${arabic.numberInSurah}`;

    const arabicText = document.createElement("p");
    arabicText.lang = "ar";
    arabicText.dir = "rtl";
    arabicText.style.fontSize = "24px";
    arabicText.textContent = arabic.text;

    const english = document.createElement("p");
    english.textContent = translation.text;

    const source = document.createElement("p");
    source.textContent = "Source: AlQuran Cloud API — English translation by Muhammad Asad. Check the translation edition before quoting.";

    quranResult.append(heading, arabicText, english, source);
  } catch (error) {
    quranResult.textContent = "Could not retrieve this verse. Check your connection and reference, then try again.";
  }
});

// Hadith reference lookup using Sunnah.com API
// This demo uses the public website's reference page rather than claiming an API lookup.
const hadithBtn = document.getElementById("hadithBtn");
const hadithResult = document.getElementById("hadithResult");

hadithBtn.addEventListener("click", function () {
  const collection = document.getElementById("hadithCollection").value;
  const number = Number(document.getElementById("hadithNumber").value);

  if (!Number.isInteger(number) || number < 1) {
    hadithResult.textContent = "Enter a valid Hadith number.";
    return;
  }

  const collectionNames = {
    "eng-bukhari": "Sahih al-Bukhari",
    "eng-muslim": "Sahih Muslim",
    "eng-abudawud": "Sunan Abi Dawud",
    "eng-tirmidhi": "Jami at-Tirmidhi",
    "eng-nasai": "Sunan an-Nasa'i",
    "eng-ibnmajah": "Sunan Ibn Majah"
  };

  hadithResult.replaceChildren();

  const info = document.createElement("p");
  info.textContent = `Selected collection: ${collectionNames[collection]}. Requested reference: ${number}.`;

  const link = document.createElement("a");
  link.href = `https://sunnah.com/${collection}:${number}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open this reference on Sunnah.com";

  const warning = document.createElement("p");
  warning.className = "accuracy-note";
  warning.textContent = "This opens an external reference page. Check that the exact narration appears and review its grading and edition. This tool does not independently authenticate the Hadith.";

  hadithResult.append(info, link, warning);
});
