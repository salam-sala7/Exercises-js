const world = document.querySelector("#world");
const body = document.body;

const toolButtons = document.querySelectorAll(".tool-button");
const inventoryItems = document.querySelectorAll(".inventory-item");

const timeButtons = document.querySelectorAll("[data-time]");
const weatherButtons = document.querySelectorAll("[data-weather]");

const selectedDisplay = document.querySelector("#selected-display");

const messageIcon = document.querySelector("#message-icon");
const messageText = document.querySelector("#message-text");

const scoreElement = document.querySelector("#score");
const levelElement = document.querySelector("#level");

const progressFill = document.querySelector("#progress-fill");
const progressText = document.querySelector("#progress-text");

const achievementText = document.querySelector("#achievement-text");

const weatherEffects = document.querySelector("#weather-effects");
const lightningElement = document.querySelector("#lightning");

const weatherName = document.querySelector("#weather-name");
const weatherIcon = document.querySelector("#weather-icon");

const soundButton = document.querySelector("#sound-button");
const newWorldButton = document.querySelector("#new-world-button");

const coordinates = document.querySelector("#coordinates");
const toastContainer = document.querySelector("#toast-container");

let selectedTool = null;
let selectedBlock = null;

let soundEnabled = true;
let currentTime = "day";
let currentWeather = "summer";

let score = 0;
let level = 1;
let collectedBlocks = 0;

let lightningTimer = null;
let ambientRainTimer = null;

const inventory = {
  stone: 0,
  wood: 0,
  dirt: 0,
};

const correctTools = {
  stone: "pickaxe",
  coal: "pickaxe",
  wood: "axe",
  dirt: "shovel",
  grass: "shovel",
};

const blockNames = {
  stone: "Stone",
  wood: "Wood",
  dirt: "Dirt",
  grass: "Dirt",
  coal: "Stone",
  sky: "Sky",
  leaf: "Leaves",
};

const toolNames = {
  pickaxe: "Pickaxe",
  axe: "Axe",
  shovel: "Shovel",
};

const toolIcons = {
  pickaxe: "⛏️",
  axe: "🪓",
  shovel: "🧹",
};

const blockIcons = {
  stone: "🪨",
  wood: "🪵",
  dirt: "🟫",
};

/* =========================
   WORLD MAPS
========================= */

const worldMaps = [
  [
    ["sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky"],
    ["sky", "sky", "sky", "sky", "sky", "sky", "leaf", "leaf", "leaf", "sky", "sky", "sky"],
    ["sky", "sky", "sky", "sky", "sky", "leaf", "leaf", "leaf", "leaf", "leaf", "sky", "sky"],
    ["sky", "sky", "stone", "sky", "sky", "leaf", "leaf", "wood", "leaf", "leaf", "sky", "sky"],
    ["sky", "stone", "stone", "stone", "sky", "sky", "leaf", "wood", "leaf", "sky", "sky", "sky"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "wood", "grass", "grass", "grass", "grass"],
    ["dirt", "dirt", "dirt", "stone", "dirt", "dirt", "dirt", "dirt", "dirt", "stone", "dirt", "dirt"],
    ["dirt", "stone", "stone", "stone", "dirt", "coal", "stone", "dirt", "stone", "stone", "stone", "dirt"],
    ["stone", "stone", "coal", "stone", "stone", "stone", "stone", "stone", "coal", "stone", "stone", "stone"],
  ],

  [
    ["sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky"],
    ["sky", "sky", "leaf", "leaf", "leaf", "sky", "sky", "sky", "sky", "sky", "sky", "sky"],
    ["sky", "leaf", "leaf", "leaf", "leaf", "leaf", "sky", "sky", "stone", "sky", "sky", "sky"],
    ["sky", "leaf", "leaf", "wood", "leaf", "leaf", "sky", "stone", "stone", "stone", "sky", "sky"],
    ["sky", "sky", "leaf", "wood", "leaf", "sky", "stone", "stone", "stone", "stone", "stone", "sky"],
    ["grass", "grass", "grass", "wood", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["dirt", "dirt", "dirt", "dirt", "dirt", "stone", "dirt", "dirt", "dirt", "dirt", "dirt", "dirt"],
    ["stone", "dirt", "coal", "stone", "stone", "stone", "stone", "coal", "dirt", "stone", "stone", "dirt"],
    ["stone", "stone", "stone", "stone", "coal", "stone", "stone", "stone", "stone", "stone", "coal", "stone"],
  ],

  [
    ["sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky", "sky"],
    ["sky", "sky", "sky", "sky", "sky", "leaf", "leaf", "leaf", "sky", "sky", "sky", "sky"],
    ["sky", "stone", "sky", "sky", "leaf", "leaf", "leaf", "leaf", "leaf", "sky", "sky", "sky"],
    ["stone", "stone", "stone", "sky", "leaf", "leaf", "wood", "leaf", "leaf", "sky", "sky", "sky"],
    ["stone", "stone", "stone", "stone", "sky", "leaf", "wood", "leaf", "sky", "sky", "stone", "sky"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "wood", "grass", "grass", "grass", "grass", "grass"],
    ["dirt", "stone", "dirt", "dirt", "dirt", "dirt", "dirt", "dirt", "stone", "dirt", "dirt", "dirt"],
    ["stone", "coal", "stone", "dirt", "stone", "stone", "dirt", "stone", "stone", "coal", "stone", "dirt"],
    ["stone", "stone", "stone", "stone", "stone", "coal", "stone", "stone", "stone", "stone", "stone", "stone"],
  ],
];

let currentWorldMap = cloneMap(worldMaps[0]);

/* =========================
   AUDIO SYSTEM
========================= */

let audioContext = null;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (
      window.AudioContext ||
      window.webkitAudioContext
    )();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  return audioContext;
}

