# Shadow Toolkit

A lightweight JavaScript toolkit for intercepting Shadow DOM creation and performing deep queries across nested Shadow DOM trees.

## Overview

Modern web applications use Web Components and Shadow DOM to encapsulate UI elements. While this improves modularity, it also makes querying elements more difficult because standard DOM APIs cannot automatically traverse Shadow Roots.

This project demonstrates:

- Shadow DOM interception
- Deep traversal across Shadow Roots
- Web Components
- Modular JavaScript architecture

---

## Features

- Intercepts `Element.prototype.attachShadow()`
- Forces Shadow DOM to be created in **open** mode for debugging
- Searches through nested Shadow DOM trees
- Modular ES6 JavaScript implementation
- Easy to extend for testing and debugging

---

## Project Structure

```
shadow-toolkit/
│
├── index.html
├── styles.css
│
├── src/
│   ├── shadowLayer.js
│   ├── queryDeep.js
│   └── main.js
│
└── components/
    ├── demo-component.js
    └── widget.js
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/shadow-toolkit.git
```

or simply download the project.

---

## Running the Project

### Option 1 (Recommended)

Using VS Code Live Server.

Open the project folder and select:

```
Right Click → Open with Live Server
```

---

### Option 2

Using Node.js

```bash
npx serve .
```

Open

```
http://localhost:3000
```

---

### Option 3

Using Python

```bash
python -m http.server 5500
```

Open

```
http://localhost:5500
```

---

## Components

### shadowLayer.js

Responsible for intercepting the browser's native `attachShadow()` method.

Responsibilities:

- Stores original browser implementation
- Enables interception
- Restores original implementation
- Forces Shadow DOM into open mode

---

### queryDeep.js

Recursively searches through:

- Document
- Shadow Roots
- Nested Shadow Roots

Returns all elements matching a CSS selector.

Example:

```javascript
const nodes = queryDeep(".target");
```

---

### main.js

Application entry point.

Responsibilities:

- Enables interception
- Registers click events
- Executes deep queries
- Displays results

---

### demo-component.js

Creates a sample Web Component containing:

```
Shadow Root
    └── Shadow A
```

---

### widget.js

Creates another sample component.

```
Shadow Root
    └── Shadow B
```

---

## How It Works

1. Browser loads `main.js`
2. `ShadowLayer.enable()` overrides `attachShadow()`
3. Components create Shadow Roots
4. Clicking **Scan** executes:

```
queryDeep(".target")
```

5. Results are displayed on the page and logged in the browser console.

---

## Example Output

```
ShadowLayer enabled

[ShadowLayer] intercepted: DEMO-COMPONENT

[ShadowLayer] intercepted: WIDGET-BOX

Found: 2
```

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Web Components
- Shadow DOM API

---

## Learning Objectives

This project demonstrates:

- Prototype interception
- Shadow DOM fundamentals
- Recursive DOM traversal
- Modular JavaScript architecture
- Web Components

---

## Future Improvements

- Visual Shadow DOM inspector
- MutationObserver integration
- Nested Shadow Root visualization
- Chrome DevTools-style interface
- Performance optimization
- React and Vue support

---

## License

This project is provided for educational and debugging purposes.

---

## Author

**P N V Hari Surya Prakash Reddy**

B.Tech Computer Science & Engineering

Lovely Professional University
