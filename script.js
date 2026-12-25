
"use strict";

/* ----------------------------------
   ASSIGNMENT DATA
---------------------------------- */

const TITLES = [
  "Electricity Bill Calculator",
  "Digital Root of a Five-Digit Number",
  "Number Property Calculator",
  "String Operations Menu",
  "Pattern Printing Collection",
  "List-Based Pattern Printing",
  "Move Zeros to the End",
  "Reverse Each Word",
  "Rotate a List by K Positions",
  "Sum Numbers and Count Words",
  "Regular Expression Validators",
  "Student Details Using Dictionary",
  "List Operations Toolkit",
  "Alphabet Position String Operations",
  "Student Records Using File Handling",
  "State, City and Pincode Records",
  "Swastik Pattern",
  "Butterfly Pattern",
  "Random Password Generator",
  "Binary & Hexadecimal Converter"
];

const CATEGORIES = [
  "Loops & Arithmetic",
  "Functions & Number Logic",
  "Functions & Number Logic",
  "String Manipulation",
  "Nested Loops & Patterns",
  "Nested Loops & Patterns",
  "Lists & Collections",
  "String Manipulation",
  "Lists & Collections",
  "String Manipulation",
  "Regular Expressions",
  "Dictionary & Records",
  "Lists & Collections",
  "String Manipulation",
  "File Handling",
  "Dictionary & Records",
  "Nested Loops & Patterns",
  "Nested Loops & Patterns",
  "Validation & Utilities",
  "Number Systems"
];

const DESCRIPTIONS = [
  "Calculate an electricity bill using customer details and unit consumption.",
  "Find the digital root of a five-digit number using arithmetic operations.",
  "Explore different numerical properties through Python logic.",
  "Perform different string operations through a menu-driven program.",
  "Explore a collection of patterns using Python loops.",
  "Create patterns using list-based operations.",
  "Move all zeros to the end of a list.",
  "Reverse individual words in a given sentence.",
  "Rotate a list by a specified number of positions.",
  "Calculate numerical sums and count words.",
  "Validate different inputs using regular expressions.",
  "Store and manage student information using dictionaries.",
  "Perform common operations on Python lists.",
  "Perform string operations using alphabet positions.",
  "Store and retrieve student records using file handling.",
  "Maintain state, city and pincode records.",
  "Generate a Swastik pattern using nested loops.",
  "Print a butterfly pattern using Python.",
  "Generate random passwords using Python.",
  "Convert values between binary and hexadecimal systems."
];

const CATEGORY_NAMES = [
  "Conditional Statements",
  "Loops & Arithmetic",
  "Functions & Number Logic",
  "String Manipulation",
  "Nested Loops & Patterns",
  "Lists & Collections",
  "Regular Expressions",
  "Dictionary & Records",
  "File Handling",
  "Number Systems",
  "Validation & Utilities"
];

/* ----------------------------------
   DOM ELEMENTS
---------------------------------- */

const $ = id => document.getElementById(id);

const elements = {
  grid: $("assignment-grid"),
  search: $("search-input"),
  category: $("category-filter"),
  sort: $("sort-filter"),
  count: $("result-count"),
  total: $("total-count"),
  empty: $("empty-state"),

  modal: $("code-modal"),
  modalTitle: $("modal-title"),
  modalMeta: $("modal-meta"),
  description: $("modal-description"),
  code: $("modal-code"),
  filename: $("modal-filename"),

  copy: $("copy-code"),
  run: $("run-code"),
  close: $("close-modal"),

  output: $("run-output"),
  outputContent: $("output-content"),
  clearOutput: $("clear-output"),

  toast: $("toast")
};

/* ----------------------------------
   APPLICATION STATE
---------------------------------- */

let assignments = [];
let activeAssignment = null;
let previousFocus = null;

let pyodideInstance = null;
let pyodideLoading = null;
let pythonRunner = null;

let executionId = 0;
let toastTimer = null;

let pythonInput = null;
let inputPanel = null;
let inputForm = null;

let currentAnswers = [];
let currentSeed = 1;

/* ----------------------------------
   PREPARE ASSIGNMENT DATA
---------------------------------- */

