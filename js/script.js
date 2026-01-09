//Firebase
import {initializeApp} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {getDatabase, ref, push, onValue} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyD-Xrr-MXg1UqVjm2nDI6uXMpNeAIqwZAg",
    authDomain: "basic-information-manager.firebaseapp.com",
    databaseURL: "https://basic-information-manager-default-rtdb.firebaseio.com",
    projectId: "basic-information-manager",
    storageBucket: "basic-information-manager.firebasestorage.app",
    messagingSenderId: "674440294114",
    appId: "1:674440294114:web:ce6396eb7ddb5313d7b8bb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase();
const reference = ref(db, `users`)

//Using DOM
const inputName = document.querySelector("#name");
const inputLastname = document.querySelector("#lastname");
const registerBtn = document.querySelector("#register");
const tableBody = document.querySelector("#table-body");
const searchBtn = document.querySelector("#search-btn");
let personas = []

//Get data
getData(reference, tableBody)
console.log(personas.length)

registerBtn.addEventListener("click",function() { 
    writeData(reference, inputName.value, inputLastname.value) 
    getData(reference, tableBody) 
    inputName.value = "";
    inputLastname.value = "";
})

searchBtn.addEventListener("click", function() {
})

//Functions
function getData(userData, innerElement) {
    let users = "";
    onValue(userData, function(snapshot) {
        const data = snapshot.val();
        data.forEach(user => {
                users += `
                <tr>
                    <td>${user.name}</td>
                    <td>${user.lastname}</td>
                    <td><button class="delete" onclick="deleteBtn('${user.id}')">Delete</button></td>
                </tr>
            `
            personas.push(user)
        });
        innerElement.innerHTML = users;
    })
}

function writeData(userData, userName, userLastname) {
    push(userData, {
        name: userName,
        lastname: userLastname
    })
}