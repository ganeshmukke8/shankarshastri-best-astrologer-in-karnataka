// ── Initialize EmailJS ──
(function () {
    emailjs.init("lf_MgvtEQfkaR7Mk7");
})();


// ── HOME PAGE contact form (index.html) ──
function sendMail() {
    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();

    if (!name || !phone || !email || !message) {
        alert("Please fill in all fields.");
        return;
    }

    var params = {
        name: name,
        phone: phone,
        email: email,
        message: message
    };

    emailjs.send("service_4fijwai", "template_pwceiec", params)
        .then(function () {
            alert("Message Sent Successfully!");
            document.getElementById("name").value = "";
            document.getElementById("phone").value = "";
            document.getElementById("email").value = "";
            document.getElementById("message").value = "";
        })
        .catch(function (error) {
            alert("Failed to send message.");
            console.error(error);
        });
}


// ── SERVICE PAGES sidebar form (service.html — all 15 services) ──
function sendSidebarMail() {
    var name = document.getElementById("sb-name").value.trim();
    var phone = document.getElementById("sb-phone").value.trim();
    var email = document.getElementById("sb-email").value.trim();
    var message = document.getElementById("sb-message").value.trim();

    if (!name || !phone || !email) {
        alert("Please fill in Name, Phone and Email.");
        return;
    }

    var params = {
        name: name,
        phone: phone,
        email: email,
        message: message || "No message provided"
    };

    emailjs.send("service_4fijwai", "template_pwceiec", params)
        .then(function () {
            alert("Message Sent Successfully!");
            document.getElementById("sb-name").value = "";
            document.getElementById("sb-phone").value = "";
            document.getElementById("sb-email").value = "";
            document.getElementById("sb-message").value = "";
        })
        .catch(function (error) {
            alert("Failed to send message.");
            console.error(error);
        });
}