function prepareAssignments() {
  const original = window.ASSIGNMENTS;

  if (!Array.isArray(original)) {
    console.error("Original assignment data was not found.");

    elements.grid.innerHTML =
      "<p>Assignment data could not be loaded. Check assignments.js.</p>";

    elements.total.textContent = "0";
    return;
  }

  assignments = original.map((item, index) => {
    const number = Number(item.number ?? index + 1);

    return {
      ...item,
      number,

      title:
        item.title ||
        TITLES[number - 1] ||
        item.filename,

      filename:
        item.filename ||
        `Assignment${number}.py`,

      code:
        item.code ??
        item.source ??
        "",

      category:
        item.category ||
        CATEGORIES[number - 1] ||
        "Validation & Utilities",

      description:
        item.description ||
        DESCRIPTIONS[number - 1] ||
        "Python practical assignment."
    };
  });

  assignments.sort((a, b) => a.number - b.number);

  populateCategories();
  renderAssignments();

  elements.total.textContent = assignments.length;
}

/* ----------------------------------
   CATEGORY FILTER
---------------------------------- */

function populateCategories() {
  const actualCategories = [
    ...new Set(
      assignments
        .map(assignment => assignment.category)
        .filter(Boolean)
    )
  ];

  elements.category.replaceChildren();

  const allOption = document.createElement("option");

  allOption.value = "all";
  allOption.textContent = "All Assignments";

  elements.category.appendChild(allOption);

  actualCategories.forEach(category => {
    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    elements.category.appendChild(option);
  });
}

/* ----------------------------------
   ASSIGNMENT CARDS
---------------------------------- */

function createCard(assignment) {
  const article = document.createElement("article");

  article.className = "assignment-card";

  const top = document.createElement("div");

  top.className = "card-top";

  const number = document.createElement("span");

  number.className = "card-number";

  number.textContent =
    `ASSIGNMENT ${String(assignment.number).padStart(2, "0")}`;

  const category = document.createElement("span");

  category.className = "card-category";
  category.textContent = assignment.category;

  top.append(number, category);

  const title = document.createElement("h3");

  title.textContent = assignment.title;

  const description = document.createElement("p");

  description.textContent = assignment.description;

  const actions = document.createElement("div");

  actions.className = "card-actions";

  const view = document.createElement("button");

  view.className = "card-button primary";
  view.textContent = "VIEW CODE ↗";

  view.addEventListener("click", () => {
    openModal(assignment);
  });

  const run = document.createElement("button");

  run.className = "card-button";
  run.textContent = "▶ RUN";

  run.addEventListener("click", () => {
    openModal(assignment);
    executeCode();
  });

  actions.append(view, run);

  article.append(
    top,
    title,
    description,
    actions
  );

  return article;
}

/* ----------------------------------
   SEARCH, FILTER AND SORT
---------------------------------- */

function getFilteredAssignments() {
  const query = elements.search.value.trim().toLowerCase();

  const category = elements.category.value;
  const sort = elements.sort.value;

  let filtered = assignments.filter(item => {
    const matchesCategory =
      category === "all" ||
      item.category === category;

    const searchable = [
      item.title,
      item.category,
      item.description,
      item.filename,
      item.code
    ]
      .join(" ")
      .toLowerCase();

    return (
      matchesCategory &&
      searchable.includes(query)
    );
  });

  switch (sort) {
    case "desc":
      filtered.sort((a, b) => b.number - a.number);
      break;

    case "az":
      filtered.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
      break;

    case "za":
      filtered.sort((a, b) =>
        b.title.localeCompare(a.title)
      );
      break;

    default:
      filtered.sort((a, b) => a.number - b.number);
  }

  return filtered;
}

function renderAssignments() {
  const filtered = getFilteredAssignments();

  elements.grid.replaceChildren();

  filtered.forEach(item => {
    elements.grid.appendChild(createCard(item));
  });

  elements.count.textContent =
    `Showing ${filtered.length} of ${assignments.length} assignments`;

  elements.empty.hidden = filtered.length !== 0;
}

elements.search.addEventListener("input", renderAssignments);

elements.category.addEventListener("change", renderAssignments);

elements.sort.addEventListener("change", renderAssignments);

/* ----------------------------------
   MODAL
---------------------------------- */

function openModal(assignment) {
  executionId++;

  activeAssignment = assignment;

  previousFocus = document.activeElement;

  currentAnswers = [];

  elements.modalTitle.textContent = assignment.title;

  elements.modalMeta.textContent =
    `ASSIGNMENT ${String(assignment.number).padStart(2, "0")} / ${assignment.category}`;

  elements.description.textContent = assignment.description;

  elements.code.textContent = assignment.code;

  elements.filename.textContent = assignment.filename;

  elements.output.hidden = true;

  elements.outputContent.textContent = "";

  if (pythonInput) {
    pythonInput.value = "";
  }

  if (inputPanel) {
    inputPanel.hidden = true;
  }

  elements.run.disabled = false;

  elements.run.textContent = "▶ RUN CODE";

  elements.modal.hidden = false;

  document.body.classList.add("modal-open");

  elements.close.focus();
}