function playTone({
  frequency = 440,
  endFrequency = frequency,
  duration = 0.15,
  type = "square",
  volume = 0.08,
}) {
  if (!soundEnabled) {
    return;
  }

  const context = getAudioContext();

  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = type;

  oscillator.frequency.setValueAtTime(
    frequency,
    context.currentTime
  );

  oscillator.frequency.exponentialRampToValueAtTime(
    Math.max(endFrequency, 1),
    context.currentTime + duration
  );

  gain.gain.setValueAtTime(volume, context.currentTime);

  gain.gain.exponentialRampToValueAtTime(
    0.001,
    context.currentTime + duration
  );

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start();
  oscillator.stop(context.currentTime + duration);
}

function playNoise(duration = 0.2, volume = 0.08) {
  if (!soundEnabled) {
    return;
  }

  const context = getAudioContext();

  const bufferSize = context.sampleRate * duration;
  const buffer = context.createBuffer(
    1,
    bufferSize,
    context.sampleRate
  );

  const output = buffer.getChannelData(0);

  for (let index = 0; index < bufferSize; index++) {
    output[index] = Math.random() * 2 - 1;
  }

  const noiseSource = context.createBufferSource();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();

  noiseSource.buffer = buffer;

  filter.type = "lowpass";
  filter.frequency.value = 900;

  gain.gain.setValueAtTime(volume, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    context.currentTime + duration
  );

  noiseSource.connect(filter);
  filter.connect(gain);
  gain.connect(context.destination);

  noiseSource.start();
}

function playClickSound() {
  playTone({
    frequency: 520,
    endFrequency: 380,
    duration: 0.08,
    type: "square",
    volume: 0.04,
  });
}

function playBreakSound(blockType) {
  if (blockType === "stone" || blockType === "coal") {
    playNoise(0.18, 0.1);

    playTone({
      frequency: 150,
      endFrequency: 80,
      duration: 0.18,
      type: "square",
      volume: 0.08,
    });

    return;
  }

  if (blockType === "wood") {
    playTone({
      frequency: 230,
      endFrequency: 100,
      duration: 0.16,
      type: "triangle",
      volume: 0.09,
    });

    setTimeout(() => {
      playTone({
        frequency: 170,
        endFrequency: 80,
        duration: 0.1,
        type: "square",
        volume: 0.06,
      });
    }, 60);

    return;
  }

  playNoise(0.16, 0.07);

  playTone({
    frequency: 110,
    endFrequency: 60,
    duration: 0.14,
    type: "sine",
    volume: 0.07,
  });
}

function playPlaceSound() {
  playTone({
    frequency: 120,
    endFrequency: 80,
    duration: 0.11,
    type: "square",
    volume: 0.09,
  });

  setTimeout(() => {
    playTone({
      frequency: 90,
      endFrequency: 60,
      duration: 0.1,
      type: "square",
      volume: 0.07,
    });
  }, 65);
}

