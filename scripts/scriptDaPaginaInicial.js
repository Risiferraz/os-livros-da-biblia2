function clicarVT() {
  window.scrollTo(0, 0)
  document.getElementById("pagina1").style.display = "none"
  document.getElementById("velho-testamento").style.display = "grid"
}
function clicarNT() {
  window.scrollTo(0, 0)
  document.getElementById("pagina1").style.display = "none"
  document.getElementById("novo-testamento").style.display = "grid"
}
function clicarAP() {
  window.scrollTo(0, 0)
  document.getElementById("pagina1").style.display = "none"
  document.getElementById("apocrifos").style.display = "grid"
}
function clicarRetornar() {
  window.scrollTo(0, 0)
  document.getElementById("velho-testamento").style.display = "none"
  document.getElementById("novo-testamento").style.display = "none"
  document.getElementById("apocrifos").style.display = "none"
  document.getElementById("pagina1").style.display = "grid"
}
function clicarStart() {
  window.location.assign("./pagina2.html")
}

window.clicarVT = clicarVT;
window.clicarNT = clicarNT;
window.clicarAP = clicarAP;
window.clicarRetornar = clicarRetornar;
window.clicarStart = clicarStart;