function closeModal() {
  if (elements.modal.hidden) return;

  executionId++;

  elements.modal.hidden = true;

  document.body.classList.remove("modal-open");

  activeAssignment = null;

  if (inputPanel) {
    inputPanel.hidden = true;
  }

  if (previousFocus && previousFocus.isConnected) {
    previousFocus.focus();
  }
}

elements.close.addEventListener("click", closeModal);

elements.modal.addEventListener("click", event => {
  if (event.target === elements.modal) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    !elements.modal.hidden
  ) {
    closeModal();
  }

  if (
    event.key === "Tab" &&
    !elements.modal.hidden
  ) {
    const focusable = elements.modal.querySelectorAll(
      'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]'
    );

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (
      event.shiftKey &&
      document.activeElement === first
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {
      event.preventDefault();
      first.focus();
    }
  }
});

/* ----------------------------------
   TOAST
---------------------------------- */

function showToast(message) {
  clearTimeout(toastTimer);

  elements.toast.textContent = message;

  toastTimer = setTimeout(() => {
    elements.toast.textContent = "";
  }, 2500);
}

/* ----------------------------------
   COPY CODE
---------------------------------- */

elements.copy.addEventListener("click", async () => {
  if (!activeAssignment) return;

  try {
    await navigator.clipboard.writeText(
      activeAssignment.code
    );

    showToast("✓ Complete Python code copied!");

  } catch (error) {
    const area = document.createElement("textarea");

    area.value = activeAssignment.code;

    document.body.appendChild(area);

    area.select();

    try {
      const success = document.execCommand("copy");

      showToast(
        success
          ? "✓ Code copied!"
          : "Copy failed. Select the code manually."
      );

    } catch {
      showToast("Copy failed. Select the code manually.");
    }

    area.remove();
  }
});

/* ----------------------------------
   PYTHON INPUT PANEL
---------------------------------- */

function setupInputPanel() {
  if (inputPanel) return;

  inputPanel = document.createElement("div");

  inputPanel.className = "python-input-panel";

  inputPanel.hidden = true;

  const heading = document.createElement("label");

  heading.textContent = "PROGRAM INPUT";

  heading.htmlFor = "python-input";

  const instructions = document.createElement("p");

  instructions.textContent =
    "Enter your answer below and press Enter to continue.";

  inputForm = document.createElement("form");

  inputForm.className = "python-input-form";

  pythonInput = document.createElement("input");

  pythonInput.type = "text";

  pythonInput.id = "python-input";

  pythonInput.autocomplete = "off";

  pythonInput.spellcheck = false;

  pythonInput.required = false;

  const submit = document.createElement("button");

  submit.type = "submit";

  submit.textContent = "ENTER ↗";

  submit.className = "python-input-submit";

  inputForm.append(
    pythonInput,
    submit
  );

  inputPanel.append(
    heading,
    instructions,
    inputForm
  );

  elements.output.parentNode.insertBefore(
    inputPanel,
    elements.output
  );

  inputForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!activeAssignment) return;

    currentAnswers.push(pythonInput.value);

    pythonInput.value = "";

    inputPanel.hidden = true;

    continuePythonExecution();
  });
}

/* ----------------------------------
   PYODIDE PYTHON RUNNER
---------------------------------- */