function playErrorSound() {
  playTone({
    frequency: 180,
    endFrequency: 110,
    duration: 0.22,
    type: "sawtooth",
    volume: 0.06,
  });
}

function playSuccessSound() {
  const notes = [523, 659, 784, 1046];

  notes.forEach(function (note, index) {
    setTimeout(() => {
      playTone({
        frequency: note,
        endFrequency: note,
        duration: 0.18,
        type: "square",
        volume: 0.05,
      });
    }, index * 100);
  });
}

function playThunderSound() {
  playNoise(1.3, 0.16);

  playTone({
    frequency: 70,
    endFrequency: 25,
    duration: 1.2,
    type: "sawtooth",
    volume: 0.13,
  });
}

function playWeatherSound() {
  playTone({
    frequency: 350,
    endFrequency: 600,
    duration: 0.35,
    type: "sine",
    volume: 0.05,
  });
}

/* =========================
   WORLD CREATION
========================= */

function cloneMap(map) {
  return map.map(function (row) {
    return [...row];
  });
}

function createWorld() {
  world.innerHTML = "";

  currentWorldMap.forEach(function (row, rowIndex) {
    row.forEach(function (blockType, columnIndex) {
      const block = document.createElement("div");

      block.className = "block " + blockType;
      block.dataset.block = blockType;
      block.dataset.row = rowIndex;
      block.dataset.column = columnIndex;

      world.appendChild(block);
    });
  });
}

function createNewWorld() {
  const randomIndex = Math.floor(
    Math.random() * worldMaps.length
  );

  currentWorldMap = cloneMap(worldMaps[randomIndex]);

  inventory.stone = 0;
  inventory.wood = 0;
  inventory.dirt = 0;

  score = 0;
  level = 1;
  collectedBlocks = 0;

  selectedTool = null;
  selectedBlock = null;

  createWorld();
  updateInventory();
  updateStats();
  updateSelectedDisplay();
  clearSelections();

  saveGame();

  showMessage(
    "🌍",
    "A new world has been generated!"
  );

  showToast("🌍 New world created!");
  playSuccessSound();
}

/* =========================
   TOOL SELECTION
========================= */

toolButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectTool(button.dataset.tool);
  });
});

function selectTool(toolType) {
  clearSelections();

  selectedTool = toolType;
  selectedBlock = null;

  const selectedButton = document.querySelector(
    `[data-tool="${toolType}"]`
  );

  selectedButton.classList.add("selected");

  updateSelectedDisplay();

  showMessage(
    toolIcons[toolType],
    toolNames[toolType] + " selected"
  );

  playClickSound();
}

/* =========================
   INVENTORY SELECTION
========================= */

inventoryItems.forEach(function (button) {
  button.addEventListener("click", function () {
    const blockType = button.dataset.block;

    if (inventory[blockType] <= 0) {
      showMessage(
        "❌",
        "You do not have any " +
          blockNames[blockType].toLowerCase() +
          " blocks"
      );

      showToast("❌ Inventory is empty");
      playErrorSound();

      return;
    }

    clearSelections();

    selectedBlock = blockType;
    selectedTool = null;

    button.classList.add("selected");

    updateSelectedDisplay();

    showMessage(
      blockIcons[blockType],
      blockNames[blockType] +
        " selected. Click an empty space to place it."
    );

    playClickSound();
  });
});

/* =========================
   WORLD INTERACTION
========================= */

world.addEventListener("click", function (event) {
  const clickedBlock = event.target.closest(".block");

  if (!clickedBlock) {
    return;
  }

  const blockType = clickedBlock.dataset.block;

  if (selectedTool) {
    removeBlock(clickedBlock, blockType);
    return;
  }

  if (selectedBlock) {
    placeBlock(clickedBlock, blockType);
    return;
  }

  showMessage(
    "💡",
    "Choose a tool or select a block from your inventory"
  );

  playErrorSound();
});

world.addEventListener("mousemove", function (event) {
  const block = event.target.closest(".block");

  if (!block) {
    return;
  }

  const column = Number(block.dataset.column);
  const row = Number(block.dataset.row);

  coordinates.textContent =
    "X: " + column + " | Y: " + row;
});

