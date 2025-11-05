document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("btn");
    button.addEventListener("click", function(){
        const name = document.getElementById("ngalan").value;
        document.getElementById("resulta").textContent ="I LOVE YOU!!!!,"+ name + "!!!!!";
        });
});
