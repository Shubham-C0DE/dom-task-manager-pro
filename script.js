// ============================
// DOM ELEMENTS
// ============================

const taskInput =
document.getElementById(
    "taskInput"
);

const categorySelect =
document.getElementById(
    "categorySelect"
);

const addTaskBtn =
document.getElementById(
    "addTaskBtn"
);

const taskContainer =
document.getElementById(
    "taskContainer"
);

const searchInput =
document.getElementById(
    "searchInput"
);

const filterCategory =
document.getElementById(
    "filterCategory"
);

const totalTasks =
document.getElementById(
    "totalTasks"
);

const pendingTasks =
document.getElementById(
    "pendingTasks"
);

const completedTasks =
document.getElementById(
    "completedTasks"
);

const clearAllBtn =
document.getElementById(
    "clearAllBtn"
);

const themeToggle =
document.getElementById(
    "themeToggle"
);

// ============================
// STATE
// ============================

let tasks =
JSON.parse(
    localStorage.getItem(
        "tasks"
    )
) || [];

// ============================
// THEME PERSISTENCE
// ============================

const savedTheme =
localStorage.getItem(
    "theme"
);

if(savedTheme){

    document.body.setAttribute(
        "data-theme",
        savedTheme
    );

    themeToggle.textContent =
    savedTheme === "dark"
    ? "🌙 Dark Mode"
    : "☀️ Light Mode";
}

// ============================
// SAVE TASKS
// ============================

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

// ============================
// UPDATE STATS
// ============================

function updateStats(){

    totalTasks.textContent =
    tasks.length;

    const completed =
    tasks.filter(task =>
        task.status ===
        "completed"
    ).length;

    completedTasks.textContent =
    completed;

    pendingTasks.textContent =
    tasks.length - completed;
}

// ============================
// RENDER TASKS
// ============================

function renderTasks(
    filteredTasks = tasks
){

    taskContainer.innerHTML = "";

    const fragment =
    document.createDocumentFragment();

    filteredTasks.forEach(task=>{

        const taskCard =
        document.createElement(
            "div"
        );

        taskCard.classList.add(
            "task-card"
        );

        if(
            task.status ===
            "completed"
        ){
            taskCard.classList.add(
                "completed"
            );
        }

        // DATASET

        taskCard.dataset.id =
        task.id;

        taskCard.dataset.status =
        task.status;

        taskCard.dataset.category =
        task.category;

        // ATTRIBUTE

        taskCard.setAttribute(
            "data-id",
            task.id
        );

        taskCard.setAttribute(
            "data-status",
            task.status
        );

        taskCard.setAttribute(
            "data-category",
            task.category
        );

        taskCard.innerHTML = `
        
            <div class="task-header">

                <div>

                    <h3 class="task-title">
                        ${task.title}
                    </h3>

                    <p class="task-meta">
                        Category:
                        ${task.category}
                    </p>

                    <p class="task-meta">
                        Status:
                        ${task.status}
                    </p>

                </div>

            </div>

            <div class="task-actions">

                <button
                class="complete-btn">

                ${
                    task.status ===
                    "completed"
                    ? "Undo"
                    : "Complete"
                }

                </button>

                <button
                class="edit-btn">

                Edit

                </button>

                <button
                class="delete-btn">

                Delete

                </button>

            </div>

        `;

        fragment.appendChild(
            taskCard
        );

    });

    taskContainer.append(
        fragment
    );

    updateStats();
}

// ============================
// ADD TASK
// ============================

