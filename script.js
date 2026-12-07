

function addSquare() {
    // quadrate erstellen
    let quad = document.createElement("div"); // <div></div>
    // css klasse fuer quadrate
    quad.setAttribute("class", "square"); //<div class="square"></div>
    // quadrat in die Seite packen
console.log(Math.floor(Math.random() * 16777215));
    quad.style.backgroundColor = "#" + Math.floor(Math.random() * 16777215).toString(16); 
    let container = document.getElementById("container");
    container.appendChild(quad);

    // farbe
    let counter = document.getElementById('counter');
    counter.innerHTML = container.children.length;
}

function removeSquare() {
    let container = document.getElementById("container");
    container.lastChild.remove();
    let counter = document.getElementById('counter');
    counter.innerHTML = container.children.length;
}