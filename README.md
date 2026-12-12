# DOM Todo-List

A responsive, interactive Todo-List web application built with vanilla HTML, CSS, and JavaScript. It supports adding tasks, marking tasks as completed, deleting tasks, drag-and-drop reordering, and persistent storage using `localStorage`.

## Project Structure

```text
DOM_Todo_list/
├── index.html
├── styles.css
├── app.js
├── README.md
└── .gitignore
```

## Features

- **Add Tasks:** Add new tasks by clicking the Add button or pressing the Enter key, with validation to prevent empty entries.
- **Task Completion:** Toggle task completion via checkboxes with strikethrough styling.
- **Delete Tasks:** Remove individual tasks from the list.
- **Drag-and-Drop Reordering:** Drag and drop task items to rearrange their order dynamically.
- **Persistent Storage:** Automatically saves and loads tasks from the browser's `localStorage`.
- **Responsive Design:** Adapts across desktop, tablet (`<= 768px`), and mobile (`<= 480px`) viewports.

## Prerequisites

- A modern web browser (Chrome, Firefox, Edge, or Safari)
- Git (for cloning the repository)

## Getting Started

1. Clone the repository:

   ```bash
   git clone git@github.com:siva1501/DOM_Todo_List.git
   ```

2. Navigate into the project directory:

   ```bash
   cd DOM_Todo_List
   ```

3. Run the application:
   - Open `index.html` directly in your browser, or
   - Launch it using the Live Server extension in Visual Studio Code.