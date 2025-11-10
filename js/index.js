const body = document.getElementsByTagName("body")[0];
const form = document.getElementById("formCon");
const audio = document.getElementById("click");

function settingsSC() {
  alert("No implementado");
}
function firstClick() {
  click.play();
}
function colBG() {
  body.style.backgroundColor = "white";
  form.style.opacity = 1;
}
function webOpen() {
  require("shell").openExternal(
    "https://systemconnect.lucaspeinado.es/pantalla",
  );
}
function updateDG() {
  alert("No hay actualizaciones");
}

console.log("hola");

setTimeout(firstClick, 2500);
setTimeout(colBG, 2500);
