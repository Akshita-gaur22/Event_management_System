const form = document.getElementById("event-form");
const nameInput = document.getElementById("event-name");
const dateInput = document.getElementById("event-date");
const venueInput = document.getElementById("event-venue");
const eventList = document.getElementById("event-list");
const emptyMessage = document.getElementById("empty-message");

const storageKey = "event-management-events";
const savedEvents = localStorage.getItem(storageKey);
const events = savedEvents ? JSON.parse(savedEvents) : [];

// Show all events in the list.
function showEvents() {
    eventList.textContent = "";
    emptyMessage.hidden = events.length > 0;

    for (let i = 0; i < events.length; i++) {
        const event = events[i];

        const listItem = document.createElement("li");
        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = event.name;

        const dateAndVenue = document.createElement("p");
        dateAndVenue.textContent = event.date + " | " + event.venue;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete " + event.name);

        deleteButton.addEventListener("click", function () {
            events.splice(i, 1);
            saveEvents();
            showEvents();
        });

        details.append(name, dateAndVenue);
        listItem.append(details, deleteButton);
        eventList.append(listItem);
    }
}

function saveEvents() {
    localStorage.setItem(storageKey, JSON.stringify(events));
}

// Add an event when the form is submitted.
form.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();

    const name = nameInput.value.trim();
    const date = dateInput.value;
    const venue = venueInput.value.trim();

    if (name === "" || date === "" || venue === "") {
        alert("Please enter the event name, date, and venue.");
        return;
    }

    events.push({ name: name, date: date, venue: venue });
    saveEvents();
    showEvents();

    form.reset();
    nameInput.focus();
});

// Show saved events when the page opens.
showEvents();