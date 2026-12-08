// more sound effects at https://www.myinstants.com/en/search/?name=FNAF

function showModal() {
  // https://www.w3schools.com/howto/howto_css_modals.asp
  // https://www.w3schools.com/css/css_positioning.asp
  // essentially you have a second page that is "position: fixed" filling up the screen, but it is in "display: none" so you can't see it!
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("screamingsound").play();
}

function showModal2() {
  // https://www.w3schools.com/howto/howto_css_modals.asp
  // https://www.w3schools.com/css/css_positioning.asp
  // essentially you have a second page that is "position: fixed" filling up the screen, but it is in "display: none" so you can't see it!
  document.getElementById("myModal2").style.display = "flex";
  document.getElementById("screamingsound2").play();
}

function hideModal() {
  document.getElementById("myModal").style.display = "none";
}

function hideModal2() {
  document.getElementById("myModal2").style.display = "none";
}

function nextEscapeRoomPage() {
  window.location.href =
    "https://en.wikipedia.org/wiki/Five_Nights_at_Freddy%27s";
}
