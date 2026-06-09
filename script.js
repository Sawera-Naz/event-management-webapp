let events = [
{
    name: "Web Development Workshop",
    date: "2026-07-15",
    description: "Learn HTML CSS and JavaScript"
},
{
    name: "Tech Conference",
    date: "2026-08-20",
    description: "Latest trends in technology"
},
{
    name: "Past Seminar",
    date: "2025-01-10",
    description: "Completed event example"
}
];

const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

function displayEvents(filteredEvents = events){

    eventList.innerHTML = "";

    filteredEvents.forEach((event,index)=>{

        const card = document.createElement("div");

        const today = new Date();
        const eventDate = new Date(event.date);

        card.classList.add("event-card");

        if(eventDate < today){
            card.classList.add("past");
        }
        else{
            card.classList.add("upcoming");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button class="delete-btn" onclick="deleteEvent(${index})">
            Delete
            </button>
        `;

        eventList.appendChild(card);
    });
}

function deleteEvent(index){
    events.splice(index,1);
    displayEvents();
}

eventForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name = document.getElementById("eventName").value;
    const date = document.getElementById("eventDate").value;
    const description =
    document.getElementById("eventDescription").value;

    if(name==="" || date==="" || description===""){
        warning.textContent="Please fill all fields!";
        return;
    }

    warning.textContent="";

    events.push({
        name:name,
        date:date,
        description:description
    });

    events.sort((a,b)=>
    new Date(a.date)-new Date(b.date));

    displayEvents();

    eventForm.reset();
});

searchInput.addEventListener("keyup",()=>{

    const value =
    searchInput.value.toLowerCase();

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(value) ||
        event.date.includes(value)
    );

    displayEvents(filtered);
});

displayEvents();