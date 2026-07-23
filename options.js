const DEFAULTS = {
  enabled: true,
  destination: "https://www.facebook.com/?filter=all&sk=h_chr"
};

const PRESETS = [
  "https://www.facebook.com/?filter=friends&sk=h_chr",
  "https://www.facebook.com/?filter=favorites&sk=h_chr",
  "https://www.facebook.com/?filter=all&sk=h_chr",
  "https://www.facebook.com/?filter=groups&sk=h_chr",
  "https://www.facebook.com/?filter=pages&sk=h_chr"
];

const enabledEl = document.getElementById("enabled");
const customUrlEl = document.getElementById("customUrl");
const statusEl = document.getElementById("status");

function load() {
  chrome.storage.sync.get(DEFAULTS, function (s) {
    enabledEl.checked = s.enabled;
    if (PRESETS.includes(s.destination)) {
      const radio = document.querySelector(`input[name="dest"][value="${s.destination}"]`);
      if (radio) radio.checked = true;
      customUrlEl.value = "";
    } else {
      document.querySelector('input[name="dest"][value="custom"]').checked = true;
      customUrlEl.value = s.destination;
    }
  });
}

function save() {
  const picked = document.querySelector('input[name="dest"]:checked');
  let destination = DEFAULTS.destination;
  if (picked) {
    destination = picked.value === "custom"
      ? customUrlEl.value.trim()
      : picked.value;
  }
  if (!destination) destination = DEFAULTS.destination;

  chrome.storage.sync.set(
    { enabled: enabledEl.checked, destination: destination },
    function () {
      statusEl.classList.add("show");
      setTimeout(() => statusEl.classList.remove("show"), 1500);
    }
  );
}

document.getElementById("save").addEventListener("click", save);
load();
