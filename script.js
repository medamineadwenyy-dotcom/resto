let form = document.getElementById("reservationForm");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    let nom = document.getElementById("nom").value;
    let email = document.getElementById("email").value;
    let tel = document.getElementById("telephone").value;
    let msg = document.getElementById("reservationMessage");

    if (nom == "" || email == "" || tel == "") {
        msg.innerHTML = "Veuillez remplir tous les champs !";
        msg.style.color = "red";
    }
    else {
        msg.innerHTML = "Réservation réussie !";
        msg.style.color = "green";
        form.reset();
    }

});