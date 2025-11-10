const { app, Tray, Menu, nativeImage, BrowserWindow } = require("electron");
const path = require("path");

let tray;
let win;
let rpa;

function createWindow() {
  win = new BrowserWindow({
    width: 600,
    height: 600,
    resizable: false,
    alwaysOnTop: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: false,
    },
  });

  win.loadFile("ui/index.html");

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
}

function recibirWindow() {
  rpa = new BrowserWindow({
    fullscreen: true, // 👈 activa pantalla completa
    alwaysOnTop: false,
    frame: false, // quita la barra superior
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  rpa.loadURL("https://pantalla.systemconnect.lucaspeinado.es/recibir/");
}

module.exports = { recibirWindow };

app.whenReady().then(() => {
  const iconPath = path.join(__dirname, "icons", "tray.png");
  const icon = nativeImage.createFromPath(iconPath);
  tray = new Tray(icon);

  console.log("Tray path:", iconPath);
  console.log("Icon is empty?", icon.isEmpty());

  const contextMenu = Menu.buildFromTemplate([
    { label: "Abrir", click: createWindow },
    { type: "separator" },
    { label: "Recibir Pantalla", click: recibirWindow },
    { label: "Salir", click: () => app.quit() },
  ]);

  tray.setContextMenu(contextMenu);

  createWindow();
});
