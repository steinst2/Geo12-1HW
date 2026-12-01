/* =====================================================================
   Guided examples for 12-1
   ---------------------------------------------------------------------
   Each example is a list of steps. A step is either:
     { ask, type: "number", answer, explain, hint, tol? }
         Students can type a decimal (0.4), fraction (2/5) or percent (40%).
         tol is how close counts as right (defaults to about 1%).
     { ask, type: "choice", choices: [...], correct: index, explain, hint }
   To add an example: copy one below, change the text, and put its name
   in a <div class="guided-slot" data-examples="..."> in index.html.
   ===================================================================== */

const EXAMPLES = {

  ex1: {
    title: "Guided example: Band or Drama",
    problem: "Central High has 300 students. 15 are in Band, 25 are in Drama, and 5 are in both. What is the probability that a randomly chosen student is in Band or Drama?",
    steps: [
      { ask: "Can one student be in Band and Drama at the same time?",
        type: "choice", choices: ["Yes", "No"], correct: 0,
        hint: "Reread the problem. Does it say anything about students in both?",
        explain: "Yes. 5 students are in both, so the events overlap. They are <em>not</em> mutually exclusive." },
      { ask: "Which formula should you use?",
        type: "choice", correct: 1,
        choices: ["P(B) + P(D)", "P(B) + P(D) − P(B and D)", "P(B) × P(D)"],
        hint: "If you just add, what happens to the 5 students who are in both clubs?",
        explain: "Adding 15 + 25 counts the 5 students in both clubs twice. Subtract the overlap once to fix it." },
      { ask: "How many students are in Band, Drama, or both?",
        type: "number", answer: 35,
        hint: "Add the two clubs, then subtract the students counted twice.",
        explain: "15 + 25 − 5 = 35 students." },
      { ask: "What is P(Band or Drama)? Type a fraction or decimal.",
        type: "number", answer: 35 / 300, tol: 0.005,
        hint: "Probability = students who fit ÷ all students in the school.",
        explain: "35/300 = 7/60 ≈ 0.117, or about 12%." }
    ],
    takeaway: "If two events can happen together, subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B).",
    next: "Now try Problem 1. Danielle made the mistake from step 2."
  },

  ex2: {
    title: "Guided example: Red or yellow marbles",
    problem: "A jar has 50 marbles. 12 are red and 8 are yellow. You pick one at random. Find P(red or yellow) and P(not red and not yellow).",
    steps: [
      { ask: "Can one marble be red and yellow at the same time?",
        type: "choice", choices: ["Yes", "No"], correct: 1,
        hint: "Think about a single marble. Can it be two colors?",
        explain: "No. The events are mutually exclusive, so P(red and yellow) = 0. You can just add." },
      { ask: "What is P(red or yellow)?",
        type: "number", answer: 0.4,
        hint: "Add 12/50 and 8/50.",
        explain: "12/50 + 8/50 = 20/50 = 2/5 = 0.4" },
      { ask: "How does “not red and not yellow” relate to “red or yellow”?",
        type: "choice", correct: 0,
        choices: ["It’s the complement: every other marble", "It’s the same event", "It’s P(red) × P(yellow)"],
        hint: "If a marble is not red and not yellow, could it be in the “red or yellow” group?",
        explain: "It’s the complement. Every marble is either red-or-yellow or not, so the two probabilities add to 1." },
      { ask: "What is P(not red and not yellow)?",
        type: "number", answer: 0.6,
        hint: "Use 1 − P(red or yellow).",
        explain: "1 − 0.4 = 0.6. Check: 30 of the 50 marbles are neither color, and 30/50 = 0.6." }
    ],
    takeaway: "Mutually exclusive events: just add. For “not” questions, use the complement: 1 − P(event).",
    next: "Now try Problems 2 and 3."
  },

  ex3: {
    title: "Guided example: A circle on a square board",
    problem: "A square board has 10 inch sides. A circle with a 4 inch radius is painted in the middle. A dart lands at a random spot on the board. To the nearest percent, what is the probability it lands in the circle?",
    diagram: `<svg viewBox="0 0 260 260" role="img" aria-label="Square with 10 inch sides and a circle of radius 4 inches in the middle">
      <rect x="30" y="20" width="200" height="200" class="shape-line"/>
      <circle cx="130" cy="120" r="80" class="shape-fill"/>
      <line x1="130" y1="120" x2="210" y2="120" class="dim"/>
      <text x="155" y="113">4 in.</text>
      <line x1="30" y1="240" x2="230" y2="240" class="dim"/>
      <text x="108" y="256">10 in.</text></svg>`,
    steps: [
      { ask: "What is the area of the circle? Use A = πr² and round to 2 decimal places.",
        type: "number", answer: 16 * Math.PI,
        hint: "r = 4, so r² = 16. Multiply by π.",
        explain: "π(4)² = 16π ≈ 50.27 square inches." },
      { ask: "What is the area of the whole board?",
        type: "number", answer: 100,
        hint: "It’s a square with 10 inch sides.",
        explain: "10 × 10 = 100 square inches." },
      { ask: "Which area goes on top of the fraction?",
        type: "choice", correct: 0,
        choices: ["The circle (where you want to land)", "The board (everywhere you could land)"],
        hint: "Probability = what you want ÷ everything possible.",
        explain: "Geometric probability = target area ÷ total area." },
      { ask: "What is the probability, to the nearest percent?",
        type: "number", answer: 0.5, tol: 0.006,
        hint: "Divide 50.27 by 100, then write it as a percent.",
        explain: "50.27 ÷ 100 ≈ 0.50, which is 50%." }
    ],
    takeaway: "Geometric probability = area of the target ÷ area of the whole region.",
    next: "Now try Problem 4."
  },

  ex4: {
    title: "Guided example: Two rolls of a number cube",
    problem: "You roll a standard number cube twice. What is the probability of rolling an odd number on the first roll and a number less than 5 on the second roll?",
    steps: [
      { ask: "Does the first roll change what can happen on the second roll?",
        type: "choice", choices: ["Yes", "No"], correct: 1,
        hint: "Does the cube remember what it rolled last time?",
        explain: "No. The rolls are independent, so you multiply their probabilities." },
      { ask: "What is P(odd) on the first roll?",
        type: "number", answer: 0.5,
        hint: "List the odd numbers from 1 to 6.",
        explain: "The odd numbers are 1, 3, 5. That’s 3/6 = 1/2." },
      { ask: "What is P(less than 5) on the second roll?",
        type: "number", answer: 4 / 6,
        hint: "List the numbers less than 5. Is 5 included?",
        explain: "1, 2, 3, 4 are less than 5. That’s 4/6 = 2/3. (5 itself doesn’t count.)" },
      { ask: "What is P(odd, then less than 5)?",
        type: "number", answer: 1 / 3,
        hint: "Multiply your answers from steps 2 and 3.",
        explain: "1/2 × 2/3 = 2/6 = 1/3 ≈ 33%" }
    ],
    takeaway: "For independent events, P(A and B) = P(A) × P(B). Watch the wording: “less than 5” doesn’t include 5.",
    next: "Now try Problems 5 and 6."
  },

  ex5: {
    title: "Guided example: A triangle on a rectangle",
    problem: "A 60 cm by 30 cm board has a triangle drawn from both bottom corners up to a point on the top edge. A disc lands at a random spot. What is the probability it lands in the triangle?",
    diagram: `<svg viewBox="0 0 300 200" role="img" aria-label="A 60 by 30 centimeter rectangle with a shaded triangle from both bottom corners to a point on the top edge">
      <line x1="20" y1="14" x2="260" y2="14" class="dim"/>
      <text x="122" y="10">60 cm</text>
      <polygon points="20,150 260,150 100,30" class="shape-hi"/>
      <rect x="20" y="30" width="240" height="120" class="shape-line"/>
      <line x1="100" y1="30" x2="20" y2="150" class="shape-line"/>
      <line x1="100" y1="30" x2="260" y2="150" class="shape-line"/>
      <line x1="276" y1="30" x2="276" y2="150" class="dim"/>
      <text x="252" y="172">30 cm</text></svg>`,
    steps: [
      { ask: "What is the base of the shaded triangle?",
        type: "number", answer: 60,
        hint: "The triangle sits on the bottom edge of the board.",
        explain: "The base is the whole bottom edge: 60 cm." },
      { ask: "What is the height of the triangle?",
        type: "number", answer: 30,
        hint: "Height is the straight-up distance from the base to the top point.",
        explain: "The top point is on the top edge, so the height is the full 30 cm. That’s true wherever the point is on the top edge." },
      { ask: "What is the area of the triangle?",
        type: "number", answer: 900,
        hint: "A = ½ × base × height",
        explain: "½ × 60 × 30 = 900 cm²" },
      { ask: "What is the probability of landing in the triangle?",
        type: "number", answer: 0.5,
        hint: "Divide the triangle’s area by the board’s area (60 × 30).",
        explain: "900 ÷ 1,800 = 1/2 = 50%." }
    ],
    takeaway: "A triangle with the same base and height as a rectangle always covers exactly half of it.",
    next: "Now try Problem 7."
  },

  ex6: {
    title: "Guided example: Heights in a class",
    problem: "In a class of 30 students, 12 are shorter than 60 inches and 9 are taller than 66 inches. Find P(shorter than 60 or taller than 66) and P(between 60 and 66 inches, inclusive).",
    steps: [
      { ask: "Can one student be shorter than 60 inches and taller than 66 inches?",
        type: "choice", choices: ["Yes", "No"], correct: 1,
        hint: "Could someone be both under 60 and over 66?",
        explain: "No. The groups don’t overlap, so you can add." },
      { ask: "What is P(shorter than 60 or taller than 66)?",
        type: "number", answer: 0.7,
        hint: "Add 12/30 and 9/30.",
        explain: "12/30 + 9/30 = 21/30 = 0.7" },
      { ask: "How many students are between 60 and 66 inches?",
        type: "number", answer: 9,
        hint: "Everyone who isn’t in either group from step 2.",
        explain: "30 − 12 − 9 = 9 students." },
      { ask: "What is P(between 60 and 66 inches, inclusive)?",
        type: "number", answer: 0.3,
        hint: "9 out of 30. Or use the complement of step 2.",
        explain: "9/30 = 0.3. That matches 1 − 0.7 = 0.3." }
    ],
    takeaway: "Sort the class into groups that don’t overlap. “Or” means add groups; the leftover group is the complement.",
    next: "Now try Problems 8, 9, and 10."
  },

  ex7: {
    title: "Guided example: Two overlapping landing zones",
    problem: "A field is 40 m by 25 m. Two circles with a 6 m radius are marked on it, and they overlap in a region of 40 m². To the nearest percent, what is the probability a skydiver lands in one or both circles?",
    diagram: `<svg viewBox="0 0 320 230" role="img" aria-label="A 40 by 25 meter field with two overlapping circles of radius 6 meters; overlap area 40 square meters">
      <line x1="20" y1="14" x2="290" y2="14" class="dim"/>
      <text x="140" y="10">40 m</text>
      <rect x="20" y="24" width="270" height="169" class="shape-line"/>
      <line x1="304" y1="24" x2="304" y2="193" class="dim"/>
      <text x="276" y="214">25 m</text>
      <circle cx="128" cy="108" r="45" class="shape-fill" fill-opacity=".8"/>
      <circle cx="180" cy="108" r="45" class="shape-fill" fill-opacity=".8"/>
      <line x1="83" y1="108" x2="128" y2="108" class="dim"/><text x="92" y="102">6 m</text>
      <line x1="180" y1="108" x2="225" y2="108" class="dim"/><text x="192" y="102">6 m</text>
      <line x1="154" y1="108" x2="154" y2="170" class="dim"/><text x="131" y="186">40 m²</text></svg>`,
    steps: [
      { ask: "What is the area of one circle? Round to 2 decimal places.",
        type: "number", answer: 36 * Math.PI,
        hint: "A = πr² with r = 6.",
        explain: "π(6)² = 36π ≈ 113.10 m²" },
      { ask: "If you add the areas of both circles, what gets counted twice?",
        type: "choice", correct: 0,
        choices: ["The overlap", "The field", "Nothing"],
        hint: "Look at the part where the circles cover the same ground.",
        explain: "The overlap is inside both circles, so it’s counted twice. Subtract it once, just like the clubs in Problem 1." },
      { ask: "What is the total target area (one or both circles)?",
        type: "number", answer: 72 * Math.PI - 40,
        hint: "113.10 + 113.10 − 40",
        explain: "113.10 + 113.10 − 40 ≈ 186.19 m²" },
      { ask: "What is the area of the field?",
        type: "number", answer: 1000,
        hint: "Length × width.",
        explain: "40 × 25 = 1,000 m²" },
      { ask: "What is the probability, to the nearest percent?",
        type: "number", answer: 0.19, tol: 0.006,
        hint: "Divide the target area by the field area.",
        explain: "186.19 ÷ 1,000 ≈ 0.186, which rounds to 19%." }
    ],
    takeaway: "Overlapping areas work like overlapping events: add both, then subtract the overlap once.",
    next: "Now try Problem 11."
  },

  ex8: {
    title: "Guided example: With and without replacement",
    problem: "A bag has 6 blue chips and 4 yellow chips. You draw two chips, one at a time. Find P(blue, then blue) when you put the first chip back, and when you don’t.",
    steps: [
      { ask: "With replacement: what is P(blue) on the first draw?",
        type: "number", answer: 0.6,
        hint: "How many chips are blue out of the total?",
        explain: "6/10 = 0.6" },
      { ask: "You put the chip back. What is P(blue) on the second draw?",
        type: "number", answer: 0.6,
        hint: "After you put it back, what does the bag look like?",
        explain: "Still 6/10 = 0.6. The bag is exactly the same as before." },
      { ask: "What is P(blue, then blue) with replacement?",
        type: "number", answer: 0.36,
        hint: "Multiply the two probabilities.",
        explain: "0.6 × 0.6 = 0.36, or 36%." },
      { ask: "Now without replacement. After you draw one blue chip and keep it, what’s left in the bag?",
        type: "choice", correct: 1,
        choices: ["10 chips, 6 blue", "9 chips, 5 blue", "9 chips, 6 blue"],
        hint: "One chip is gone, and it was blue.",
        explain: "9 chips are left, and 5 of them are blue." },
      { ask: "What is P(blue, then blue) without replacement?",
        type: "number", answer: 1 / 3,
        hint: "Multiply 6/10 by the new chance from step 4.",
        explain: "6/10 × 5/9 = 30/90 = 1/3 ≈ 33%" },
      { ask: "Which situation is independent?",
        type: "choice", correct: 0,
        choices: ["With replacement", "Without replacement", "Both"],
        hint: "In which one does the first draw change the second draw’s probability?",
        explain: "With replacement. Putting the chip back means the first draw has no effect on the second. Without replacement, the second draw changes from 6/10 to 5/9, so those events are dependent." }
    ],
    takeaway: "Replacing the first item keeps events independent. Not replacing it makes them dependent.",
    next: "Now try Problem 12."
  }
};

