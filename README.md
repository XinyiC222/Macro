# Macro
A simple stylish modern calculator with light/dark mode. It can do simple calculations and store up to 3 previous calculations. It accepts keyboard inputs. The app can be used to do fast calculations with many basic functions including multiplying, dividing, subtract and add.

# Features
- live answer preview
- no overflowing text
- keyboard input
- last 3 calculations as history
- % as percent
- light/dark theme
- can carry on from answer or start new sum(after =)

# planned features(coming soon)
- vibration
- keep screen awake
- custom colors

# Tech Stack
- HTML
- CSS
- vanilla Javascript
- localStorage for the theme

# planned stack
- Clipboard API
- Vibration
- Wake Lock APIs

# How it was made/problems fixed
- display text wrapped and spilled over the answer, fixed it with `nowrap`, overflow scrolling and ```minmax(0, 1fr)```
- digits joined with spaces(eval saw `1 2` instead of `12`
- `x` isn't multiplication in Javascript, so it become `*`

# How to run it
- Clone the repo, then open `index.html` in a browser, or use the VS Code Live Server extension
- do not need to install or build anything

# Demo Link
[xinyic222.github.io/Macro/](xinyic222.github.io/Macro/)

# Screenshots

# AI disclosure
- AI was used to debug, and help me understand new concepts as I learned. It suggested features that would be beneficial to the users and to the creator who is learning while creating.

# Credits
- I followed this [tutorial](https://dev.to/karankumardev/create-a-simple-calculator-using-vanilla-javascript-step-by-step-2fpa) to get started on this project and the style of this is heavily inspired by it.
- Thank you Hack Club for supporting this project
