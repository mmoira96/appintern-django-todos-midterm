async function showList() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10");
  if (!response.ok) {
    throw new Error("Network was not responding...");
  }

  const task = await response.json();
  const list = document.querySelector("#todo-list");
  const myForm = document.getElementById("todo-form");

  myForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    let title = document.getElementById("title").value;

    let res;
    try {
      res = await fetch("https://jsonplaceholder.typicode.com/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title, completed: false, userId: 1 })
      });
      res = await res.json();
    } catch {
      res = { id: Date.now(), title: title, completed: false };
    }

    let createdListItem = document.createElement("div");
    let createdPar = document.createElement("p");

    createdPar.innerHTML = `${res.title}`;
    createdListItem.appendChild(createdPar);
    createdListItem.dataset.id = res.id;

    list.appendChild(createdListItem);

    createdListItem.addEventListener("click", function () {
      createdListItem.classList.toggle("done");
    });

    createdListItem.ondblclick = async function () {
      try {
        await fetch(`https://jsonplaceholder.typicode.com/todos/${res.id}`, {
          method: "DELETE"
        });
      } catch {}

      createdListItem.remove();
    };

    document.getElementById("title").value = "";
  });

  for (let i = 0; i < task.length; i++) {
    let listItem = document.createElement("div");
    let par = document.createElement("p");

    par.innerHTML = `${task[i].title}`;
    listItem.appendChild(par);
    listItem.dataset.id = task[i].id;

    if (task[i].completed) {
      listItem.classList.add("done");
    }

    list.appendChild(listItem);

    listItem.addEventListener("click", function () {
      listItem.classList.toggle("done");
    });

    listItem.ondblclick = async function () {
      try {
        await fetch(`https://jsonplaceholder.typicode.com/todos/${task[i].id}`, {
          method: "DELETE"
        });
      } catch {}

      listItem.remove();
    };
  }
}

showList();