/* ---------------- engine (no need to edit below) ---------------- */

function parseAnswer(raw) {
  let s = String(raw).trim().replace(/,/g, "").replace(/\s+/g, "");
  if (!s) return null;
  let pct = false;
  if (s.endsWith("%")) { pct = true; s = s.slice(0, -1); }
  let v;
  if (s.includes("/")) {
    const [a, b] = s.split("/");
    v = parseFloat(a) / parseFloat(b);
  } else {
    v = parseFloat(s);
  }
  if (!isFinite(v)) return null;
  return { v: pct ? v / 100 : v, pct };
}

function isRight(step, raw) {
  const p = parseAnswer(raw);
  if (!p) return false;
  const tol = step.tol ?? Math.max(0.005, Math.abs(step.answer) * 0.01);
  if (Math.abs(p.v - step.answer) <= tol) return true;
  // a probability typed as a percent without the % sign, like "50"
  if (!p.pct && step.answer <= 1 && p.v > 1 && Math.abs(p.v / 100 - step.answer) <= tol) return true;
  return false;
}

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}

function buildExample(key) {
  const ex = EXAMPLES[key];
  const box = el("div", "guided");
  box.appendChild(el("h3", null, ex.title));
  box.appendChild(el("p", "g-problem", ex.problem));
  if (ex.diagram) {
    const fig = el("figure", "diagram", ex.diagram);
    box.appendChild(fig);
  }
  const progress = el("p", "g-progress");
  progress.setAttribute("aria-live", "polite");
  box.appendChild(progress);
  const list = el("ol", "g-steps");
  box.appendChild(list);
  let current = 0;

  function setProgress() {
    progress.textContent = current < ex.steps.length
      ? `Step ${current + 1} of ${ex.steps.length}`
      : `All ${ex.steps.length} steps done`;
  }

  function finish() {
    const done = el("div", "g-done");
    done.appendChild(el("strong", null, "The big idea"));
    done.appendChild(el("span", null, ex.takeaway + " " + (ex.next || "")));
    const again = el("button", "g-btn quiet", "Start this example over");
    again.type = "button";
    again.addEventListener("click", () => {
      const fresh = buildExample(key);
      box.replaceWith(fresh);
      fresh.querySelector("input, .g-choice")?.focus();
    });
    done.appendChild(document.createElement("br"));
    done.appendChild(again);
    box.appendChild(done);
  }

  function showStep(i) {
    const step = ex.steps[i];
    const li = el("li", "g-step");
    li.appendChild(el("span", "g-dot", String(i + 1)));
    li.appendChild(el("p", "g-ask", step.ask));
    const row = el("div", "g-row");
    const fb = el("p", "g-feedback");
    fb.setAttribute("aria-live", "polite");
    let tries = 0;
    let finished = false;

    function complete(gotIt) {
      if (finished) return;
      finished = true;
      li.classList.add("done");
      row.querySelectorAll("input, button").forEach(b => (b.disabled = true));
      fb.textContent = "";
      const exp = el("div", "g-explain",
        (gotIt ? '<span class="ok">Correct. </span>' : "") + step.explain);
      li.appendChild(exp);
      current = i + 1;
      setProgress();
      if (current < ex.steps.length) {
        const next = showStep(current);
        next.querySelector("input, .g-choice")?.focus({ preventScroll: true });
      } else {
        finish();
      }
    }

    function miss() {
      tries++;
      fb.className = "g-feedback no";
      fb.innerHTML = tries === 1
        ? "Not quite. Hint: " + step.hint
        : "Not yet. Hint: " + step.hint + " You can also press “Show me.”";
    }

    if (step.type === "choice") {
      step.choices.forEach((c, ci) => {
        const b = el("button", "g-choice", c);
        b.type = "button";
        b.addEventListener("click", () => {
          if (ci === step.correct) { b.classList.add("right"); complete(true); }
          else { b.classList.add("wrong"); b.disabled = true; miss(); }
        });
        row.appendChild(b);
      });
    } else {
      const input = el("input");
      input.type = "text";
      input.inputMode = "decimal";
      input.autocomplete = "off";
      input.placeholder = "Your answer";
      input.setAttribute("aria-label", step.ask);
      const check = el("button", "g-btn", "Check");
      check.type = "button";
      const go = () => {
        if (!input.value.trim()) { fb.className = "g-feedback no"; fb.textContent = "Type an answer first."; return; }
        isRight(step, input.value) ? complete(true) : miss();
      };
      check.addEventListener("click", go);
      input.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
      row.appendChild(input);
      row.appendChild(check);
    }
    const show = el("button", "g-btn quiet", "Show me");
    show.type = "button";
    show.addEventListener("click", () => complete(false));
    row.appendChild(show);

    li.appendChild(row);
    li.appendChild(fb);
    list.appendChild(li);
    return li;
  }

  setProgress();
  showStep(0);
  return box;
}

document.querySelectorAll(".guided-slot").forEach(slot => {
  slot.dataset.examples.split(/\s+/).forEach(key => {
    if (EXAMPLES[key]) slot.appendChild(buildExample(key));
  });
});
