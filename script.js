const list = document.querySelector("#starred");
const status = document.querySelector("#status");

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load starred repositories (${response.status})`);
    }

    return response.json();
  })
  .then((events) => {
    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });

    status.hidden = true;
  })
  .catch((error) => {
    status.textContent = "Starred repositories could not be loaded.";
    console.error(error);
  });
