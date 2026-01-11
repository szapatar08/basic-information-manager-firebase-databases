//Firebase
import {initializeApp} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {getDatabase, ref, push, onValue, set} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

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
    const errorMessage = document.querySelector("#error-message");
    if(inputName.value === "" || inputLastname.value === "") {
        errorMessage.style.display = "block";
    } else {
        writeData(reference, inputName.value, inputLastname.value) 
        getData(reference, tableBody) 
        inputName.value = "";
        inputLastname.value = "";
        errorMessage.style.display = "none";
    }
})

searchBtn.addEventListener("click", function() {
    const inputSearch = document.querySelector("#search");
    search(reference, tableBody, inputSearch.value)
    inputSearch.value = "";
})

document.querySelector("tbody").addEventListener("click", function(e) {
    const data = e.composedPath()[0];
    if(Array.from(data.classList).includes("delete")) {
        set(ref(db, `users/${data.getAttribute("id")}`), null)
    }
    getData(reference, tableBody)
})

//Functions
function getData(userData, innerElement) {
    let users = "";
    onValue(userData, function(snapshot) {
        const itemsData = Object.values(snapshot.val());
        const idData = Object.keys(snapshot.val());
        for (let i = 0; i < itemsData.length; i++) {
            users += `
                <tr>
                    <td>${idData[i]}</td>
                    <td>${itemsData[i].name}</td>
                    <td>${itemsData[i].lastname}</td>
                    <td><button class="delete" id="${idData[i]}">Delete</button></td>
                </tr>
            `
        }
        innerElement.innerHTML = users;
    })
}

function search(userData, innerElement, searchValue) {
    let users = "";
    onValue(userData, function(snapshot) {
        const itemsData = Object.values(snapshot.val());
        const idData = Object.keys(snapshot.val());
        for (let i = 0; i < itemsData.length; i++) {
            if (searchValue === itemsData[i].name || searchValue === itemsData[i].lastname || searchValue === idData[i]){
                users += `
                    <tr>
                        <td>${idData[i]}</td>
                        <td>${itemsData[i].name}</td>
                        <td>${itemsData[i].lastname}</td>
                        <td><button class="delete" id="${idData[i]}">Delete</button></td>
                    </tr>
                `
            }
        }
        innerElement.innerHTML = users;
        if (searchValue === "" || users === "") {
            getData(userData, innerElement, searchValue)
        }
    })
}

function writeData(userData, userName, userLastname) {
    push(userData, {
        name: userName,
        lastname: userLastname
    })
}