function removeBlock(clickedBlock, blockType) {
  if (blockType === "sky") {
    showMessage("☁️", "This space is already empty");
    playErrorSound();
    return;
  }

  if (blockType === "leaf") {
    showMessage(
      "🍃",
      "Leaves are decorative and cannot be collected"
    );

    clickedBlock.classList.add("wrong");

    setTimeout(() => {
      clickedBlock.classList.remove("wrong");
    }, 400);

    playErrorSound();
    return;
  }

  const requiredTool = correctTools[blockType];

  if (selectedTool !== requiredTool) {
    clickedBlock.classList.add("wrong");

    setTimeout(() => {
      clickedBlock.classList.remove("wrong");
    }, 400);

    showMessage(
      "❌",
      "Wrong tool! Use the " +
        toolNames[requiredTool] +
        " for " +
        blockNames[blockType].toLowerCase()
    );

    showToast("❌ Wrong tool");
    playErrorSound();

    return;
  }

  clickedBlock.classList.add("breaking");

  playBreakSound(blockType);

  setTimeout(() => {
    const inventoryType =
      blockType === "grass" || blockType === "dirt"
        ? "dirt"
        : blockType === "coal"
          ? "stone"
          : blockType;

    inventory[inventoryType]++;

    score += blockType === "coal" ? 20 : 10;
    collectedBlocks++;

    const row = Number(clickedBlock.dataset.row);
    const column = Number(clickedBlock.dataset.column);

    currentWorldMap[row][column] = "sky";

    clickedBlock.className = "block sky";
    clickedBlock.dataset.block = "sky";

    updateInventory();
    updateStats();
    checkAchievements();
    saveGame();

    showMessage(
      "✅",
      blockNames[blockType] +
        " added to your inventory!"
    );

    showToast(
      "+ " + blockIcons[inventoryType] + " " +
      blockNames[inventoryType] +
      " | +" +
      (blockType === "coal" ? 20 : 10) +
      " points"
    );
  }, 300);
}

function placeBlock(clickedBlock, blockType) {
  if (blockType !== "sky") {
    clickedBlock.classList.add("wrong");

    setTimeout(() => {
      clickedBlock.classList.remove("wrong");
    }, 400);

    showMessage(
      "❌",
      "You can only place a block in an empty space"
    );

    playErrorSound();
    return;
  }

  if (inventory[selectedBlock] <= 0) {
    showMessage(
      "❌",
      "You do not have this block anymore"
    );

    selectedBlock = null;

    clearSelections();
    updateSelectedDisplay();

    playErrorSound();
    return;
  }

  inventory[selectedBlock]--;

  score += 5;

  const row = Number(clickedBlock.dataset.row);
  const column = Number(clickedBlock.dataset.column);

  currentWorldMap[row][column] = selectedBlock;

  clickedBlock.className =
    "block " + selectedBlock + " placing";

  clickedBlock.dataset.block = selectedBlock;

  setTimeout(() => {
    clickedBlock.classList.remove("placing");
  }, 450);

  playPlaceSound();

  updateInventory();
  updateStats();
  saveGame();

  showMessage(
    "🏗️",
    blockNames[selectedBlock] +
      " placed successfully!"
  );

  showToast(
    "🏗️ " +
      blockNames[selectedBlock] +
      " placed | +5 points"
  );

  if (inventory[selectedBlock] <= 0) {
    selectedBlock = null;

    clearSelections();
    updateSelectedDisplay();
  }
}

/* =========================
   WEATHER
========================= */

weatherButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    setWeather(button.dataset.weather);
  });
});

function setWeather(weather) {
  currentWeather = weather;

  body.classList.remove(
    "summer-mode",
    "rain-mode",
    "snow-mode",
    "storm-mode"
  );

  body.classList.add(weather + "-mode");

  weatherButtons.forEach(function (button) {
    button.classList.toggle(
      "active",
      button.dataset.weather === weather
    );
  });

  clearWeatherEffects();
  stopLightning();

  if (weather === "summer") {
    weatherName.textContent = "Summer";
    weatherIcon.textContent = "☀️";

    showMessage(
      "☀️",
      "Summer mode activated"
    );

    showToast("☀️ Welcome to summer!");
  }

  if (weather === "rain") {
    weatherName.textContent = "Rain";
    weatherIcon.textContent = "🌧️";

    createRain(100);

    showMessage(
      "🌧️",
      "Rain has started falling"
    );

    showToast("🌧️ Rain mode activated");
  }

  if (weather === "snow") {
    weatherName.textContent = "Snow";
    weatherIcon.textContent = "❄️";

    createSnow(75);

    showMessage(
      "❄️",
      "The world is turning into a winter wonderland"
    );

    showToast("❄️ Snow mode activated");
  }

  if (weather === "storm") {
    weatherName.textContent = "Storm";
    weatherIcon.textContent = "⛈️";

    createRain(180);
    startLightning();

    showMessage(
      "⛈️",
      "A powerful storm is approaching!"
    );

    showToast("⚡ Storm mode activated");
  }

  playWeatherSound();
  saveGame();
}

