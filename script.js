
const moodData = {
  calm: {
    message: "let's take it slow today 🌿",
    color: "#cde8d0",
    song: "Sunday Morning – lofi mix",
    playlist: "https://www.youtube.com/results?search_query=calm+lofi+playlist",
    quote: "\"Calm mind brings inner strength.\""
  },
  energetic: {
    message: "let's get it!",
    color: "#ffd6e0",
    song: "Good Days – SZA",
    playlist: "https://www.youtube.com/results?search_query=energetic+pop+playlist",
    quote: "\"Energy flows where attention goes.\""
  },
  drained: {
    message: "small steps count too",
    color: "#e3d5f0",
    song: "Weightless – Marconi Union",
    playlist: "https://www.youtube.com/results?search_query=chill+recovery+playlist",
    quote: "\"Rest is productive too.\""
  },
  excited: {
    message: "let's channel that excitement!",
    color: "#ffe8b0",
    song: "Levitating – Dua Lipa",
    playlist: "https://www.youtube.com/results?search_query=hype+playlist",
    quote: "\"Excitement is the spark of new beginnings.\""
  },
  meh: {
    message: "a meh day is still a day",
    color: "#d8e2ea",
    song: "Sweater Weather – The Neighbourhood",
    playlist: "https://www.youtube.com/results?search_query=indie+chill+playlist",
    quote: "\"Not every day has to be extraordinary.\""
  },
  feelings: {
    message: "let's feel it all, gently",
    color: "#f0d5db",
    song: "Liability – Lorde",
    playlist: "https://www.youtube.com/results?search_query=emotional+playlist",
    quote: "\"Feelings are visitors, let them come and go.\""
  }
};


const energyData = {
  slow: { order: "easy-first", note: "shorter tasks, more breaks" },
  creative: { order: "easy-first", note: "leave room to wander between tasks" },
  adventurous: { order: "hard-first", note: "front-load the big stuff, keep energy high" },
  social: { order: "easy-first", note: "mix in people-time between tasks" },
  productive: { order: "hard-first", note: "longer focus blocks, fewer breaks" },
  lazy: { order: "easy-first", note: "keep it light, no pressure today" }
};


const brainNeeds = {
  challenge: "Try one task slightly outside your comfort zone today.",
  reset: "Take 5 mins, just breathe and stare at nothing.",
  fun: "Watch something dumb and funny for 10 mins.",
  comfort: "Get your favorite snack and your softest blanket.",
  new: "Try something you've never done before, even something tiny.",
  break: "Actually put your phone down for 15 mins. We mean it."
};


let answers = JSON.parse(localStorage.getItem("moodAnswers")) || {};


document.getElementById("start-btn").addEventListener("click", () => {
  document.getElementById("landing").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
});



const questions = document.querySelectorAll(".question");
let currentQ = 0;

document.querySelectorAll(".option-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const questionBlock = btn.closest(".question");
    const qNum = questionBlock.dataset.q;

   
    answers["q" + qNum] = btn.dataset.value;
    localStorage.setItem("moodAnswers", JSON.stringify(answers));

   
    questionBlock.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");

  
    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        questions[currentQ].classList.remove("active");
        currentQ++;
        questions[currentQ].classList.add("active");
      } else {
        document.getElementById("proceed-btn").classList.remove("hidden");
      }
    }, 300);
  });
});

document.getElementById("proceed-btn").addEventListener("click", () => {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("activities").classList.remove("hidden");
});

const activityList = document.getElementById("activity-list");

function addRow() {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><input type="text" class="task-input" placeholder="e.g. finish physics hw" /></td>
    <td>
      <select class="priority-select">
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </td>
    <td><button class="remove-row">x</button></td>
  `;
  activityList.appendChild(row);

  row.querySelector(".remove-row").addEventListener("click", () => row.remove());
}

// start with 3 empty rows so the table doesn't look empty
addRow();
addRow();
addRow();

document.getElementById("add-row-btn").addEventListener("click", addRow);

// ---------- generate the plan ----------
document.getElementById("plan-btn").addEventListener("click", () => {
  const tasks = [];
  document.querySelectorAll("#activity-list tr").forEach(row => {
    const name = row.querySelector(".task-input").value.trim();
    const priority = row.querySelector(".priority-select").value;
    if (name !== "") tasks.push({ name, priority });
  });

  // sort by priority (high > medium > low)
  const priorityRank = { high: 0, medium: 1, low: 2 };
  tasks.sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority]);

  const mood = moodData[answers.q1] || moodData.calm;
  const energy = energyData[answers.q2] || energyData.slow;
  const brainNeed = brainNeeds[answers.q4] || brainNeeds.reset;
  const socialBattery = answers.q3;

  // if hard-first, flip the order for tasks of the same priority feel
  // (keeping it simple - priority still wins, this is just the note shown)
  document.getElementById("plan-note").innerText =
    `based on today's energy: ${energy.note}.`;

  const planList = document.getElementById("plan-list");
  planList.innerHTML = "";
  tasks.forEach(t => {
    const li = document.createElement("li");
    li.innerText = `${t.name} (${t.priority} priority)`;
    planList.appendChild(li);
  });

  // song section
  document.getElementById("song-name").innerText = mood.song;
  document.getElementById("playlist-link").href = mood.playlist;

  // mood regulating activity + social note
  document.getElementById("mood-activity").innerText = brainNeed;

  let socialNote = "";
  if (socialBattery === "100" || socialBattery === "70") {
    socialNote = "your battery's decent today, maybe text a friend to join in on something.";
  } else {
    socialNote = "battery's low, we kept this a solo kind of day.";
  }
  document.getElementById("social-note").innerText = socialNote;

  // quote + background color
  document.getElementById("mood-quote").innerText = mood.quote;
  document.getElementById("results").style.background =
    `linear-gradient(180deg, #fff8f3 0%, ${mood.color} 100%)`;

  // start the vinyl spinning
  document.getElementById("vinyl").classList.add("playing");

  // move to results
  document.getElementById("activities").classList.add("hidden");
  document.getElementById("results").classList.remove("hidden");
});
