/* ==========================================================
   Estudiar - dashboard logic
   Needs: Chart.js, auth.js, data.js

   How the data works:
   - The demo account (hisham) starts with the sample week from data.js.
   - Every other account starts empty (zero hours).
   - Sessions logged with the form are saved in localStorage per
     user, for the current week only, and added on top.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) return; // layout.js redirects to the login page

  const isDemo = user.username === DEMO_USER.username;
  const STORAGE_KEY = "estudiar_sessions_" + user.username;

  // Which group sessions this user has joined.
  // The demo account starts with all of them joined; new accounts with none.
  const JOIN_KEY = "estudiar_joined_" + user.username;
  function loadJoined() {
    try {
      const saved = JSON.parse(localStorage.getItem(JOIN_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) { /* fall through to the default */ }
    return isDemo ? UPCOMING.map(u => u.id) : [];
  }

  // Turns "days from today" into a short weekday and date, e.g. Mon, 30 Nov
  function sessionDate(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return {
      day: d.toLocaleDateString("en-GB", { weekday: "short" }),
      date: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })
    };
  }

  // Makes text safe to put inside HTML
  function esc(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // ----- Which week are we in? (Monday's date, local time) -----
  function weekKey() {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // back to Monday
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  const WEEK = weekKey();

  // ----- Saved sessions (this week only) -----
  function loadLogged() {
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      return all.filter(s => s.week === WEEK);
    } catch (e) {
      return [];
    }
  }
  function saveLogged(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  // ----- Work out this user's week -----
  // Returns hours per day for each subject, plus the session count
  function buildWeek() {
    const logged = loadLogged();

    const subjects = SUBJECTS.map(s => ({
      name: s.name,
      color: s.color,
      hours: WEEK_DAYS.map((_, i) => (isDemo ? s.hours[i] : 0))
    }));

    // Subjects the user typed in themselves get their own row
    logged.forEach(l => {
      if (!subjects.some(s => s.name === l.subject)) {
        subjects.push({ name: l.subject, color: colorForSubject(l.subject), hours: WEEK_DAYS.map(() => 0) });
      }
    });

    logged.forEach(l => {
      const subject = subjects.find(s => s.name === l.subject);
      if (subject) subject.hours[l.day] += l.minutes / 60;
    });

    // Sample week counts as one session per day/subject block
    const sampleSessions = isDemo
      ? SUBJECTS.reduce((n, s) => n + s.hours.filter(h => h > 0).length, 0)
      : 0;

    return { subjects, sessions: sampleSessions + logged.length };
  }

  const fmt = h => (Math.round(h * 100) / 100).toString(); // 4.5, 2.75, ...

  // ----- Chart.js dark theme defaults -----
  Chart.defaults.color = "#aaa7e0";
  Chart.defaults.borderColor = "#34299f";
  Chart.defaults.font.family = '"DM Sans", "Segoe UI", system-ui, sans-serif';

  let chart = null;
  let view = "day"; // "day" or "subject"
  const canvas = document.getElementById("study-chart");
  const chartEmpty = document.getElementById("chart-empty");

  // ----- Draw everything from the current data -----
  function render() {
    const week = buildWeek();
    const subjects = week.subjects;

    const subjectTotals = subjects.map(s => s.hours.reduce((a, b) => a + b, 0));
    const totalHours = subjectTotals.reduce((a, b) => a + b, 0);
    const activeDays = WEEK_DAYS.filter((_, i) => subjects.some(s => s.hours[i] > 0)).length;
    // Groups joined = distinct groups among the sessions the user joined
    const joined = loadJoined();
    const groups = new Set(UPCOMING.filter(u => joined.includes(u.id)).map(u => u.group)).size;

    // Heading and stat cards
    document.getElementById("welcome").textContent = "Welcome back, " + user.name.split(" ")[0];
    document.getElementById("stat-hours").innerHTML = fmt(totalHours) + " <small>h</small>";
    document.getElementById("stat-sessions").textContent = week.sessions;
    document.getElementById("stat-days").innerHTML = activeDays + " <small>/ 7</small>";
    document.getElementById("stat-groups").textContent = groups;

    // Weekly goal
    const pct = Math.min(100, Math.round((totalHours / WEEKLY_GOAL_HOURS) * 100));
    const bar = document.getElementById("goal-fill");
    bar.style.width = pct + "%";
    bar.parentElement.setAttribute("aria-valuenow", pct);
    document.getElementById("goal-text").textContent =
      fmt(totalHours) + " of " + WEEKLY_GOAL_HOURS + " hours (" + pct + "%)";

    // Studying now (other members, same for everyone)
    document.getElementById("now-list").innerHTML = STUDYING_NOW.map(p => `
      <li>
        <span class="avatar-chip" aria-hidden="true">${p.initials}</span>
        <div>
          <div>${p.name}: ${p.subject}</div>
          <div class="meta">${p.minutes} min in</div>
        </div>
      </li>`).join("");

    // Upcoming group sessions, each with a Join / Leave button
    document.getElementById("upcoming-list").innerHTML = UPCOMING.map(u => {
      const when = sessionDate(u.inDays);
      const isJoined = joined.includes(u.id);
      return `
        <li>
          <span class="date-chip">${when.day}<small>${when.date}</small></span>
          <div>
            <div>${u.title}</div>
            <div class="meta">${u.group} &middot; ${u.time}${isJoined ? " &middot; Joined" : ""}</div>
          </div>
          <button type="button" class="join-btn ${isJoined ? "joined" : ""}" data-join="${u.id}"
                  aria-label="${isJoined ? "Leave" : "Join"} ${u.group} session">${isJoined ? "Leave" : "Join"}</button>
        </li>`;
    }).join("");

    // Chart (or the empty message when nothing is logged)
    if (chart) { chart.destroy(); chart = null; }
    const empty = totalHours === 0;
    canvas.classList.toggle("d-none", empty);
    chartEmpty.classList.toggle("d-none", !empty);

    if (empty) {
      document.getElementById("insight").textContent = "";
    } else {
      // Only plot subjects with hours, so the legend stays short
      const plotted = subjects.filter((_, i) => subjectTotals[i] > 0);
      const plottedTotals = subjectTotals.filter(t => t > 0);
      view === "day" ? drawByDay(plotted) : drawBySubject(plotted, plottedTotals, totalHours);

      const top = subjectTotals.indexOf(Math.max(...subjectTotals));
      document.getElementById("insight").textContent =
        "Most of your week went to " + subjects[top].name + " (" + fmt(subjectTotals[top]) +
        " h). You studied on " + activeDays + " of 7 days.";
    }
  }

  // Stacked bar: hours per day, split by subject
  function drawByDay(subjects) {
    chart = new Chart(canvas, {
      type: "bar",
      data: {
        labels: WEEK_DAYS,
        datasets: subjects.map(s => ({
          label: s.name,
          data: s.hours,
          backgroundColor: s.color,
          borderRadius: 4
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: { stacked: true, title: { display: true, text: "Hours studied" } }
        },
        plugins: {
          legend: { position: "bottom" },
          tooltip: { callbacks: { label: c => ` ${c.dataset.label}: ${fmt(c.parsed.y)} h` } }
        }
      }
    });
  }

  // Doughnut: share of the week's hours per subject
  function drawBySubject(subjects, totals, totalHours) {
    chart = new Chart(canvas, {
      type: "doughnut",
      data: {
        labels: subjects.map(s => s.name),
        datasets: [{
          data: totals,
          backgroundColor: subjects.map(s => s.color),
          borderColor: "#100571",
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "62%",
        plugins: {
          legend: { position: "bottom" },
          tooltip: {
            callbacks: {
              label: c => ` ${c.label}: ${fmt(c.parsed)} h (${Math.round((c.parsed / totalHours) * 100)}%)`
            }
          }
        }
      }
    });
  }

  // ----- Toggle between the two chart views -----
  const btnDay = document.getElementById("view-day");
  const btnSubject = document.getElementById("view-subject");

  function setView(next) {
    view = next;
    btnDay.setAttribute("aria-pressed", view === "day");
    btnSubject.setAttribute("aria-pressed", view === "subject");
    render();
  }
  btnDay.addEventListener("click", () => setView("day"));
  btnSubject.addEventListener("click", () => setView("subject"));

  // ----- "Log a study session" form -----
  const form = document.getElementById("log-form");
  const subjectSelect = document.getElementById("log-subject");
  const customField = document.getElementById("log-custom");
  const NEW_OPTION = "__new__";
  const daySelect = document.getElementById("log-day");
  const minutesField = document.getElementById("log-minutes");
  const msgBox = document.getElementById("log-msg");

  // Built-in subjects, then any the user typed this week, then the "add my own" option
  function fillSubjects(selected) {
    const custom = [...new Set(loadLogged().map(l => l.subject))].filter(n => !SUBJECTS.some(s => s.name === n));
    const names = [...SUBJECTS.map(s => s.name), ...custom];
    subjectSelect.innerHTML =
      names.map(n => `<option>${esc(n)}</option>`).join("") +
      `<option value="${NEW_OPTION}">+ Add my own subject...</option>`;
    if (selected) subjectSelect.value = selected;
    customField.classList.toggle("d-none", subjectSelect.value !== NEW_OPTION);
  }
  subjectSelect.addEventListener("change", () => {
    const isNew = subjectSelect.value === NEW_OPTION;
    customField.classList.toggle("d-none", !isNew);
    if (isNew) customField.focus();
  });
  fillSubjects();
  daySelect.innerHTML = WEEK_DAYS.map((d, i) => `<option value="${i}">${d}</option>`).join("");
  daySelect.value = (new Date().getDay() + 6) % 7; // default to today

  function showMessage(text, ok) {
    msgBox.textContent = text;
    msgBox.className = "msg " + (ok ? "msg-ok" : "msg-error");
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    minutesField.classList.remove("is-invalid");
    customField.classList.remove("is-invalid");

    const minutes = Number(minutesField.value);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) {
      minutesField.classList.add("is-invalid");
      showMessage("Enter the minutes studied, from 1 to 600.", false);
      return;
    }

    const list = loadLogged();

    // Use the typed subject if "add my own" is picked
    let subjectName = subjectSelect.value;
    if (subjectName === NEW_OPTION) {
      const result = cleanSubject(customField.value, list.map(l => l.subject));
      if (!result.ok) {
        customField.classList.add("is-invalid");
        showMessage(result.error, false);
        return;
      }
      subjectName = result.name;
    }

    list.push({
      subject: subjectName,
      day: Number(daySelect.value),
      minutes: minutes,
      week: WEEK
    });
    saveLogged(list);

    minutesField.value = "";
    customField.value = "";
    fillSubjects(subjectName);
    showMessage("Session added to " + WEEK_DAYS[Number(daySelect.value)] + ".", true);
    render();
  });

  // Removes only the sessions logged with the form (the demo sample stays)
  document.getElementById("log-clear").addEventListener("click", () => {
    if (!window.confirm("Clear the sessions you logged this week?")) return;
    localStorage.removeItem(STORAGE_KEY);
    fillSubjects();
    showMessage("Logged sessions cleared.", true);
    render();
  });

  // ----- Join / leave a group session -----
  document.getElementById("upcoming-list").addEventListener("click", e => {
    const btn = e.target.closest("[data-join]");
    if (!btn) return;
    const id = btn.dataset.join;
    const joined = loadJoined();
    const next = joined.includes(id) ? joined.filter(j => j !== id) : [...joined, id];
    localStorage.setItem(JOIN_KEY, JSON.stringify(next));
    render();
  });

  render();
});
