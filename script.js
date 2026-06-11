// Contact Form Submit
document.getElementById("contactForm")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    await fetch("http://localhost:5000/messages", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            message
        })
    });

    alert("Message Sent Successfully");

    loadMessages();
});


// PASTE YOUR CODE HERE ↓↓↓

async function loadMessages() {
    const response = await fetch("http://localhost:5000/messages");
    const messages = await response.json();

    let html = "";

    messages.forEach(msg => {
        html += `
        <div class="message-card">
            <h4>${msg.name}</h4>
            <p>${msg.email}</p>
            <p>${msg.message}</p>
        </div>
        `;
    });

    document.getElementById("messagesList").innerHTML = html;
}

loadMessages();

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    await fetch("http://localhost:5000/messages", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            message
        })
    });

    form.reset();

    loadMessages();
});

async function loadMessages() {

    const response = await fetch(
        "http://localhost:5000/messages"
    );

    const messages = await response.json();

    let html = "";

    messages.forEach(msg => {

        html += `
        <div style="padding:10px;border:1px solid #ddd;margin:10px 0;">
            <h4>${msg.name}</h4>
            <p>${msg.email}</p>
            <p>${msg.message}</p>
        </div>
        `;
    });

    document.getElementById("messagesList").innerHTML = html;
}

loadMessages();   