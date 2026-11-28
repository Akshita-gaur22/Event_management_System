# Event Management System

A beginner-friendly web project for keeping track of events such as college
fests, workshops, and meetings. Each event has a name, a date, and a venue.

## Project Overview

The Event Management System has two main sections. The **Add an Event**
section contains a form for entering event details. The **Event List**
section displays the saved events and has a **Delete** button for each one.

The project uses HTML, CSS, and JavaScript. It runs directly in a web browser
and uses the browser's local storage to save events.

## Features

- **Add events:** Enter an event name, select a date, and enter a venue.
- **View events:** See all your saved events in one list.
- **Delete events:** Remove an individual event using its Delete button.
- **Required fields:** Fill in all three fields before adding an event.
- **Save events locally:** Saved events appear again when you refresh
  the page in the same browser.

## Project Files

| File | Purpose |
| --- | --- |
| `index.html` | Contains the page heading, event form, and event list. |
| `style.css` | Controls the colors, spacing, alignment, and button styles. |
| `script.js` | Adds, displays, deletes, and saves events. |

## How to Run the Project

1. On GitHub, click **Code → Download ZIP**.
2. Extract the ZIP file.
3. Open the extracted folder and double-click `index.html`.
4. The project opens in your web browser. No installation is required.

## Example

Try adding an event with these details:

| Field | Example |
| --- | --- |
| Event Name | College Fest |
| Date | 15 December 2026 |
| Venue | College Auditorium |

Click **Add Event** and check that it appears in the **Event List**. Refresh
the page to check that it is still there. Click **Delete** to remove it.

## How the Data Is Saved

JavaScript saves the list of events using `localStorage`. When you open
the page again, it reads the saved list and displays it. The data stays
in the browser you used, so it does not automatically appear on another
browser or device.

## Concepts Used

- HTML forms, labels, and input fields
- CSS styling and layout
- JavaScript arrays, loops, and functions
- Button and form events
- Browser local storage