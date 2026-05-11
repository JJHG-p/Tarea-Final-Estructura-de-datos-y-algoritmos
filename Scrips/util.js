/**
 * Análisis de pedidos con quickSort y comparador manual.
 * Formato de entrada: categorias--registro1;registro2;...
 * Cada registro: customer product category price quantity timestamp (separado por espacios).
 * Categoría favorita: la que acumula mayor totalSpent (price * quantity) en esa categoría.
 */

function salsaComparadora(a, b) {
  if (a.totalSpent > b.totalSpent) {
    return -1;
  } else if (a.totalSpent < b.totalSpent) {
    return 1;
  } else if (a.favoriteCategory > b.favoriteCategory) {
    return -1;
  } else if (a.favoriteCategory < b.favoriteCategory) {
    return 1;
  } else if (a.customer < b.customer) {
    return -1;
  } else if (a.customer > b.customer) {
    return 1;
  } else {
    return 0;
  }
}

function quickSort(arreglo, comparar, left, right) {
  if (arguments.length < 4) {
    left = 0;
    right = arreglo.length - 1;
  }

  if (left >= right) {
    return;
  }

  let i = left;
  let j = right;
  const pivot = arreglo[Math.floor((left + right) / 2)];

  while (i <= j) {
    while (comparar(arreglo[i], pivot) < 0) {
      i += 1;
    }

    while (comparar(arreglo[j], pivot) > 0) {
      j -= 1;
    }

    if (i <= j) {
      const tmp = arreglo[i];
      arreglo[i] = arreglo[j];
      arreglo[j] = tmp;
      i += 1;
      j -= 1;
    }
  }

  if (left < j) {
    quickSort(arreglo, comparar, left, j);
  }

  if (i < right) {
    quickSort(arreglo, comparar, i, right);
  }
}

function calcularPedidos(caso) {
  if (typeof caso !== "string" || caso.trim() === "") {
    return "Error: debe ingresar un caso de prueba.";
  }

  const taquitoDeCarne = caso.trim();
  const partes = taquitoDeCarne.split("--");
  if (partes.length !== 2) {
    return "Error: falta el separador -- entre categorías y registros.";
  }

  const bloqueRecords = partes[1].trim();
  const registros = bloqueRecords
    .split(";")
    .map(function (registro) {
      return registro.trim();
    })
    .filter(Boolean);

  if (registros.length === 0) {
    return "Error: debe ingresar al menos un registro tras --.";
  }

  const burritoPorCliente = new Map();

  for (let r = 0; r < registros.length; r += 1) {
    const registro = registros[r];
    const campos = registro.split(/\s+/);

    if (campos.length !== 6) {
      return "Error: formato inválido en un registro.";
    }

    const customer = campos[0];
    const category = campos[2];
    const priceTexto = campos[3];
    const quantityTexto = campos[4];

    const price = Number(priceTexto);
    const quantity = Number(quantityTexto);

    if (!Number.isFinite(price) || !Number.isFinite(quantity)) {
      return "Error: formato inválido en un registro.";
    }

    const lineTotal = price * quantity;

    let agg = burritoPorCliente.get(customer);
    if (!agg) {
      agg = {
        gastoPorCategoria: new Map(),
      };
      burritoPorCliente.set(customer, agg);
    }

    let base = agg.gastoPorCategoria.get(category);
    if (base === undefined) {
      base = 0;
    }
    agg.gastoPorCategoria.set(category, base + lineTotal);
  }

  const piñataResumen = [];

  const entradasClientes = Array.from(burritoPorCliente.entries());
  for (let i = 0; i < entradasClientes.length; i += 1) {
    const entrada = entradasClientes[i];
    const customer = entrada[0];
    const agg = entrada[1];

    let totalSpent = 0;
    const valoresGasto = Array.from(agg.gastoPorCategoria.values());
    for (let m = 0; m < valoresGasto.length; m += 1) {
      totalSpent += valoresGasto[m];
    }

    let favoriteCategory = "";
    let maxGastoCategoria = -1;

    const paresCat = Array.from(agg.gastoPorCategoria.entries());
    for (let c = 0; c < paresCat.length; c += 1) {
      const cat = paresCat[c][0];
      const gasto = paresCat[c][1];

      if (
        gasto > maxGastoCategoria ||
        (gasto === maxGastoCategoria && cat > favoriteCategory)
      ) {
        favoriteCategory = cat;
        maxGastoCategoria = gasto;
      }
    }

    piñataResumen.push({
      customer: customer,
      totalSpent: totalSpent,
      favoriteCategory: favoriteCategory,
    });
  }

  quickSort(piñataResumen, salsaComparadora);

  let salidaLineas = "";
  for (let k = 0; k < piñataResumen.length; k += 1) {
    const row = piñataResumen[k];
    const linea =
      k + 1 + ") " + row.customer + " " + row.totalSpent + " " + row.favoriteCategory;
    if (k > 0) {
      salidaLineas = salidaLineas + "\n";
    }
    salidaLineas = salidaLineas + linea;
  }

  return salidaLineas;
}

export { calcularPedidos };