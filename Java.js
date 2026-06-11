<script>
async function loadMessages() {
    try {
        const response = await fetch("http://localhost:5000/messages");
        const messages = await response.json();

        let html = "";

        messages.forEach(msg => {
            html += `
                <div style="border:1px solid #ccc; padding:10px; margin:10px;">
                    <h4>${msg.name}</h4>
                    <p>${msg.email}</p>
                    <p>${msg.message}</p>
                </div>
            `;
        });

        document.getElementById("messagesList").innerHTML = html;
    } catch (error) {
        console.error(error);
    }
}

loadMessages();
</script>   