function addTask(){

    const title =
    taskInput.value.trim();

    const category =
    categorySelect.value;

    if(!title){

        alert(
            "Please enter task title"
        );

        return;
    }

    const task = {

        id:
        Date.now().toString(),

        title,

        category,

        status:
        "pending"
    };

    tasks.unshift(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
}

// ============================
// DELETE TASK
// ============================

function deleteTask(id){

    tasks =
    tasks.filter(task=>
        task.id !== id
    );

    saveTasks();

    renderTasks();
}

// ============================
// TOGGLE COMPLETE
// ============================

function toggleTask(id){

    tasks =
    tasks.map(task=>{

        if(
            task.id === id
        ){

            task.status =
            task.status ===
            "pending"
            ? "completed"
            : "pending";
        }

        return task;
    });

    saveTasks();

    renderTasks();
}

// ============================
// EDIT TASK
// ============================

function editTask(id){

    const task =
    tasks.find(task=>
        task.id === id
    );

    if(!task) return;

    const updatedTitle =
    prompt(
        "Edit Task",
        task.title
    );

    if(
        !updatedTitle ||
        !updatedTitle.trim()
    ){
        return;
    }

    task.title =
    updatedTitle.trim();

    saveTasks();

    renderTasks();
}

// ============================
// INITIAL LOAD
// ============================

renderTasks();










// ============================
// THEME TOGGLE
// ============================

themeToggle.addEventListener(
    "click",
    () => {

        const body =
        document.body;

        const currentTheme =
        body.dataset.theme;

        if(
            currentTheme ===
            "dark"
        ){

            body.setAttribute(
                "data-theme",
                "light"
            );

            localStorage.setItem(
                "theme",
                "light"
            );

            themeToggle.textContent =
            "☀️ Light Mode";

        }else{

            body.setAttribute(
                "data-theme",
                "dark"
            );

            localStorage.setItem(
                "theme",
                "dark"
            );

            themeToggle.textContent =
            "🌙 Dark Mode";
        }

    }
);

// ============================
// SEARCH + FILTER
// ============================

function applyFilters(){

    const searchValue =
    searchInput.value
    .toLowerCase();

    const selectedCategory =
    filterCategory.value;

    const filteredTasks =
    tasks.filter(task=>{

        const searchMatch =
        task.title
        .toLowerCase()
        .includes(searchValue);

        const categoryMatch =
        selectedCategory ===
        "All"
        ||
        task.category ===
        selectedCategory;

        return (
            searchMatch &&
            categoryMatch
        );
    });

    renderTasks(
        filteredTasks
    );
}

// ============================
// CLEAR ALL TASKS
// ============================

function clearAllTasks(){

    const confirmDelete =
    confirm(
        "Delete all tasks?"
    );

    if(
        !confirmDelete
    ){
        return;
    }

    tasks = [];

    saveTasks();

    renderTasks();
}

// ============================
// EVENT DELEGATION
// ============================

taskContainer.addEventListener(
    "click",
    (e)=>{

        const taskCard =
        e.target.closest(
            ".task-card"
        );

        if(
            !taskCard
        ){
            return;
        }

        const taskId =
        taskCard.dataset.id;

        if(
            e.target.classList.contains(
                "delete-btn"
            )
        ){

            deleteTask(
                taskId
            );
        }

        if(
            e.target.classList.contains(
                "edit-btn"
            )
        ){

            editTask(
                taskId
            );
        }

        if(
            e.target.classList.contains(
                "complete-btn"
            )
        ){

            toggleTask(
                taskId
            );
        }

    }
);

// ============================
// ATTRIBUTES VS PROPERTIES
// ============================

const demoInput =
document.getElementById(
    "demoInput"
);

const checkAttrBtn =
document.getElementById(
    "checkAttrBtn"
);

const attributeOutput =
document.getElementById(
    "attributeOutput"
);

checkAttrBtn.addEventListener(
    "click",
    ()=>{

        const propertyValue =
        demoInput.value;

        const attributeValue =
        demoInput.getAttribute(
            "value"
        );

        attributeOutput.innerHTML =
        `
        <p>
        <strong>
        Property:
        </strong>
        ${propertyValue}
        </p>

        <br>

        <p>
        <strong>
        Attribute:
        </strong>
        ${attributeValue}
        </p>

        <br>

        <p>
        Property changes dynamically,
        Attribute remains original.
        </p>
        `;
    }
);

// ============================
// DOM METHODS DEMO
// ============================

const domDemoBtn =
document.getElementById(
    "domDemoBtn"
);

const domDemo =
document.getElementById(
    "domDemo"
);

domDemoBtn.addEventListener(
    "click",
    ()=>{

        domDemo.innerHTML = "";

        // createElement

        const first =
        document.createElement(
            "div"
        );

        // createTextNode

        const textNode =
        document.createTextNode(
            "Created using createTextNode()"
        );

        // appendChild

        first.appendChild(
            textNode
        );

        // append

        domDemo.append(
            first
        );

        const second =
        document.createElement(
            "div"
        );

        second.textContent =
        "Added using after()";

        first.after(
            second
        );

        const third =
        document.createElement(
            "div"
        );

        third.textContent =
        "Added using prepend()";

        domDemo.prepend(
            third
        );

        const replacement =
        document.createElement(
            "div"
        );

        replacement.textContent =
        "Added using replaceWith()";

        second.replaceWith(
            replacement
        );

        const beforeElement =
        document.createElement(
            "div"
        );

        beforeElement.textContent =
        "Added using before()";

        replacement.before(
            beforeElement
        );

        setTimeout(()=>{

            beforeElement.remove();

        },3000);

    }
);

// ============================
// EVENT BUBBLING
// EVENT CAPTURING
// ============================

const grandparent =
document.querySelector(
    ".grandparent"
);

const parent =
document.querySelector(
    ".parent"
);

const childBtn =
document.getElementById(
    "childBtn"
);

const eventLog =
document.getElementById(
    "eventLog"
);

function logEvent(message){

    const item =
    document.createElement(
        "p"
    );

    item.textContent =
    message;

    eventLog.prepend(
        item
    );
}

// Capturing

grandparent.addEventListener(
    "click",
    ()=>{

        logEvent(
            "Capturing → Grandparent"
        );

    },
    true
);

parent.addEventListener(
    "click",
    ()=>{

        logEvent(
            "Capturing → Parent"
        );

    },
    true
);

childBtn.addEventListener(
    "click",
    ()=>{

        logEvent(
            "Capturing → Child"
        );

    },
    true
);

// Bubbling

grandparent.addEventListener(
    "click",
    ()=>{

        logEvent(
            "Bubbling → Grandparent"
        );

    }
);

parent.addEventListener(
    "click",
    ()=>{

        logEvent(
            "Bubbling → Parent"
        );

    }
);

childBtn.addEventListener(
    "click",
    ()=>{

        logEvent(
            "Bubbling → Child"
        );

    }
);

// ============================
// EVENT LISTENERS
// ============================

addTaskBtn.addEventListener(
    "click",
    addTask
);

searchInput.addEventListener(
    "input",
    applyFilters
);

filterCategory.addEventListener(
    "change",
    applyFilters
);

clearAllBtn.addEventListener(
    "click",
    clearAllTasks
);

taskInput.addEventListener(
    "keydown",
    (e)=>{

        if(
            e.key ===
            "Enter"
        ){

            addTask();
        }

    }
);