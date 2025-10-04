function getUsers() {
fetch("https://randomuser.me/api/?results=3")
.then((raw) => raw.json())
.then((data) => {
    document.querySelector(".users").innerHTML = "";
    data.results.forEach(function (user) {
        const card = document.createElement("div");
card.className = "bg-gray-800 rounded-lg shadow-lg p-6 max-w-sm w-full";

const flexDiv = document.createElement("div");
flexDiv.className = "flex items-center space-x-4";

const img = document.createElement("img");
img.className = "w-16 h-16 rounded-full object-cover border-2 border-gray-700";
img.src = user.picture.large;
img.alt = "User Avatar";

const infoDiv = document.createElement("div");

const name = document.createElement("h2");
name.className = "text-xl font-semibold text-white";
name.textContent = user.name.first + " " + user.name.last;

const email = document.createElement("p");
email.className = "text-gray-400";
email.textContent = user.email;

infoDiv.appendChild(name);
infoDiv.appendChild(email);

flexDiv.appendChild(img);
flexDiv.appendChild(infoDiv);

const buttonDiv = document.createElement("div");
buttonDiv.className = "mt-4";

const button = document.createElement("button");
button.className = "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700";
button.textContent = "View Profile";

buttonDiv.appendChild(button);

card.appendChild(flexDiv);
card.appendChild(buttonDiv);

document.querySelector(".users").appendChild(card);
    });
});
}

getUsers();

document.querySelector("#refreshBtn")
.addEventListener("click", function(){
    getUsers();
})