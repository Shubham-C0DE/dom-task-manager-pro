# DOM Task Manager Pro

## Project Overview

DOM Task Manager Pro is a task management application built using Vanilla JavaScript. The project demonstrates various DOM Manipulation techniques, Event Handling concepts, Browser Rendering concepts, and Local Storage functionality.

---

## Features

* Add New Task
* Edit Existing Task
* Delete Task
* Mark Task as Complete
* Search Tasks
* Filter Tasks by Category
* Dark / Light Theme Toggle
* Task Statistics Dashboard
* Local Storage Persistence
* Event Delegation
* Event Bubbling & Capturing Demo
* Attributes vs Properties Demo
* Browser Rendering Pipeline Visualization

---

# DOM Methods Used

### createElement()

Used to create new task cards dynamically.

### createTextNode()

Used in DOM Methods Demonstration section.

### appendChild()

Used to append text nodes and elements.

### append()

Used to append task cards to the DOM.

### prepend()

Used in DOM Methods Demo.

### before()

Used in DOM Methods Demo.

### after()

Used in DOM Methods Demo.

### replaceWith()

Used in DOM Methods Demo.

### remove()

Used to remove DOM elements.

---

# Attributes vs Properties

### Attribute

Attributes represent values defined in HTML.

Example:

```html
<input value="Initial Value">
```

```javascript
input.getAttribute("value");
```

Output:

```text
Initial Value
```

### Property

Properties represent the current state of the DOM element.

```javascript
input.value;
```

Output changes dynamically when the user updates the input field.

---

# Event Handling

The project uses addEventListener() for handling:

* Add Task
* Edit Task
* Delete Task
* Complete Task
* Theme Toggle
* Search
* Filter

---

# Event Delegation

Instead of attaching separate event listeners to every button, a single listener is attached to the task container.

Benefits:

* Better Performance
* Less Memory Usage
* Easier Dynamic DOM Handling

Example:

```javascript
taskContainer.addEventListener("click", (event) => {
    // Handle actions
});
```

---

# Event Bubbling

Event Bubbling occurs when an event starts from the target element and propagates upward through its ancestors.

Order:

```text
Child
Parent
Grandparent
```

---

# Event Capturing

Event Capturing occurs before bubbling and travels from parent to child.

Order:

```text
Grandparent
Parent
Child
```

---

# Browser Rendering Pipeline

The browser renders a webpage using the following steps:

```text
HTML
↓
Parsing
↓
Tokenization
↓
DOM Tree

CSS
↓
CSSOM Tree

DOM + CSSOM
↓
Render Tree
↓
Layout
↓
Paint
```

### DOM Tree

Represents the structure of HTML elements.

### CSSOM Tree

Represents the structure of CSS rules.

### Render Tree

Combines DOM and CSSOM to determine what appears on screen.

### Layout

Calculates position and size of elements.

### Paint

Draws pixels on the screen.

---

# Local Storage

Tasks are stored in Local Storage to preserve data after page refresh.

Methods Used:

```javascript
localStorage.setItem()
localStorage.getItem()
```

---

# Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Local Storage API

---

# Learning Outcomes

This project demonstrates:

* DOM Manipulation
* Dynamic Element Creation
* Event Handling
* Event Delegation
* Event Bubbling
* Event Capturing
* Attributes vs Properties
* Browser Rendering Pipeline
* Local Storage
* Responsive UI Design
