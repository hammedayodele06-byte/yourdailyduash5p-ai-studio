
const createBtn = document.getElementById("createBtn");
const topicInput = document.getElementById("topic");
const message = document.getElementById("message");

createBtn.addEventListener("click", function () {
  const topic = topicInput.value.trim();

  if (topic === "") {
    message.textContent = "Please enter a video topic first.";
    return;
  }

  message.textContent =
    "Your topic is ready: " + topic +
    ". AI production features are coming soon!";
});

