function megjelenites() {
  fetch(`https://surveys-5jvt.onrender.com/api/cars/`, {
    method: "GET",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then((user) => {
      console.log(user);
      for (let i = 0; i < user.length; i++) {
        console.log(user[i].model);
      }
    })
    .catch((error) => {
      console.error("There was a problem with the fetch operation:", error);
    });

  const container = document.getElementById("container");
  container.innerHTML += `
              <div class="card">
                  <div class="card-body">
                      <p class="card-text"><strong>Model:</strong> ${adatok.model}</p>
                      <button ></button>
                  </div>
              </div>`;
}
megjelenites();

let id = await input("ID: ");
function megjelenitesIDAlapjan(id) {
  fetch("https://surveys-5jvt.onrender.com/api/cars/{id}", {
    method: "GET",
  })
    .then((response) => response.json())
    .then((json) => console.log(json));
}

megjelenitesIDAlapjan(id);

function UjAuto(model, brand, year) {
  fetch("https://surveys-5jvt.onrender.com/api/cars/", {
    method: "POST",
    body: JSON.stringify({
      model: model,
      brand: brand,
      year: year,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((json) => console.log(json));
}

function autoModositasa(id, model, brand, year) {
  fetch("https://surveys-5jvt.onrender.com/api/cars/{id}", {
    method: "PUT",
    body: JSON.stringify({
      model: model,
      brand: brand,
      year: year,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((json) => console.log(json));
}

function AutoTorles(id) {
  fetch("https://surveys-5jvt.onrender.com/api/cars/{id}", {
    method: "DELETE",
  });
}
