"use strict";
var RIDDLES = [
  { q: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?", options: ["An echo", "A shadow", "A mirror", "A cloud"], correct: 0, category: "Classic", difficulty: "Easy" },
  { q: "The more of me you take, the more you leave behind. What am I?", options: ["Footsteps", "Money", "Time", "Breath"], correct: 0, category: "Classic", difficulty: "Easy" },
  { q: "What has keys but cannot open a single lock?", options: ["A piano", "A map", "A clock", "A door"], correct: 0, category: "Objects", difficulty: "Easy" },
  { q: "What gets wetter the more it dries?", options: ["A towel", "A sponge cake", "Ice", "A raincoat"], correct: 0, category: "Objects", difficulty: "Easy" },
  { q: "I am tall when I am young and short when I am old. What am I?", options: ["A candle", "A tree", "A mountain", "A river"], correct: 0, category: "Classic", difficulty: "Easy" },
  { q: "What has a head and a tail but no body?", options: ["A coin", "A snake", "A comet", "A kite"], correct: 0, category: "Objects", difficulty: "Easy" },
  { q: "What can you catch but never throw?", options: ["A cold", "A ball", "A fish", "A bus"], correct: 0, category: "Wordplay", difficulty: "Easy" },
  { q: "What belongs to you but is used more by others?", options: ["Your name", "Your shoes", "Your phone", "Your shadow"], correct: 0, category: "Wordplay", difficulty: "Medium" },
  { q: "I have cities but no houses, forests but no trees, and rivers without water. What am I?", options: ["A map", "A dream", "A painting", "A globe stand"], correct: 0, category: "Classic", difficulty: "Medium" },
  { q: "What runs but never walks, has a mouth but never talks, and has a bed but never sleeps?", options: ["A river", "A clock", "A road", "A train"], correct: 0, category: "Nature", difficulty: "Medium" },
  { q: "The person who makes me has no need of me. The person who buys me has no use for me. What am I?", options: ["A coffin", "A gift", "A ticket", "A lock"], correct: 0, category: "Classic", difficulty: "Hard" },
  { q: "What has many needles but never sews?", options: ["A pine tree", "A porcupine", "A compass", "A cactus"], correct: 0, category: "Nature", difficulty: "Medium" },
  { q: "I am always in front of you but can never be seen. What am I?", options: ["The future", "Your nose", "The wind", "A thought"], correct: 0, category: "Logic", difficulty: "Medium" },
  { q: "What has one eye but cannot see?", options: ["A needle", "A storm", "A potato", "A camera"], correct: 0, category: "Objects", difficulty: "Easy" },
  { q: "What goes up but never comes down?", options: ["Your age", "A balloon", "Smoke", "A kite"], correct: 0, category: "Logic", difficulty: "Easy" },
  { q: "I have branches but no fruit, trunk or leaves. What am I?", options: ["A bank", "A river delta", "A family photo", "A road sign"], correct: 0, category: "Wordplay", difficulty: "Medium" },
  { q: "What can fill a room without taking up any space?", options: ["Light", "Air in a balloon", "Music only", "Dust"], correct: 0, category: "Logic", difficulty: "Medium" },
  { q: "What has a neck but no head?", options: ["A bottle", "A shirt", "A guitar", "A giraffe"], correct: 0, category: "Objects", difficulty: "Easy" },
  { q: "Forward I am heavy, backward I am not. What am I?", options: ["The word ton", "A stone", "A train", "A shadow"], correct: 0, category: "Wordplay", difficulty: "Hard" },
  { q: "What word is spelled incorrectly in every dictionary?", options: ["Incorrectly", "Dictionary", "Wrong", "Misspell"], correct: 0, category: "Wordplay", difficulty: "Medium" },
  { q: "I shave every day, but my beard stays the same. Who am I?", options: ["A barber", "A statue", "A mirror", "A twin"], correct: 0, category: "Logic", difficulty: "Medium" },
  { q: "What has hands but cannot clap?", options: ["A clock", "A glove", "A statue", "A puppet"], correct: 0, category: "Objects", difficulty: "Easy" },
  { q: "The more there is of me, the less you see. What am I?", options: ["Darkness", "Foghorn sound", "Silence", "Distance"], correct: 0, category: "Nature", difficulty: "Medium" },
  { q: "What breaks yet never falls, and what falls yet never breaks?", options: ["Day and night", "Glass and rain", "Waves and stones", "Promises and leaves"], correct: 0, category: "Classic", difficulty: "Hard" },
  { q: "I am not alive, but I grow. I have no lungs, but I need air. Water kills me. What am I?", options: ["Fire", "A plant", "Rust", "A balloon"], correct: 0, category: "Nature", difficulty: "Medium" },
  { q: "What five-letter word becomes shorter when you add two letters to it?", options: ["Short", "Small", "Brief", "Tiny"], correct: 0, category: "Wordplay", difficulty: "Hard" },
  { q: "A man pushes his car to a hotel and tells the owner he is bankrupt. Why?", options: ["He is playing Monopoly", "He lost his wallet", "The car is rented", "It is a joke show"], correct: 0, category: "Logic", difficulty: "Hard" },
  { q: "What has a thumb and four fingers but is not alive?", options: ["A glove", "A hand statue", "A mitten box", "A puppet"], correct: 0, category: "Objects", difficulty: "Easy" }
];
function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function shuffledOptions(riddle) {
  var correctText = riddle.options[riddle.correct];
  var opts = shuffle(riddle.options);
  return { options: opts, correctText: correctText, correctIndex: opts.indexOf(correctText) };
}
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
if (typeof document !== "undefined") {
  var $ = function (id) { return document.getElementById(id); };
  var cats = [];
  RIDDLES.forEach(function (r) { if (cats.indexOf(r.category) === -1) cats.push(r.category); });
  cats.sort().forEach(function (c) {
    var o = document.createElement("option"); o.value = c; o.textContent = c; $("category").appendChild(o);
  });
  var best = 0;
  try { best = Number(localStorage.getItem("riddleBestScore") || 0); } catch (e) {}
  $("bestScore").textContent = best;

  var game = null, timerId = null;
  function pool() {
    return RIDDLES.filter(function (r) {
      return ($("category").value === "all" || r.category === $("category").value) &&
        ($("difficulty").value === "all" || r.difficulty === $("difficulty").value);
    });
  }
  function updatePool() {
    var n = pool().length;
    $("poolLabel").textContent = n + " riddles match. You will play " + Math.min(n, Number($("rounds").value)) + " of them, 20 seconds each.";
    $("startBtn").disabled = n === 0;
  }
  ["category", "difficulty", "rounds"].forEach(function (id) { $(id).addEventListener("change", updatePool); });
  updatePool();

  function start() {
    var chosen = shuffle(pool()).slice(0, Number($("rounds").value));
    game = { list: chosen, index: 0, score: 0, streak: 0, bestStreak: 0, correct: 0, answered: false, timeLeft: 20 };
    $("setupCard").hidden = true; $("resultCard").hidden = true; $("gameCard").hidden = false;
    showRiddle();
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function showRiddle() {
    var r = game.list[game.index];
    var sh = shuffledOptions(r);
    game.current = sh; game.answered = false; game.timeLeft = 20;
    $("score").textContent = game.score; $("streak").textContent = game.streak;
    $("timer").textContent = game.timeLeft;
    $("progressLabel").textContent = "Riddle " + (game.index + 1) + " of " + game.list.length;
    $("progressBar").style.width = (game.index / game.list.length * 100) + "%";
    $("catTag").textContent = r.category; $("diffTag").textContent = r.difficulty;
    $("question").textContent = r.q; $("feedback").textContent = ""; $("nextBtn").hidden = true;
    $("options").innerHTML = sh.options.map(function (opt, i) {
      return "<button class='btn btn-ghost' data-opt='" + i + "' style='width:100%;margin:6px 0;justify-content:flex-start'>" + esc(opt) + "</button>";
    }).join("");
    Array.prototype.forEach.call($("options").querySelectorAll("[data-opt]"), function (btn) {
      btn.addEventListener("click", function () { answer(btn.textContent, btn); });
    });
    stopTimer();
    timerId = setInterval(function () {
      game.timeLeft--; $("timer").textContent = Math.max(0, game.timeLeft);
      if (game.timeLeft <= 0) { stopTimer(); answer(null, null); }
    }, 1000);
  }
  function answer(chosenText, btn) {
    if (game.answered) return;
    game.answered = true; stopTimer();
    var correctText = game.current.correctText;
    var isCorrect = chosenText !== null && chosenText === correctText;
    Array.prototype.forEach.call($("options").querySelectorAll("[data-opt]"), function (b) {
      b.disabled = true;
      if (b.textContent === correctText) { b.style.background = "#14532d"; b.style.color = "#fff"; }
      else if (btn && b === btn) { b.style.background = "#7f1d1d"; b.style.color = "#fff"; }
    });
    if (isCorrect) {
      var points = 100 + game.timeLeft * 5 + game.streak * 10;
      game.score += points; game.streak++; game.correct++;
      game.bestStreak = Math.max(game.bestStreak, game.streak);
      $("feedback").textContent = "Correct. +" + points + " points (includes time and streak bonus).";
    } else {
      game.streak = 0;
      $("feedback").textContent = chosenText === null
        ? "Time up. The answer was: " + correctText
        : "Not quite. The answer was: " + correctText;
    }
    $("score").textContent = game.score; $("streak").textContent = game.streak;
    $("nextBtn").textContent = game.index + 1 >= game.list.length ? "See results" : "Next riddle";
    $("nextBtn").hidden = false;
  }
  function finish() {
    $("gameCard").hidden = true; $("resultCard").hidden = false;
    var pct = game.list.length ? Math.round(game.correct / game.list.length * 100) : 0;
    $("resultTitle").textContent = game.score + " points";
    var newBest = game.score > best;
    if (newBest) {
      best = game.score;
      try { localStorage.setItem("riddleBestScore", String(best)); } catch (e) {}
      $("bestScore").textContent = best;
    }
    $("resultBody").innerHTML =
      "<div class='grid grid3'><div class='stat'><b>" + game.correct + "/" + game.list.length + "</b>Correct</div>" +
      "<div class='stat'><b>" + pct + "%</b>Accuracy</div>" +
      "<div class='stat'><b>" + game.bestStreak + "</b>Best streak</div></div>" +
      "<p class='muted'>" + (newBest ? "New best score saved on this device." : "Best score on this device: " + best + " points.") + "</p>";
  }
  $("startBtn").addEventListener("click", start);
  $("nextBtn").addEventListener("click", function () {
    game.index++;
    if (game.index >= game.list.length) finish(); else showRiddle();
  });
  $("againBtn").addEventListener("click", start);
  $("menuBtn").addEventListener("click", function () {
    $("resultCard").hidden = true; $("setupCard").hidden = false; updatePool();
  });
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { RIDDLES: RIDDLES, shuffle: shuffle, shuffledOptions: shuffledOptions };
}
