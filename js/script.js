// JavaScript interaction using alert()
function showWelcome() {
    alert("Welcome to Shining Abharana!");
}

// JavaScript interaction using confirm()
function confirmVisit() {
    let answer = confirm("Do you want to explore our jewellery collection?");

    if (answer) {
        alert("Enjoy exploring our collection!");
    }
}

// JavaScript interaction using prompt()
function askName() {
    let customerName = prompt("Please enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        alert("Welcome, " + customerName + "!");
    }
}
function changeMessage() {
    document.getElementById("jewellery-message").textContent =
        "Thank you for exploring Shining Abharana! ✨";
}