function createRain(amount) {
  for (let index = 0; index < amount; index++) {
    const drop = document.createElement("span");

    drop.className = "rain-drop";

    drop.style.left = Math.random() * 100 + "%";
    drop.style.animationDuration =
      0.45 + Math.random() * 0.55 + "s";
    drop.style.animationDelay =
      Math.random() * 2 + "s";

    weatherEffects.appendChild(drop);
  }
}

function createSnow(amount) {
  const snowSymbols = ["❄", "•", "✦"];

  for (let index = 0; index < amount; index++) {
    const flake = document.createElement("span");

    flake.className = "snow-flake";

    flake.textContent =
      snowSymbols[
        Math.floor(Math.random() * snowSymbols.length)
      ];

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize =
      8 + Math.random() * 18 + "px";

    flake.style.animationDuration =
      4 + Math.random() * 7 + "s";

    flake.style.animationDelay =
      Math.random() * 7 + "s";

    flake.style.opacity =
      0.4 + Math.random() * 0.6;

    weatherEffects.appendChild(flake);
  }
}

function clearWeatherEffects() {
  weatherEffects.innerHTML = "";
}

function startLightning() {
  function scheduleLightning() {
    const delay = 2500 + Math.random() * 5000;

    lightningTimer = setTimeout(() => {
      lightningElement.classList.remove("flash");

      void lightningElement.offsetWidth;

      lightningElement.classList.add("flash");

      playThunderSound();

      scheduleLightning();
    }, delay);
  }

  scheduleLightning();
}

function stopLightning() {
  if (lightningTimer) {
    clearTimeout(lightningTimer);
    lightningTimer = null;
  }

  lightningElement.classList.remove("flash");
}

/* =========================
   DAY AND NIGHT
========================= */

timeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    setTime(button.dataset.time);
  });
});

function setTime(time) {
  currentTime = time;

  body.classList.remove("day-mode", "night-mode");
  body.classList.add(time + "-mode");

  timeButtons.forEach(function (button) {
    button.classList.toggle(
      "active",
      button.dataset.time === time
    );
  });

  if (time === "day") {
    showMessage(
      "☀️",
      "Day mode activated. The sun is shining!"
    );

    showToast("☀️ Good morning!");
  } else {
    showMessage(
      "🌙",
      "Night mode activated. Watch the stars!"
    );

    showToast("🌙 Night mode activated");
  }

  playWeatherSound();
  saveGame();
}

/* =========================
   STATS AND LEVELS
========================= */

function updateStats() {
  level = Math.floor(collectedBlocks / 15) + 1;

  scoreElement.textContent = score;
  levelElement.textContent = level;

  const levelProgress = collectedBlocks % 15;
  const progressPercentage =
    (levelProgress / 15) * 100;

  progressFill.style.width =
    progressPercentage + "%";

  progressText.textContent =
    levelProgress + " / 15 blocks";
}

function checkAchievements() {
  if (collectedBlocks === 1) {
    achievementText.textContent =
      "First block collected!";

    showToast("🏅 Achievement: First Block!");
    playSuccessSound();
  }

  if (collectedBlocks === 5) {
    achievementText.textContent =
      "Junior miner unlocked!";

    showToast("🏅 Achievement: Junior Miner!");
    playSuccessSound();
  }

  if (collectedBlocks === 10) {
    achievementText.textContent =
      "Professional builder unlocked!";

    showToast(
      "🏆 Achievement: Professional Builder!"
    );

    playSuccessSound();
  }

  if (collectedBlocks > 0 && collectedBlocks % 15 === 0) {
    showToast(
      "🎉 LEVEL UP! You reached level " +
        (Math.floor(collectedBlocks / 15) + 1)
    );

    showMessage(
      "🎉",
      "Level up! You are now level " +
        (Math.floor(collectedBlocks / 15) + 1)
    );

    playSuccessSound();
  }
}

