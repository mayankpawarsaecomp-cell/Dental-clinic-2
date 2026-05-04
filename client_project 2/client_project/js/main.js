async function bookAppointment() {

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;
    const problem = document.getElementById("problem").value;

    if(phone.length !== 10){
        alert("Phone number must be 10 digits");
        return;
    }

    const response = await fetch("http://localhost:3000/book-appointment", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            phone,
            date,
            problem
        })
    });

    const data = await response.json();

    alert(data.message);
}