    function sendMail() {
        var params = {
            name: document.getElementById("name").value,
            email_id: document.getElementById("email").value,
            subject: document.getElementById("subject").value,
            message: document.getElementById("message").value,
        };
         if (params.name === "" || params.email_id === "" || params.subject === "" || params.message === "") {
            alert("Please fill in all the fields.");
            return;
        }
        const serviceID = "service_u113b28";
    const templateID = "template_my5n1gn";

    emailjs.send(serviceID, templateID, params)
        .then(
            res => {
            document.getElementById("name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("subject").value = "";
            document.getElementById("message").value = "";
            console.log(res);
            alert("Your message sent successfully!");
            }
        )

       
        
        .catch((err) => console.log(err));
    }
    

     