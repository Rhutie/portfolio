// ✅ Initialize EmailJS
emailjs.init("pRXroL5H28aoNrgR2"); // Replace with your EmailJS public key

// Handle form submission
document.getElementById("contact-form").addEventListener("submit", function(event) {event.preventDefault();

    const templateParams = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        phone: document.getElementById("number").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    // Send email via EmailJS
    emailjs.send("service_y268cik", "template_n1efb9f", templateParams)
        .then(function(_response) {
            document.getElementById("successModal").style.display = "flex";
            document.getElementById("contact-form").reset();
        }, function(error) {
            alert("❌ Failed to send message: " + JSON.stringify(error));
        });
    });

    // Close modal
        function closeModal() {
        document.getElementById("successModal").style.display = "none";
    } 