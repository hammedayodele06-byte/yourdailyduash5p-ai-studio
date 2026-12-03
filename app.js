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

// QURAN LOOKUP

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
    heading.textContent =
      `Surah ${arabic.surah.number}: ${arabic.surah.englishName} — Verse ${arabic.numberInSurah}`;

    const arabicText = document.createElement("p");
    arabicText.lang = "ar";
    arabicText.dir = "rtl";
    arabicText.style.fontSize = "24px";
    arabicText.textContent = arabic.text;

    const english = document.createElement("p");
    english.textContent = translation.text;

    const source = document.createElement("p");
    source.textContent =
      "Source: AlQuran Cloud API — English translation by Muhammad Asad. Check the translation edition before quoting.";

    quranResult.append(heading, arabicText, english, source);
  } catch (error) {
    quranResult.textContent =
      "Could not retrieve this verse. Check your connection and reference, then try again.";
  }
});

// HADITH LOOKUP

const hadithBtn = document.getElementById("hadithBtn");
const hadithResult = document.getElementById("hadithResult");
const hadithStatus = document.getElementById("hadithStatus");

const hadithCollections = {
  "eng-bukhari": {
    name: "Sahih al-Bukhari",
    arabic: "ara-bukhari",
    sunnah: "bukhari"
  },
  "eng-muslim": {
    name: "Sahih Muslim",
    arabic: "ara-muslim",
    sunnah: "muslim"
  },
  "eng-abudawud": {
    name: "Sunan Abi Dawud",
    arabic: "ara-abudawud",
    sunnah: "abudawud"
  },
  "eng-tirmidhi": {
    name: "Jami at-Tirmidhi",
    arabic: "ara-tirmidhi",
    sunnah: "tirmidhi"
  },
  "eng-nasai": {
    name: "Sunan an-Nasa'i",
    arabic: "ara-nasai",
    sunnah: "nasai"
  },
  "eng-ibnmajah": {
    name: "Sunan Ibn Majah",
    arabic: "ara-ibnmajah",
    sunnah: "ibnmajah"
  }
};

async function fetchHadithRecord(edition, number) {
  const base =
    "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/";

  const urls = [
    `${base}${edition}/${number}.json`,
    `${base}${edition}/${number}.min.json`
  ];

  let lastError;

  for (const url of urls) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Hadith record not found.");
      }

      const data = await response.json();

      if (!data.hadiths || !data.hadiths.length) {
        throw new Error("No Hadith record was returned.");
      }

      return data;
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Unable to retrieve Hadith.");
}

function addHadithText(container, headingText, content, className) {
  if (!content) return;

  const card = document.createElement("article");
  card.className = "hadith-card";

  const heading = document.createElement("h4");
  heading.textContent = headingText;

  const paragraph = document.createElement("p");
  paragraph.className = className;
  paragraph.textContent = content;

  card.append(heading, paragraph);
  container.appendChild(card);
}

