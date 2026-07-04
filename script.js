const ekran = document.getElementById("ekran");
function ekranaEkle(deger) {
  ekran.value += deger;
}
function ekraniTemizle() {
  ekran.value = "";
}
function tekTekSil() {
  ekran.value = ekran.value.slice(0, -1);
}
function hesapla() {
  try {
    let formul = ekran.value;
    formul = formul.replace(/x/g, "*");
    formul = formul.replace(/÷/g, "/");
    ekran.value = eval(formul);
  } catch (hata) {
    ekran.value = "Hata!";
  }
}
