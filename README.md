# 🍎 Fruit Picker (If/Else If Practice)

A fun form-based exercise to practice `if/else if/else` conditional logic and checkbox/radio button handling.

## What It Does

A mini survey that asks "What's your most favourite fruit?" with three radio button options (Mango, Banana, Apple). There's also a consent checkbox ("I agree to share this info"). When you click Submit:

- It checks if the consent checkbox is ticked and gives feedback.
- It checks which fruit radio button is selected and tells you your favorite.
- If nothing is selected, it gently reminds you to pick one.

## What I Learned

- **`if/else if/else` Chains** — The core concept! Using multiple conditions to handle different user selections.
- **Radio Buttons (`.checked`)** — Checking which radio button in a group is selected using the `.checked` property.
- **Checkbox Validation** — Verifying whether a checkbox is ticked before proceeding.
- **Multiple DOM Updates** — Updating different `<p>` elements (`checkBtn` and `resultBtn`) independently based on different conditions.
- **`.onclick` with Anonymous Functions** — Attaching click handlers directly to button elements in JavaScript.

## What I Did Differently

- **Dual feedback system** — Instead of just one output, the page gives two separate pieces of feedback: one for the checkbox consent and one for the fruit selection. This exercises multiple `if` blocks in the same function.
- **Friendly validation messages** — Instead of generic "error" messages, I used personality-driven text like "Opps! you forgot to check the CheckBox" and "I think you forgot to choose your Fruit".
- **Real-world form pattern** — Combining a consent checkbox with radio button selection mirrors how real sign-up forms work.

## Tech Stack

- HTML (Radio buttons, Checkboxes, Forms)
- CSS
- JavaScript (`if/else if/else`, `.checked`, `.onclick`, DOM)

## How to Run

Just open `index.html` in any browser and try different combinations of selections!
