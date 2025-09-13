// Thought of the day 

async function getQuote() {
    let today = new Date().toISOString().split("T")[0];
    let storedData = JSON.parse(localStorage.getItem("quoteOfTheDay"));

    if (storedData && storedData.date === today) {

        document.getElementById("thought-text").innerText = `"${storedData.quote}"`;
        document.getElementById("thought-author").innerText = `— ${storedData.author}`;
        return;
    }
    let quote = document.getElementById("thought-text");
    let author = document.getElementById("thought-author");
    let response = await fetch("https://dummyjson.com/quotes/random"
    );

    let data = await response.json();

    author.innerText = `---${data.author}`;

    quote.innerText = `" ${data.quote} "`;

    localStorage.setItem("quoteOfTheDay", JSON.stringify({
        date: today,
        quote: data.quote,
        author: data.author

    }));

}
getQuote();

//weather 

const apiKey = "1ca6871806510f3faa67abde869700be";
const cityInput = document.getElementById("cityName");
const saveCityBtn = document.getElementById("saveCity");

async function getWeather(city) {
    try {
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);

        let data = await response.json();

        document.getElementById("temp").innerText = `${Math.round(data.main.temp)}°C`;
        document.getElementById("city").innerText = data.name;


        let iconCode = data.weather[0].icon;
        document.getElementById("weather-icon").src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    } catch (error) {
        console.error("Weather fetch error", error)
    }
}

saveCityBtn.addEventListener("click", () => {
    let city = cityInput.value.trim();
    if (city) {
        localStorage.setItem("savedCity", city);
        getWeather(city);
        cityInput.value = "";
    }

});
window.addEventListener("DOMContentLoaded", () => {
    let savedCity = localStorage.getItem("savedCity");
    if (savedCity) {
        getWeather(savedCity);
    }
})


//notes

const noteTitle = document.getElementById("note-title");
const noteContent = document.getElementById("note-content");
const addNoteBtn = document.getElementById("add-note");
const notesList = document.getElementById("notes-list");

function loadNotes() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notesList.innerHTML = "";

    notes.forEach((note, index) => {
        let noteCard = document.createElement("div");
        noteCard.classList.add("note-card");

        noteCard.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button class="delete-note" onclick="deleteNote(${index})">Delete</button>
        `;
        notesList.appendChild(noteCard);
    });
}
function addNote() {
    let title = noteTitle.value.trim();
    let content = noteContent.value.trim();

    if (!title || !content) {
        alert("Please fill in both title and content!");
        return;
    }

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push({ title, content });
    localStorage.setItem("notes", JSON.stringify(notes));

    noteTitle.value = "";
    noteContent.value = "";

    loadNotes();
}

function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
}

addNoteBtn.addEventListener("click", addNote);
window.addEventListener("DOMContentLoaded", loadNotes);

//ToDo

let todoInput = document.getElementById("todo-input");
let todoButton = document.getElementById("todo-button");
let todoList = document.getElementById("todo-list");

window.addEventListener("DOMContentLoaded", loadTodos);

todoButton.addEventListener("click", () => {
    let newItem = todoInput.value.trim();
    if (!newItem) {
        alert("PLease enter task")
        return;
    }
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.push(newItem);
    localStorage.setItem("todos", JSON.stringify(todos));

    addTodoToDOM(newItem);
    todoInput.value = "";
});

function addTodoToDOM(task) {

    let div = document.createElement("div");
    div.className = "todo-item";
    div.textContent = task;

    let delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.className = "delete-btn";
    delBtn.onclick = ()=>deleteTodo(task);
    div.appendChild(delBtn);
    todoList.appendChild(div);
}

function deleteTodo(task){
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos = todos.filter(t => t !== task);
    localStorage.setItem("todos", JSON.stringify(todos));
    loadTodos();
}

function loadTodos() {
    todoList.innerHTML = "";
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.forEach(task => addTodoToDOM(task));
}