hadithBtn.addEventListener("click", async function () {
  const collectionKey =
    document.getElementById("hadithCollection").value;

  const number =
    Number(document.getElementById("hadithNumber").value);

  const collection = hadithCollections[collectionKey];

  hadithResult.replaceChildren();
  hadithStatus.textContent = "";

  if (!collection || !Number.isInteger(number) || number < 1) {
    hadithStatus.textContent = "Enter a valid Hadith number.";
    return;
  }

  hadithBtn.disabled = true;
  hadithBtn.textContent = "Retrieving Hadith...";
  hadithStatus.textContent = "Connecting to the Hadith database...";

  try {
    const englishData = await fetchHadithRecord(collectionKey, number);
    const englishHadith = englishData.hadiths[0];

    let arabicHadith = null;

    try {
      const arabicData =
        await fetchHadithRecord(collection.arabic, number);

      arabicHadith = arabicData.hadiths[0];
    } catch (arabicError) {
      // English result can still be displayed if Arabic is unavailable.
    }

    hadithResult.replaceChildren();

    const title = document.createElement("h3");
    title.className = "result-title";
    title.textContent =
      `${collection.name} — Hadith ${englishHadith.hadithnumber}`;

    hadithResult.appendChild(title);

    if (arabicHadith && arabicHadith.text) {
      addHadithText(
        hadithResult,
        "النص العربي — Arabic",
        arabicHadith.text,
        "hadith-arabic"
      );
    }

    addHadithText(
      hadithResult,
      "English Translation",
      englishHadith.text,
      "hadith-english"
    );

    const meta = document.createElement("p");
    meta.className = "hadith-meta";
    meta.textContent =
      `Collection: ${collection.name} | Hadith number: ${englishHadith.hadithnumber}`;

    hadithResult.appendChild(meta);

    const grades = englishHadith.grades || [];

    const gradeCard = document.createElement("article");
    gradeCard.className = "hadith-card";

    const gradeTitle = document.createElement("h4");
    gradeTitle.textContent = "Grading information";

    const gradeText = document.createElement("p");

    if (grades.length) {
      gradeText.textContent = grades.map(item => {
        const grade = item.grade || "Grade not specified";
        const scholar = item.name || item.graded_by || "Scholar not specified";
        return `${grade} — ${scholar}`;
      }).join("; ");
    } else {
      gradeText.textContent =
        "No grade supplied for this record by the dataset.";
    }

    gradeCard.append(gradeTitle, gradeText);
    hadithResult.appendChild(gradeCard);

    const source = document.createElement("p");
    source.className = "hadith-meta";
    source.textContent =
      "Data source: fawazahmed0 Hadith API. This is a retrieved record, not an independent authenticity verdict.";

    hadithResult.appendChild(source);

    const link = document.createElement("a");
    link.className = "hadith-link";
    link.href =
      `https://sunnah.com/${collection.sunnah}:${number}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Check this reference on Sunnah.com ↗";

    hadithResult.appendChild(link);

    hadithStatus.textContent = "Hadith record retrieved successfully.";
  } catch (error) {
    hadithStatus.textContent =
      "Could not retrieve this Hadith. Check your internet connection and number, then try again.";
  } finally {
    hadithBtn.disabled = false;
    hadithBtn.textContent = "Retrieve Hadith";
  }
});
// YOURDAILYDUASH5P VOICE STUDIO

const voiceText = document.getElementById("voiceText");
const voiceSelect = document.getElementById("voiceSelect");
const voiceRate = document.getElementById("voiceRate");
const voicePitch = document.getElementById("voicePitch");
const voiceStatus = document.getElementById("voiceStatus");

let availableVoices = [];

function loadStudioVoices() {
  if (!("speechSynthesis" in window)) {
    voiceSelect.innerHTML = '<option value="">Voice unavailable</option>';
    voiceStatus.textContent = "Your browser does not support voice narration.";
    return;
  }

  availableVoices = speechSynthesis.getVoices();

  voiceSelect.replaceChildren();

  if (!availableVoices.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Waiting for phone voices...";
    voiceSelect.appendChild(option);
    return;
  }

  const englishVoices = availableVoices.filter(voice =>
    voice.lang.toLowerCase().startsWith("en")
  );

  const voicesToShow = englishVoices.length
    ? englishVoices
    : availableVoices;

  voicesToShow.forEach(voice => {
    const option = document.createElement("option");
    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });

  voiceStatus.textContent =
    "Voices loaded. Choose one and test your narration.";
}

if ("speechSynthesis" in window) {
  loadStudioVoices();
  speechSynthesis.onvoiceschanged = loadStudioVoices;
}

document.getElementById("voiceRate").addEventListener("input", function () {
  document.getElementById("rateValue").textContent = this.value;
});

document.getElementById("voicePitch").addEventListener("input", function () {
  document.getElementById("pitchValue").textContent = this.value;
});

// Automatically place a newly created script in the Voice Studio.
createBtn.addEventListener("click", function () {
  if (!latestScript) return;

  voiceText.value = [
    latestScript.hook,
    latestScript.reminder,
    latestScript.dua,
    latestScript.ending
  ].join("\n\n");
});

function startStudioNarration() {
  if (!("speechSynthesis" in window)) {
    voiceStatus.textContent = "Voice narration is not supported.";
    return;
  }

  const text = voiceText.value.trim();

  if (!text) {
    voiceStatus.textContent = "Enter narration text first.";
    voiceText.focus();
    return;
  }

  speechSynthesis.cancel();

  const narration = new SpeechSynthesisUtterance(text);

  const selectedVoice = availableVoices.find(
    voice => voice.name === voiceSelect.value
  );

  if (selectedVoice) {
    narration.voice = selectedVoice;
  }

  narration.rate = Number(voiceRate.value);
  narration.pitch = Number(voicePitch.value);

  narration.onstart = function () {
    voiceStatus.textContent = "Narration is playing.";
  };

  narration.onend = function () {
    voiceStatus.textContent = "Narration finished.";
  };

  narration.onerror = function (event) {
    if (event.error !== "canceled" && event.error !== "interrupted") {
      voiceStatus.textContent = "Could not play this voice. Try another voice.";
    }
  };

  speechSynthesis.speak(narration);
}

document.getElementById("voicePlay").addEventListener(
  "click",
  startStudioNarration
);

document.getElementById("voicePause").addEventListener("click", function () {
  if (speechSynthesis.speaking && !speechSynthesis.paused) {
    speechSynthesis.pause();
    voiceStatus.textContent = "Narration paused.";
  }
});

document.getElementById("voiceResume").addEventListener("click", function () {
  if (speechSynthesis.paused) {
    speechSynthesis.resume();
    voiceStatus.textContent = "Narration resumed.";
  }
});

document.getElementById("voiceStop").addEventListener("click", function () {
  speechSynthesis.cancel();
  voiceStatus.textContent = "Narration stopped.";
});

// YOURDAILYDUASH5P VIDEO CREATOR

const videoCanvas = document.getElementById("videoCanvas");
const videoStatus = document.getElementById("videoStatus");
const videoCreateBtn = document.getElementById("videoCreateBtn");
const videoDownload = document.getElementById("videoDownload");

let renderedVideoUrl = null;

function drawVideoFrame(ctx, heading, body, sceneIndex) {
  const width = 1080;
  const height = 1920;

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#071b18");
  gradient.addColorStop(1, "#15352e");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(229,199,107,0.15)";
  ctx.beginPath();
  ctx.arc(850, 300, 180 + sceneIndex * 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = "center";

  ctx.fillStyle = "#e5c76b";
  ctx.font = "bold 55px Arial";
  ctx.fillText("YOUR DAILY DUAS", 540, 180);

  ctx.fillStyle = "#65d6a4";
  ctx.font = "bold 65px Arial";
  ctx.fillText(heading, 540, 600);

  ctx.fillStyle = "white";
  ctx.font = "48px Arial";

  const words = body.split(/\s+/);
  const lines = [];
  let line = "";

  for (const word of words) {
    const test = line ? line + " " + word : word;

    if (ctx.measureText(test).width > 850 && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }

  if (line) lines.push(line);

  const visibleLines = lines.slice(0, 8);
  const startY = 850 - visibleLines.length * 35;

  visibleLines.forEach((text, index) => {
    ctx.fillText(text, 540, startY + index * 75);
  });

  ctx.fillStyle = "#e5c76b";
  ctx.font = "38px Arial";
  ctx.fillText("May Allah grant us goodness. Ameen.", 540, 1650);

  ctx.fillStyle = "white";
  ctx.font = "32px Arial";
  ctx.fillText("YourDailyDuash5p", 540, 1800);
}

videoCreateBtn.addEventListener("click", function () {
  if (!latestScript) {
    videoStatus.textContent = "Create a script first.";
    return;
  }

  if (!window.MediaRecorder || !videoCanvas.captureStream) {
    videoStatus.textContent = "Video export is not supported in this browser. Try Chrome.";
    return;
  }

  videoCreateBtn.disabled = true;
  videoDownload.hidden = true;
  videoStatus.textContent = "Creating your video. Keep this page open.";

  const ctx = videoCanvas.getContext("2d");
  videoCanvas.width = 1080;
  videoCanvas.height = 1920;

  const scenes = [
    ["A REMINDER", latestScript.hook],
    ["REMEMBER", latestScript.reminder],
    ["MAKE THIS DUA", latestScript.dua],
    ["SHARE THE GOODNESS", latestScript.ending]
  ];

  const stream = videoCanvas.captureStream(30);

  const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
    ? "video/webm;codecs=vp9"
    : "video/webm";

  const recorder = new MediaRecorder(stream, { mimeType });
  const chunks = [];

  recorder.ondataavailable = event => {
    if (event.data.size) chunks.push(event.data);
  };

  recorder.onstop = function () {
    stream.getTracks().forEach(track => track.stop());

    if (renderedVideoUrl) {
      URL.revokeObjectURL(renderedVideoUrl);
    }

    const blob = new Blob(chunks, { type: "video/webm" });
    renderedVideoUrl = URL.createObjectURL(blob);

    videoDownload.href = renderedVideoUrl;
    videoDownload.download = "yourdailyduash5p-short.webm";
    videoDownload.hidden = false;

    videoStatus.textContent = "Your video is ready. Download it below.";
    videoCreateBtn.disabled = false;
  };

  recorder.start();

  let scene = 0;

  drawVideoFrame(ctx, scenes[0][0], scenes[0][1], 0);

  const timer = setInterval(function () {
    scene++;

    if (scene >= scenes.length) {
      clearInterval(timer);
      recorder.stop();
      return;
    }

    drawVideoFrame(ctx, scenes[scene][0], scenes[scene][1], scene);

    videoStatus.textContent =
      "Rendering scene " + (scene + 1) + " of 4...";
  }, 4500);
});
