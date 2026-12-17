/* For Loop — Ice Cream Machine (Lesson 12)
   20-exercise backbone:
     recap 1-4  → Lesson 11 if/else refresher
     basic 5-10 → commands with args, for loops, range(variable)
     debug 11-15→ repair loop syntax
     challenge 16-18 → independent loop tasks
     advanced 19-20 → comment-guided compositions

   Tests assert the exact ordered call sequence including arguments, e.g.
   want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(strawberry)"]. */

export const LESSONS = [
  /* ============================ RECAP (1–4) ============================ */
  /* Ex 1: Guided typing — warm-up with scoop() syntax */
  {
    id: 1,
    tier: "recap",
    title: "Exercise 1: Recap — Serve a Scoop",
    storyProblem: "Welcome back! Bear wants a scoop of vanilla. What command serves one scoop? Remember the flavor goes inside quotes in the parentheses.",
    concept: "Guided typing — scoop() command",
    learnFirst: {
      problem: "Bear wants one vanilla scoop.",
      knownInfo: "scoop(flavor) serves a scoop. The flavor goes inside quotes.",
      pythonQuestion: "No question — just type the command with the flavor in quotes.",
      whyPath: "Python runs your line immediately.",
      action: "Write the command that serves one vanilla scoop.",
      learned: "Commands with text arguments need quotes."
    },
    vocabulary: [
      { term: "scoop()", meaning: "Serves a scoop into the bowl." },
      { term: "Argument", meaning: "The value inside the brackets." }
    ],
    hints: [
      "Concept Clue: scoop() needs the flavor in quotes.",
      "Structure Guide:\nscoop(\"___\")",
      "Guided Correction: The command name is scoop and the flavor goes in quotes."
    ],
    starterCode: '# Serve one vanilla scoop:\n',
    solution: 'scoop("vanilla")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)"], label: "one vanilla scoop" }],
    teacherExplanation: "Guided typing warm-up — first time seeing scoop() in this module.",
    commonMistakes: ["Forgetting quotes", "Writing scoop vanilla without brackets"],
    studentReflection: "I can call a command with a text argument."
  },
  {
    id: 2,
    tier: "recap",
    title: "Exercise 2: Recap — Mango or Vanilla",
    storyProblem: "Bear wants mango when order is mango, otherwise vanilla. Use if/else to check the order box and serve the matching flavor.",
    concept: "if / else recap",
    learnFirst: {
      problem: "Serve mango only when ordered.",
      knownInfo: "else is the fallback.",
      pythonQuestion: "Is order == \"mango\"?",
      whyPath: "True serves mango; False serves vanilla.",
      action: "Decide which flavor goes under if and which goes under else.",
      learned: "The else branch runs for every other value."
    },
    vocabulary: [{ term: "condition", meaning: "The True/False question after if." }],
    hints: [
      "Concept Clue: Check what the order box contains to decide the branch.",
      "Structure Guide:\nif condition: branch1\nelse: branch2 — fill the condition and scoops",
      "Guided Correction: Keep the else branch for everything else."
    ],
    starterCode: '# Mango if ordered, otherwise vanilla:\n',
    solution: 'if order == "mango":\n    scoop("mango")\nelse:\n    scoop("vanilla")',
    variables: ["order"],
    base: { order: "mango" },
    tests: [
      { environment: { order: "mango" }, want: ["scoop(mango)"], label: "order = mango" },
      { environment: { order: "vanilla" }, want: ["scoop(vanilla)"], label: "order = vanilla" }
    ],
    teacherExplanation: "Reinforce the fallback nature of else.",
    commonMistakes: ["Using ==", "Swapping branches"],
    studentReflection: "I can write an if/else with a fallback flavor."
  },
  {
    id: 3,
    tier: "recap",
    title: "Exercise 3: Recap — Three Flavors",
    storyProblem: "Bear can order vanilla, chocolate, or strawberry. Use if/elif/else to check each flavor and serve the matching scoop.",
    concept: "elif recap",
    learnFirst: {
      problem: "Choose among three flavors.",
      knownInfo: "elif asks another question only if the first was False.",
      pythonQuestion: "Is order vanilla? Else is it chocolate?",
      whyPath: "Python checks top to bottom and runs the first True branch.",
      action: "Match each flavor to its branch — one scoop per branch.",
      learned: "elif adds more choices."
    },
    vocabulary: [{ term: "elif", meaning: "Another question after if." }],
    hints: [
      "Concept Clue: Check vanilla, then chocolate, then else strawberry.",
      "Structure Guide:\nif first: ...\nelif second: ...\nelse: ... — three branches, one per flavor",
      "Guided Correction: Put elif before else."
    ],
    starterCode: '# Three flavors with if/elif/else:\n',
    solution: 'if order == "vanilla":\n    scoop("vanilla")\nelif order == "chocolate":\n    scoop("chocolate")\nelse:\n    scoop("strawberry")',
    variables: ["order"],
    base: { order: "vanilla" },
    tests: [
      { environment: { order: "vanilla" }, want: ["scoop(vanilla)"], label: "vanilla" },
      { environment: { order: "chocolate" }, want: ["scoop(chocolate)"], label: "chocolate" },
      { environment: { order: "strawberry" }, want: ["scoop(strawberry)"], label: "strawberry" }
    ],
    teacherExplanation: "Recap multi-way branching with elif.",
    commonMistakes: ["Writing 'else if'", "Putting else before elif"],
    studentReflection: "I can choose among three flavors."
  },
  {
    id: 4,
    tier: "recap",
    title: "Exercise 4: Recap — Serve and Top",
    storyProblem: "If it is vanilla, serve a scoop AND add sprinkles on top (two lines indented under if). Otherwise just serve the flavor. Notice the else branch uses the variable without quotes.",
    concept: "Multiple lines under if/else",
    learnFirst: {
      problem: "Bear wants sprinkles only if it's vanilla. Otherwise just a plain scoop.",
      knownInfo: "if checks the order; else runs for any other flavor.",
      pythonQuestion: "What goes inside if's indented block?",
      whyPath: "When order is vanilla, Python runs both scoop AND topping before moving on.",
      action: "Put two different commands under if — one for the scoop, one for the topping.",
      learned: "if/else can hold multiple lines of code."
    },
    vocabulary: [{ term: "topping()", meaning: "Adds a topping to the bowl." }],
    hints: [
      "Concept Clue: Under if, indent scoop() and topping() one after the other.",
      "Structure Guide:\nif condition:\n    indent two commands (scoop then topping)\nelse:\n    indent one command (scoop only)",
      "Guided Correction: scoop() and topping() must both be indented under if."
    ],
    starterCode: '# Serve with sprinkles on vanilla:\n',
    solution: 'if order == "vanilla":\n    scoop("vanilla")\n    topping("sprinkles")\nelse:\n    scoop(order)',
    variables: ["order"],
    base: { order: "vanilla" },
    tests: [
      { environment: { order: "vanilla" }, want: ["scoop(vanilla)", "topping(sprinkles)"], label: "vanilla + sprinkles" },
      { environment: { order: "chocolate" }, want: ["scoop(chocolate)"], label: "chocolate plain" }
    ],
    teacherExplanation: "An if/else branch can have many lines — Python runs them all as long as the condition holds.",
    commonMistakes: ["Forgetting the topping() line under if", "Putting topping outside the indented block"],
    studentReflection: "I can put multiple commands under an if or else branch."
  },

  /* ============================ BASIC (5–10) =========================== */
  /* Ex 5: Free type — 5 repetitions (lead-in to for loop) */
  {
    id: 5,
    tier: "basic",
    title: "Exercise 5: Five Vanilla Scoops",
    storyProblem: "Bear wants five scoops of vanilla. Write the scoop command five times, once per line. This is a lot of typing — remember what comes next!",
    concept: "Repeating a command many times",
    learnFirst: {
      problem: "Bear wants five scoops of vanilla, one per line.",
      knownInfo: "scoop(...) needs the flavor inside its brackets.",
      pythonQuestion: "How many lines do you need for five scoops?",
      whyPath: "Python runs each line top to bottom.",
      action: "Write scoop(\"vanilla\") five times, one on each line.",
      learned: "Writing the same command repeatedly is tiring — loops help!"
    },
    vocabulary: [
      { term: "scoop()", meaning: "Serves a scoop into the bowl." },
      { term: "repeat", meaning: "Running the same command more than once." }
    ],
    hints: [
      "Concept Clue: Five scoops means writing the command five times.",
      "Structure Guide:\nCopy-paste the same line four more times.",
      "Guided Correction: Every line should be exactly the same — scoop(\"vanilla\")."
    ],
    starterCode: '# Serve five vanilla scoops:\n',
    solution: 'scoop("vanilla")\nscoop("vanilla")\nscoop("vanilla")\nscoop("vanilla")\nscoop("vanilla")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)"], label: "five vanilla scoops" }],
    teacherExplanation: "Repetition by hand — five identical lines. Sets up the need for a loop.",
    commonMistakes: ["Forgetting quotes", "Writing wrong count", "Typo on one line"],
    studentReflection: "Writing the same line many times is repetitive — loops make this easier."
  },
  /* Ex 6: Fill in the blank — range count */
  {
    id: 6,
    tier: "basic",
    title: "Exercise 6: Fill in the Count",
    storyProblem: "Bear wants 3 vanilla scoops. The for loop is almost ready — just fill in the number that makes the loop repeat the right number of times.",
    concept: "Fill in the blank — range count",
    learnFirst: {
      problem: "The loop needs a number to repeat 3 times.",
      knownInfo: "for i in range(...): repeats the indented lines that many times.",
      pythonQuestion: "What number goes inside range() to repeat 3 times?",
      whyPath: "range(3) counts 0,1,2 — three total repeats.",
      action: "Put the right count in range() so the loop serves 3 vanilla scoops.",
      learned: "The number in range() is the repeat count."
    },
    vocabulary: [{ term: "range(3)", meaning: "Repeats the block 3 times." }],
    hints: [
      "Concept Clue: range(...) needs a number that matches how many times Bear wants.",
      "Structure Guide:\nfor i in range(___):\n    scoop(\"vanilla\") — fill the blank with the right count",
      "Guided Correction: Count Bear's order and put that number in range()."
    ],
    starterCode: '# Serve 3 vanilla scoops:\nfor i in range(___):\n    scoop("vanilla")',
    solution: 'for i in range(3):\n    scoop("vanilla")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)"], label: "3 vanilla scoops" }],
    teacherExplanation: "Fill-in-the-blank: student only changes ___ to 3; the rest is provided.",
    commonMistakes: ["Writing 3 with quotes", "Leaving the blank unfilled"],
    studentReflection: "I know range(3) repeats the loop 3 times."
  },
  /* Ex 7: Debugging — fix indentation (strawberry inside the loop instead of after) */
  {
    id: 7,
    tier: "basic",
    title: "Exercise 7: Debug — Wrong Indentation",
    storyProblem: "The strawberry scoop runs 3 times inside the loop because it is indented. Move it to the left edge so it runs only once after the loop.",
    concept: "Debug — fix indentation outside the loop",
    learnFirst: {
      problem: "The strawberry line is indented — Python runs it 3 times instead of once after.",
      knownInfo: "Indented lines are inside the loop; un-indented lines run after.",
      pythonQuestion: "Which line does NOT belong inside the loop?",
      whyPath: "Only the loop body repeats. Un-indent strawberry to run after the loop.",
      action: "Fix the indentation so the strawberry scoop runs after the loop, not inside it.",
      learned: "Un-indented lines run after the loop, not inside it."
    },
    vocabulary: [{ term: "indentation", meaning: "Spaces at the start of a line show block membership." }],
    hints: [
      "Concept Clue: The strawberry line has spaces before it — those put it inside the loop.",
      "Structure Guide:\nThe for loop and vanilla scoop are correct — look at the strawberry line's indentation.",
      "Guided Correction: Only the loop body repeats — move the strawberry line to the left edge."
    ],
    starterCode: '# Bug: strawberry is inside the loop\nfor i in range(3):\n    scoop("vanilla")\n    scoop("strawberry")',
    solution: 'for i in range(3):\n    scoop("vanilla")\nscoop("strawberry")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)", "scoop(strawberry)"], label: "3 vanilla then 1 strawberry" }],
    teacherExplanation: "Debug: student must remove indentation from the post-loop command.",
    commonMistakes: ["Removing too many spaces", "Also removing the colon"],
    studentReflection: "I can fix a command inside the loop that should be outside."
  },
  /* Ex 8: From scratch — variable + loop */
  {
    id: 8,
    tier: "basic",
    title: "Exercise 8: From Scratch — Variable in Loop",
    storyProblem: "Write a program from scratch: store the flavor in a variable, then use a loop to serve 2 scoops of that flavor. The variable name inside scoop() has no quotes.",
    concept: "From scratch — variables + loop",
    learnFirst: {
      problem: "Build a loop program that uses a variable — no code provided.",
      knownInfo: "Variables go inside brackets without quotes.",
      pythonQuestion: "How do you write a variable name inside a command?",
      whyPath: "No quotes reads the box value.",
      action: "Assign the flavor, write the loop, and indent the scoop using the variable.",
      learned: "I can write a complete variable + loop program from scratch."
    },
    vocabulary: [{ term: "variable", meaning: "A named box holding a value." }],
    hints: [
      "Concept Clue: Think about the steps: assign a variable, write the loop, then indent the scoop.",
      "Structure Guide:\n# Step 1: assign the flavor\n# Step 2: write the loop header\n# Step 3: indent scoop(variable) inside",
      "Guided Correction: scoop(variable) has NO quotes around the variable name."
    ],
    starterCode: '# Your turn: use a variable and a loop to serve 2 mango scoops\n',
    solution: 'flavor = "mango"\nfor i in range(2):\n    scoop(flavor)',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(mango)", "scoop(mango)"], label: "2 mango scoops" }],
    teacherExplanation: "From scratch: no code scaffold. Student writes the full program.",
    commonMistakes: ["Forgetting to assign flavor", "Quoting the variable", "Missing colon"],
    studentReflection: "I can write a loop with a variable from scratch."
  },
  /* Ex 9: Fill in the blank — loop header */
  {
    id: 9,
    tier: "basic",
    title: "Exercise 9: Fill in the Loop Header",
    storyProblem: "Bear tells you n (a number). The scoop line is done — write the missing part of the loop header so it repeats n times.",
    concept: "Fill in the blank — range(n)",
    learnFirst: {
      problem: "The loop header is missing — only the scoop line is given.",
      knownInfo: "range(n) repeats n times.",
      pythonQuestion: "What goes in the blank so the loop uses n?",
      whyPath: "range(n) reads the number in n.",
      action: "Fill in the missing keyword and variable name to complete the loop header.",
      learned: "range(n) lets the loop count change with the customer."
    },
    vocabulary: [{ term: "range(n)", meaning: "Repeats n times." }],
    hints: [
      "Concept Clue: The loop header has three parts: the keyword, the variable, and 'in range(n):'.",
      "Structure Guide:\n___ in range(n):\n    scoop(\"vanilla\") — fill the blank with the keyword and loop variable",
      "Guided Correction: Start with the keyword 'for' then pick a loop variable name like i or count."
    ],
    starterCode: '# n = how many scoops?\n___ in range(n):\n    scoop("vanilla")',
    solution: 'for i in range(n):\n    scoop("vanilla")',
    variables: ["n"],
    base: {},
    tests: [
      { environment: { n: 2 }, want: ["scoop(vanilla)", "scoop(vanilla)"], label: "n = 2" },
      { environment: { n: 4 }, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)"], label: "n = 4" },
      { environment: { n: 1 }, want: ["scoop(vanilla)"], label: "n = 1" }
    ],
    teacherExplanation: "Fill-in-the-blank: student writes only the missing 'for i' part of the loop header.",
    commonMistakes: ["Writing 'for' but not 'in'", "Adding colon when not needed yet"],
    studentReflection: "I can write a for loop header that uses a variable."
  },
  /* Ex 10: Fill in the blank — topping function argument */
  {
    id: 10,
    tier: "basic",
    title: "Exercise 10: Fill In — Loop Then Topping",
    storyProblem: "The loop is done. Add the topping command after it — what topping goes inside the quotes?",
    concept: "Fill in the blank — topping()",
    learnFirst: {
      problem: "The loop serves scoops, then one topping runs once.",
      knownInfo: "topping() needs the topping name in quotes.",
      pythonQuestion: "What goes inside topping(\"___\")?",
      whyPath: "After the loop at the left edge.",
      action: "Fill in the topping name inside the quotes.",
      learned: "topping() adds a finish after the loop."
    },
    vocabulary: [{ term: "topping()", meaning: "Adds a topping to the sundae." }],
    hints: [
      "Concept Clue: topping() goes after the loop, at the left edge.",
      "Structure Guide:\nThe loop is correct — add the topping command at the left edge after it.",
      "Guided Correction: topping() needs the topping name in quotes — what topping does the story say?"
    ],
    starterCode: 'for i in range(2):\n    scoop("vanilla")\ntopping("___")',
    solution: 'for i in range(2):\n    scoop("vanilla")\ntopping("sprinkles")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "topping(sprinkles)"], label: "2 scoops + sprinkles" }],
    teacherExplanation: "Fill-in-the-blank: only 'sprinkles' is missing from the topping.",
    commonMistakes: ["Forgetting quotes", "Misspelling sprinkles"],
    studentReflection: "I can finish a loop with a topping command."
  },

  /* ============================ DEBUG (11–15) ========================== */
  {
    id: 11,
    tier: "debug",
    title: "Exercise 11: Missing Colon",
    storyProblem: "The for loop line is missing something at the end. Every for line needs a symbol to open the block — what is it?",
    concept: "Fix missing colon",
    learnFirst: {
      problem: "The loop line has no colon.",
      knownInfo: "for lines end with :.",
      pythonQuestion: "What ends the for line?",
      whyPath: "The colon opens the block.",
      action: "Add the symbol that ends every for line.",
      learned: "Every for line ends with a colon."
    },
    vocabulary: [{ term: ":", meaning: "Starts the indented block." }],
    hints: [
      "Concept Clue: Every for line needs a colon at the end to open the block.",
      "Structure Guide:\nfor i in range(3)___ — what symbol is missing at the end?",
      "Guided Correction: Add : at the end of the for line."
    ],
    starterCode: '# Bug: missing colon\nfor i in range(3)\n    scoop("vanilla")',
    solution: 'for i in range(3):\n    scoop("vanilla")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)"], label: "3 scoops" }],
    teacherExplanation: "Debug a missing colon.",
    commonMistakes: ["Adding a semicolon", "Removing indentation"],
    studentReflection: "I remember for lines end with a colon."
  },
  {
    id: 12,
    tier: "debug",
    title: "Exercise 12: Missing Indentation",
    storyProblem: "The scoop is at the left edge, so Python thinks it runs after the loop instead of inside it. Make it a proper loop body.",
    concept: "Fix indentation",
    learnFirst: {
      problem: "The loop body is at the left edge.",
      knownInfo: "Indented lines belong to the loop.",
      pythonQuestion: "Where should scoop sit?",
      whyPath: "Under the for line, indented by 4 spaces.",
      action: "Add spaces before the scoop to move it inside the loop.",
      learned: "Indentation defines the loop body."
    },
    vocabulary: [{ term: "indent", meaning: "Spaces at line start that show block membership." }],
    hints: [
      "Concept Clue: scoop must be inside the loop.",
      "Structure Guide:\nThe for line is correct — the scoop needs to be indented under it.",
      "Guided Correction: Add 4 spaces before scoop."
    ],
    starterCode: '# Bug: scoop is outside the loop\nfor i in range(3):\nscoop("vanilla")',
    solution: 'for i in range(3):\n    scoop("vanilla")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)"], label: "3 scoops" }],
    teacherExplanation: "Debug missing indentation.",
    commonMistakes: ["Indenting the for line instead", "Removing the colon"],
    studentReflection: "I can fix loop indentation."
  },
  {
    id: 13,
    tier: "debug",
    title: "Exercise 13: Wrong Scoop Count",
    storyProblem: "Bear ordered 3 scoops but the code only loops 2 times. Fix the count so the loop runs the right number of times.",
    concept: "Fix range count",
    learnFirst: {
      problem: "The loop repeats too few times.",
      knownInfo: "range(3) repeats 3 times.",
      pythonQuestion: "Which number gives 3 repeats?",
      whyPath: "range(3) counts 0,1,2.",
      action: "Change the number in range() to match Bear's order.",
      learned: "The number in range is the repeat count."
    },
    vocabulary: [{ term: "range(3)", meaning: "Repeat 3 times." }],
    hints: [
      "Concept Clue: Bear wants more scoops than range(2) gives — match the count.",
      "Structure Guide:\nfor i in range(___):\n    scoop(\"vanilla\") — change the number to match the order.",
      "Guided Correction: The number in range() should match how many scoops Bear ordered."
    ],
    starterCode: '# Bug: only 2 scoops\nfor i in range(2):\n    scoop("vanilla")',
    solution: 'for i in range(3):\n    scoop("vanilla")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)"], label: "3 scoops" }],
    teacherExplanation: "Debug a wrong range count.",
    commonMistakes: ["Changing the flavor", "Adding extra scoop lines"],
    studentReflection: "I can fix how many times a loop repeats."
  },
  {
    id: 14,
    tier: "debug",
    title: "Exercise 14: Quotes Around the Variable",
    storyProblem: "scoop(\"flavor\") serves the literal word 'flavor', not the value inside the box. Fix the command so it uses the variable properly.",
    concept: "Fix quoted variable",
    learnFirst: {
      problem: "The command uses a quoted variable name.",
      knownInfo: "Quotes mean text; no quotes means the variable.",
      pythonQuestion: "Should flavor have quotes?",
      whyPath: "No quotes reads the box value.",
      action: "Fix the scoop command so it reads the variable value instead of the word.",
      learned: "Variables go inside brackets without quotes."
    },
    vocabulary: [{ term: "variable", meaning: "A named box holding a value." }],
    hints: [
      "Concept Clue: Remove the quotes around flavor.",
      "Structure Guide:\nKeep the variable assignment — just remove quotes from scoop().",
      "Guided Correction: scoop(flavor), not scoop(\"flavor\")."
    ],
    starterCode: '# Bug: quoted variable\nflavor = "mango"\nfor i in range(2):\n    scoop("flavor")',
    solution: 'flavor = "mango"\nfor i in range(2):\n    scoop(flavor)',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(mango)", "scoop(mango)"], label: "2 mango scoops" }],
    teacherExplanation: "Debug quotes around a variable name.",
    commonMistakes: ["Removing quotes from mango", "Changing the count"],
    studentReflection: "I know variables in commands have no quotes."
  },
  {
    id: 15,
    tier: "debug",
    title: "Exercise 15: Wrong Loop Keyword",
    storyProblem: "The loop header has a wrong keyword between the loop variable and range. Fix it with the correct word.",
    concept: "Fix for ... in",
    learnFirst: {
      problem: "The loop keyword is misspelled.",
      knownInfo: "A for loop is written 'for x in ...'.",
      pythonQuestion: "Which word joins the loop variable and range?",
      whyPath: "The word is 'in'.",
      action: "Replace the wrong keyword with the correct one.",
      learned: "for loops use the keyword in."
    },
    vocabulary: [{ term: "in", meaning: "The keyword linking the loop variable to range or a list." }],
    hints: [
      "Concept Clue: The keyword is 'in'.",
      "Structure Guide:\nfor i ___ range(3): — fix the wrong keyword between i and range.",
      "Guided Correction: Change on to in."
    ],
    starterCode: '# Bug: wrong keyword\nfor i on range(3):\n    scoop("vanilla")',
    solution: 'for i in range(3):\n    scoop("vanilla")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)"], label: "3 scoops" }],
    teacherExplanation: "Debug a misspelled loop keyword.",
    commonMistakes: ["Changing range", "Removing the colon"],
    studentReflection: "I know for loops use the word in."
  },

  /* =========================== CHALLENGE (16–18) ======================= */
  {
    id: 16,
    tier: "challenge",
    title: "Exercise 16: Five Sundaes",
    storyProblem: "Write a loop from scratch to serve 5 chocolate scoops. No starter code — build it yourself.",
    concept: "for loop from scratch",
    learnFirst: {
      problem: "Repeat 5 times.",
      knownInfo: "for i in range(n): repeats n times.",
      pythonQuestion: "What number goes in range?",
      whyPath: "range(5) repeats 5 times.",
      action: "Write the for loop and indented scoop.",
      learned: "I can write a loop from scratch."
    },
    vocabulary: [{ term: "range(5)", meaning: "Repeat 5 times." }],
    hints: [
      "Concept Clue: Match the range count to the number of scoops.",
      "Structure Guide:\nfor ... in range(___): with scoop(...) indented — fill the count and flavor.",
      "Guided Correction: Indent the scoop."
    ],
    starterCode: '# Your turn: 5 chocolate scoops\n',
    solution: 'for i in range(5):\n    scoop("chocolate")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(chocolate)", "scoop(chocolate)", "scoop(chocolate)", "scoop(chocolate)", "scoop(chocolate)"], label: "5 chocolate scoops" }],
    teacherExplanation: "Independent loop construction.",
    commonMistakes: ["Wrong count", "Missing indentation"],
    studentReflection: "I can build a loop without a scaffold."
  },
  {
    id: 17,
    tier: "challenge",
    title: "Exercise 17: Loop with a Variable Count",
    storyProblem: "Write a program that uses two variables: one for the flavor and one for the count. Then loop using the count variable and scoop using the flavor variable.",
    concept: "Variable count + variable flavor",
    learnFirst: {
      problem: "Use two variables in a loop.",
      knownInfo: "range(count) uses a variable; scoop(flavor) uses another.",
      pythonQuestion: "How many repeats does range(count) give?",
      whyPath: "count is 4, so 4 repeats.",
      action: "Assign both, then loop.",
      learned: "Variables can control both the count and the flavor."
    },
    vocabulary: [{ term: "variable", meaning: "A named box holding a value." }],
    hints: [
      "Concept Clue: range(count) and scoop(flavor).",
      "Structure Guide:\nAssign flavor and count, then for ... in range(count): with scoop(flavor) indented.",
      "Guided Correction: No quotes around count or flavor."
    ],
    starterCode: '# Your turn: 4 strawberry scoops\n',
    solution: 'flavor = "strawberry"\ncount = 4\nfor i in range(count):\n    scoop(flavor)',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(strawberry)", "scoop(strawberry)", "scoop(strawberry)", "scoop(strawberry)"], label: "4 strawberry scoops" }],
    teacherExplanation: "Combine variable count and variable argument.",
    commonMistakes: ["Quoting flavor/count", "Wrong count"],
    studentReflection: "I can use variables for both loop count and flavor."
  },
  {
    id: 18,
    tier: "challenge",
    title: "Exercise 18: Scoop and Sauce",
    storyProblem: "Write a loop that serves 3 vanilla scoops, then after the loop pour chocolate sauce once. The sauce command must not be indented.",
    concept: "Loop then sauce",
    learnFirst: {
      problem: "Repeat scoops and finish with sauce.",
      knownInfo: "sauce(\"...\") runs once when un-indented.",
      pythonQuestion: "Where does sauce go?",
      whyPath: "After the loop at the left edge.",
      action: "Write the loop for scoops, then the sauce command after it.",
      learned: "Finish a loop with a single command."
    },
    vocabulary: [{ term: "sauce()", meaning: "Pours sauce over the sundae." }],
    hints: [
      "Concept Clue: sauce is not indented.",
      "Structure Guide:\nfor ... in range(3): with scoop(\"vanilla\") indented, then sauce(...) at left edge.",
      "Guided Correction: Put sauce at the left edge."
    ],
    starterCode: '# Your turn: 3 vanilla scoops, then chocolate sauce\n',
    solution: 'for i in range(3):\n    scoop("vanilla")\nsauce("chocolate")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)", "sauce(chocolate)"], label: "3 scoops + sauce" }],
    teacherExplanation: "Combine a loop with a finishing command.",
    commonMistakes: ["Indenting sauce", "Wrong order"],
    studentReflection: "I can finish a loop with a sauce."
  },

  /* ============================ ADVANCED (19–20) ======================= */
  {
    id: 19,
    tier: "advanced",
    title: "Exercise 19: Bear's Order",
    storyProblem: "Read the comments to build the program: line 1 says loop 3 times and serve vanilla, line 2 says after the loop serve mango.",
    concept: "Comment-guided loop",
    learnFirst: {
      problem: "Build the order from a comment plan.",
      knownInfo: "Loop for repeated scoops; one scoop after.",
      pythonQuestion: "What runs once?",
      whyPath: "The mango scoop is outside the loop.",
      action: "Follow the comments.",
      learned: "I can translate a plan into a loop plus a single command."
    },
    vocabulary: [{ term: "comment", meaning: "A note starting with #; Python ignores it." }],
    hints: [
      "Concept Clue: The comments give the order.",
      "Structure Guide:\n# 3 vanilla in a loop, then 1 mango",
      "Guided Correction: Mango is not indented."
    ],
    starterCode: "# Bear's order:\n# 1) loop 3 times and serve vanilla\n# 2) after the loop, serve mango",
    solution: 'for i in range(3):\n    scoop("vanilla")\nscoop("mango")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(vanilla)", "scoop(vanilla)", "scoop(vanilla)", "scoop(mango)"], label: "3 vanilla + 1 mango" }],
    teacherExplanation: "Advanced: build a loop plus a post-loop command from comments only.",
    commonMistakes: ["Indenting the mango", "Wrong loop count"],
    studentReflection: "I can follow a comment plan for a loop order."
  },
  {
    id: 20,
    tier: "advanced",
    title: "Exercise 20: Party Sundae",
    storyProblem: "Finale — follow the comments to build the full sundae: loop for scoops, then add topping, then pour sauce.",
    concept: "Loop + topping + sauce composition",
    learnFirst: {
      problem: "Compose a full sundae from a plan.",
      knownInfo: "Loop for scoops; topping and sauce run once.",
      pythonQuestion: "Which lines repeat?",
      whyPath: "Only the indented scoop repeats.",
      action: "Follow the comments.",
      learned: "I can compose a full sundae with a loop and finishing commands."
    },
    vocabulary: [{ term: "composition", meaning: "Combining repeated and single commands into one program." }],
    hints: [
      "Concept Clue: Follow the comments in order.",
      "Structure Guide:\n# loop 4 chocolate, then topping, then sauce",
      "Guided Correction: topping and sauce are at the left edge."
    ],
    starterCode: "# Party sundae:\n# 1) loop 4 times and serve chocolate\n# 2) add sprinkles topping\n# 3) pour caramel sauce",
    solution: 'for i in range(4):\n    scoop("chocolate")\ntopping("sprinkles")\nsauce("caramel")',
    variables: [],
    base: {},
    tests: [{ environment: {}, want: ["scoop(chocolate)", "scoop(chocolate)", "scoop(chocolate)", "scoop(chocolate)", "topping(sprinkles)", "sauce(caramel)"], label: "party sundae" }],
    teacherExplanation: "Final advanced task: compose a loop with two finishing commands from comments.",
    commonMistakes: ["Indenting topping/sauce", "Wrong scoop count"],
    studentReflection: "I can build a complete sundae with a loop and finishing commands."
  }
];