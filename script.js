const input = document.getElementById("input");
const tambah = document.getElementById("tambah");
const daftar = document.getElementById("daftar");

let tugas = JSON.parse(localStorage.getItem("tugas")) || [];

function tampilkan() {
  localStorage.setItem("tugas", JSON.stringify(tugas));
  daftar.innerHTML = "";

  tugas.forEach((item, i) => {
    const li = document.createElement("li");
    if (item.selesai) li.className = "selesai";

    const teks = document.createElement("span");
    teks.textContent = item.teks;
    teks.onclick = () => {
      item.selesai = !item.selesai;
      tampilkan();
    };

    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.onclick = () => {
      tugas.splice(i, 1);
      tampilkan();
    };

    li.append(teks, hapus);
    daftar.append(li);
  });
}

tambah.onclick = () => {
  const teks = input.value.trim();
  if (teks === "") return;
  tugas.push({ teks: teks, selesai: false });
  input.value = "";
  tampilkan();
};

tampilkan();