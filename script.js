const characters = ["Garfield","Odie","Nermal","Pooky","Jon"];

const select = document.getElementById("characterSelect");
const image = document.getElementById("characterImage");

/* Fill dropdown */
characters.forEach(name => {

    const option = document.createElement("option");

    option.value = name;
    option.textContent = name;

    select.appendChild(option);

});

/* Change image */

select.addEventListener("change", function(){

    const character = this.value;

    if(character !== "")
    {
        image.src = "images/" + character + ".jpg";
        image.style.display = "block";
    }
    else
    {
        image.style.display = "none";
    }

});