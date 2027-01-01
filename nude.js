const btn = document.getElementById("btn-mode");

  btn.addEventListener("click", function () {
    document.body.classList.toggle("sombre");
  });
  function changer(photoId, couleur) {
    const photo = document.getElementById(photoId);
    photo.className = "photo " + couleur;
  }