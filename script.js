// Reusable Button Component
function Button(text, bgColor) {
    return `<button class="ui-btn" style="background:${bgColor}">${text}</button>`;
}

// Reusable Input Component
function Input(placeholder, borderColor) {
    return `<input class="ui-input" placeholder="${placeholder}" style="border:2px solid ${borderColor}">`;
}

// Reusable Card Component
function Card(title, description, bgColor) {
    return `
    <div class="ui-card" style="background:${bgColor}">
        <h3>${title}</h3>
        <p>${description}</p>
    </div>`;
}

// Home Page UI
document.getElementById("home").innerHTML =
    Button("Login", "green") +
    Input("Enter Name", "blue") +
    Card("Welcome", "This is the home page", "lightblue");

// Profile Page UI
document.getElementById("profile").innerHTML =
    Button("Update", "orange") +
    Input("Enter Email", "green") +
    Card("Profile", "This is your profile page", "lightyellow");