const PYTHON_RUNNER = `
import sys
import os
import types
import random
import builtins
import contextlib
import json
import traceback

class Need(BaseException):
    pass

SAVED = {}

FILES = ("student.xls", "SCP.xls")

def run(code, answers_json, seed):

    answers = json.loads(answers_json)

    out = []

    pos = [0]

    def ask(prompt=""):

        out.append(str(prompt))

        if pos[0] >= len(answers):
            raise Need()

        value = answers[pos[0]]

        pos[0] += 1

        out.append(value + "\\n")

        return value

    def getch():

        out.append("> ")

        if pos[0] >= len(answers):
            raise Need()

        value = answers[pos[0]]

        pos[0] += 1

        out.append(value[:1])

        return (value[:1] or "\\r").encode()

    class Writer:

        def write(self, text):

            out.append(text)

            if sum(len(part) for part in out) > 20000:

                raise RuntimeError(
                    "Output limit reached. Try a smaller number."
                )

        def flush(self):
            pass

    for filename in FILES:

        if filename in SAVED:

            with open(filename, "w") as file:
                file.write(SAVED[filename])

        elif os.path.exists(filename):

            os.remove(filename)

    builtins.input = ask

    sys.modules["msvcrt"] = types.SimpleNamespace(
        getch=getch
    )

    os.system = lambda command: out.clear()

    random.seed(seed)

    status = "done"

    try:

        with contextlib.redirect_stdout(Writer()):

            exec(code, {"__name__": "__main__"})

    except Need:

        status = "input"

    except Exception as error:

        status = "error"

        out.append(
            "\\n" +
            "".join(
                traceback.format_exception_only(
                    type(error),
                    error
                )
            )
        )

    if status != "input":

        for filename in FILES:

            if os.path.exists(filename):

                with open(filename) as file:
                    SAVED[filename] = file.read()

    return json.dumps([status, "".join(out)])
`;

/* ----------------------------------
   INITIALIZE PYODIDE
---------------------------------- */

async function getPyodide() {
  if (pyodideInstance && pythonRunner) {
    return pyodideInstance;
  }

  if (pyodideLoading) {
    return pyodideLoading;
  }

  if (typeof loadPyodide !== "function") {
    throw new Error(
      "Python runtime could not load. Check your internet connection."
    );
  }

  pyodideLoading = (async () => {
    const pyodide = await loadPyodide();

    pyodide.runPython(PYTHON_RUNNER);

    pythonRunner = pyodide.globals.get("run");

    pyodideInstance = pyodide;

    return pyodide;
  })();

  try {
    return await pyodideLoading;

  } catch (error) {
    pyodideLoading = null;

    pythonRunner = null;

    throw error;
  }
}

/* ----------------------------------
   OUTPUT
---------------------------------- */

function appendOutput(text) {
  elements.outputContent.textContent += text;

  elements.outputContent.scrollTop =
    elements.outputContent.scrollHeight;
}

/* ----------------------------------
   RUN PYTHON CODE
---------------------------------- */

async function executeCode() {
  if (
    !activeAssignment ||
    !activeAssignment.code.trim()
  ) {
    showToast("No Python source code available.");
    return;
  }

  executionId++;

  currentAnswers = [];

  currentSeed = Date.now() % 1000000;

  elements.output.hidden = false;

  elements.outputContent.textContent =
    "Initializing Python runtime...\n";

  inputPanel.hidden = true;

  pythonInput.value = "";

  elements.run.disabled = true;

  elements.run.textContent = "RUNNING...";

  await continuePythonExecution();
}

/* ----------------------------------
   CONTINUE PYTHON EXECUTION
---------------------------------- */

async function continuePythonExecution() {
  const thisExecution = executionId;

  try {
    await getPyodide();

    if (thisExecution !== executionId) return;

    if (!activeAssignment) return;

    const result = pythonRunner(
      activeAssignment.code,
      JSON.stringify(currentAnswers),
      currentSeed
    );

    const [status, output] = JSON.parse(result);

    if (thisExecution !== executionId) return;

    elements.outputContent.textContent = output;

    elements.outputContent.scrollTop =
      elements.outputContent.scrollHeight;

    if (status === "input") {
      inputPanel.hidden = false;

      pythonInput.focus();

    } else {
      inputPanel.hidden = true;

      if (status === "done") {
        appendOutput("\n\n[Program finished]");
      }

      elements.run.disabled = false;

      elements.run.textContent = "▶ RUN CODE";
    }

  } catch (error) {
    if (thisExecution === executionId) {
      inputPanel.hidden = true;

      appendOutput(
        "\n\nERROR:\n" +
        (error.message || String(error))
      );

      elements.run.disabled = false;

      elements.run.textContent = "▶ RUN CODE";
    }
  }
}

/* ----------------------------------
   RUN BUTTON
---------------------------------- */

elements.run.addEventListener("click", executeCode);

/* ----------------------------------
   CLEAR OUTPUT
---------------------------------- */

elements.clearOutput.addEventListener("click", () => {
  elements.outputContent.textContent = "";

  // Keep the input panel visible if the program
  // is currently waiting for an answer.
});

/* ----------------------------------
   INITIALIZE WEBSITE
---------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  setupInputPanel();

  prepareAssignments();
});
