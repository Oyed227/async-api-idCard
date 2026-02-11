let url = "https://dummyjson.com/users";
async function loadUsers() {
  try {
    let response = await fetch(url);
    let data = await response.json();

    console.log(data);

    let users = data.users;

    let cards = document.getElementById("cards");

    let mycard = users.map(function (value, index, array) {
      return `
        <div class="shadow-lg max-w-60 space-y-2 p-4 bg-gradient-to-r from-blue-200 to-purple-300">
          <img class="text-center w-[100%] h-[100%] rounded-full border-4 border-blue-900" src="${value.image}" />
          <p class="font-bold"><span class="text-blue-900">NAME: </span>${value.firstName}</p>
          <p class="font-bold"><span class="text-blue-900">DOB: </span>${value.birthDate}</p>
          <p class="font-bold"><span class="text-blue-900">NO: </span>${value.phone}</p>
          <p class="font-bold"><span class="text-blue-900">GENDER: </span>${value.gender}</p>
          <p class="font-bold"><span class="text-blue-900">ID NO: </span>${value.id}</p>
        </div>
      `;
    });

    cards.innerHTML = mycard.join("");
  } catch (error) {
    console.error("Error loading users:", error);
  }
}

loadUsers();