/* =========================
   INTERFACE HELPERS
========================= */

function clearSelections() {
  toolButtons.forEach(function (button) {
    button.classList.remove("selected");
  });

  inventoryItems.forEach(function (button) {
    button.classList.remove("selected");
  });
}

function updateSelectedDisplay() {
  if (selectedTool) {
    selectedDisplay.textContent =
      toolIcons[selectedTool] +
      " " +
      toolNames[selectedTool];

    return;
  }

  if (selectedBlock) {
    selectedDisplay.textContent =
      blockIcons[selectedBlock] +
      " " +
      blockNames[selectedBlock];

    return;
  }

  selectedDisplay.textContent =
    "Nothing selected";
}

function updateInventory() {
  document.querySelector("#stone-count").textContent =
    inventory.stone;

  document.querySelector("#wood-count").textContent =
    inventory.wood;

  document.querySelector("#dirt-count").textContent =
    inventory.dirt;
}

function showMessage(icon, text) {
  messageIcon.textContent = icon;
  messageText.textContent = text;
}

function showToast(text) {
  const toast = document.createElement("div");

  toast.className = "toast";
  toast.textContent = text;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3300);
}

/* =========================
   SOUND BUTTON
========================= */

soundButton.addEventListener("click", function () {
  soundEnabled = !soundEnabled;

  soundButton.textContent = soundEnabled
    ? "🔊 Sound On"
    : "🔇 Sound Off";

  if (soundEnabled) {
    playSuccessSound();
    showToast("🔊 Sounds activated");
  } else {
    showToast("🔇 Sounds disabled");
  }

  saveGame();
});

/* =========================
   NEW WORLD BUTTON
========================= */

newWorldButton.addEventListener("click", function () {
  const confirmed = window.confirm(
    "Create a new world? Your current blocks and score will be reset."
  );

  if (confirmed) {
    createNewWorld();
  }
});

/* =========================
   KEYBOARD CONTROLS
========================= */

document.addEventListener("keydown", function (event) {
  const key = event.key.toLowerCase();

  if (key === "1") {
    selectTool("pickaxe");
  }

  if (key === "2") {
    selectTool("axe");
  }

  if (key === "3") {
    selectTool("shovel");
  }

  if (key === "d") {
    setTime("day");
  }

  if (key === "n") {
    setTime("night");
  }

  if (key === "r") {
    setWeather("rain");
  }

  if (key === "s") {
    setWeather("snow");
  }
});

/* =========================
   SAVE GAME
========================= */

function saveGame() {
  const gameData = {
    map: currentWorldMap,
    inventory,
    score,
    level,
    collectedBlocks,
    currentTime,
    currentWeather,
    soundEnabled,
  };

  localStorage.setItem(
    "minecraft2DUltimateSave",
    JSON.stringify(gameData)
  );
}

function loadGame() {
  const savedGame = localStorage.getItem(
    "minecraft2DUltimateSave"
  );

  if (!savedGame) {
    return false;
  }

  try {
    const gameData = JSON.parse(savedGame);

    currentWorldMap = gameData.map
      ? cloneMap(gameData.map)
      : cloneMap(worldMaps[0]);

    inventory.stone =
      gameData.inventory?.stone || 0;

    inventory.wood =
      gameData.inventory?.wood || 0;

    inventory.dirt =
      gameData.inventory?.dirt || 0;

    score = gameData.score || 0;
    collectedBlocks =
      gameData.collectedBlocks || 0;

    currentTime =
      gameData.currentTime || "day";

    currentWeather =
      gameData.currentWeather || "summer";

    soundEnabled =
      gameData.soundEnabled !== false;

    soundButton.textContent = soundEnabled
      ? "🔊 Sound On"
      : "🔇 Sound Off";

    return true;
  } catch (error) {
    console.error("Could not load saved game:", error);
    return false;
  }
}

/* =========================
   INITIALIZATION
========================= */

function startGame() {
  const gameLoaded = loadGame();

  createWorld();
  updateInventory();
  updateStats();
  updateSelectedDisplay();

  setTime(currentTime);
  setWeather(currentWeather);

  if (gameLoaded) {
    showMessage(
      "💾",
      "Your saved world has been loaded!"
    );

    showToast("💾 Saved game loaded");
  }
}

startGame();