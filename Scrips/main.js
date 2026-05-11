/*
 Creado por: Juan Jose Hinestroza y Julian Zapata Pozada
 Fecha: 6-Mayo-2026
*/

import { calcularPedidos } from "./util.js";

const taquitoDeCarne = document.getElementById("taquitoDeCarne");
const salida = document.getElementById("salida");
const btnOrdenar = document.getElementById("ordenar");
const btnLimpiar = document.getElementById("limpiar");

if (btnOrdenar) {
  btnOrdenar.addEventListener("click", function () {
    if (!taquitoDeCarne || !salida) return;
    const caso = taquitoDeCarne.value.trim();
    salida.value = calcularPedidos(caso);
  });
}

if (btnLimpiar) {
  btnLimpiar.addEventListener("click", function () {
    if (taquitoDeCarne) taquitoDeCarne.value = "";
    if (salida) salida.value = "";
  });
}
