//Firebase
import {initializeApp} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {getDatabase, ref, push, onValue, remove} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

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
const db = getDatabase(app);
const reference = ref(db, `users`)

//Using DOM
const inputName = document.querySelector("#name");
const inputLastname = document.querySelector("#lastname");
const registerBtn = document.querySelector("#register");
const tableBody = document.querySelector("#table-body");
const searchBtn = document.querySelector("#search-btn");

//Get data
getData(reference, tableBody)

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
        const itemsData = Object.values(snapshot.val());
        const idData = Object.keys(snapshot.val());
        let i = 0;
        itemsData.forEach(user => {
                users += `
                <tr>
                    <td>${idData[i].slice(4, 10)}</td>
                    <td>${user.name}</td>
                    <td>${user.lastname}</td>
                    <td><button class="delete" onclick="deleteBtn('${idData[i]}')">Delete</button></td>
                </tr>
            `
            i++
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

function deleteBtn(id) {
    console.log(id)
}