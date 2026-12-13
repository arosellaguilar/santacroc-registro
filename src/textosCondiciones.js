// Condiciones de venta y reclamaciones en ca/es/en. Página /condiciones; el portal de clientes y el formulario de alta enlazan aquí.
// Acordado con Ángel el 13/12/2026: plazos 24 h (envase dañado, descongelado) y 48 h (producto o formato distinto, faltas,
// error de etiquetado, caducidad); vida mínima 120 días al entregar; sin devolución física a particulares salvo sospecha fundada;
// bloqueo de clientes solo ante fraude acreditado, decidido por una persona.
// Pendiente de revisión por la gestoría (excepción del desistimiento; plazo de conservación de 3 años; hojas de reclamaciones).
// Es un documento aparte de la política de privacidad: no cambia VERSION_LEGAL (textos.js).
//
// Estructura por idioma: título, introducción y secciones. Cada sección tiene título y elementos:
// { e: etiqueta en negrita, t: texto } o { l: [lista de puntos] }.

// Se guarda con la aceptación del cliente en el formulario de alta. Cada vez que cambie el texto, cambiar esta versión.
export const VERSION_CONDICIONES = 'cond-v1-2026-12'

export const CONDICIONES = {
  es: {
    titulo: 'Condiciones de venta y reclamaciones',
    enlace: 'Condiciones de venta',
    intro: 'Estas condiciones regulan las reclamaciones y los reembolsos de los pedidos de SåntåCroc (La Singular Gourmet, S.L.U.). Vendemos croquetas congeladas y por eso la cadena de frío es lo más importante: guarda el pedido en el congelador en cuanto lo recibas.',
    secciones: [
      {
        titulo: 'Clientes particulares',
        items: [
          { e: 'Desistimiento.', t: 'Los productos son congelados y, por razones de salud y de conservación de la cadena de frío, no pueden devolverse una vez entregados. Por eso no se aplica el derecho de desistimiento de 14 días. Te lo indicamos antes de comprar.' },
          { e: 'Cuándo reembolsamos.', t: 'Te devolvemos el importe del producto afectado y, si procede, del envío en estos casos:' },
          { l: [
            'El envase llega en mal estado o dañado.',
            'El producto llega descongelado.',
            'Faltan unidades o bultos.',
            'El producto o el formato no es el que pediste.',
            'Hay un error de etiquetado, como un alérgeno no declarado. En este caso no consumas el producto.',
            'Al entregarlo, le quedan menos de 120 días de caducidad.',
          ] },
          { e: 'Plazos.', t: 'Avísanos en las 24 horas siguientes a la entrega si el envase está dañado o el producto llega descongelado: se ve en la recepción. En las 48 horas siguientes, si el producto o el formato no es el pedido, si falta algo, si hay un error de etiquetado o si la caducidad es inferior a 120 días. No hace falta que abras el envase al recibirlo, pero guárdalo en el congelador de inmediato.' },
          { e: 'Cómo reclamar.', t: 'Escribe a hola@santacroc.com con el número de pedido, el lote y fotos del envase, del producto y de la etiqueta.' },
          { e: 'No hace falta devolver el producto.', t: 'Guárdalo congelado unos días por si necesitamos revisarlo. Solo si tenemos una sospecha fundada podemos pedirte que lo devuelvas; en ese caso, si la reclamación es cierta, pagamos nosotros los portes.' },
          { e: 'Comprobaciones y fraude.', t: 'Comprobamos que la información y las fotos son reales y no han sido alteradas. Si se acredita un fraude, podemos rechazar la reclamación y denegar futuras ventas. Guardamos solo los datos mínimos del caso (identificación del cliente y motivo), un máximo de 3 años. Lo decide una persona de La Singular Gourmet, no un sistema automático.' },
          { e: 'Tus derechos.', t: 'Estas condiciones no limitan los derechos que la ley te reconoce como consumidor.' },
        ],
      },
      {
        titulo: 'Distribuidores y clientes profesionales',
        items: [
          { e: 'Mismos motivos y plazos.', t: 'Valen los mismos motivos, los mismos plazos y la misma documentación que para los particulares (número de pedido, lote y fotos del envase, del producto y de la etiqueta).' },
          { e: 'Devolución del pedido.', t: 'Excepcionalmente, ante una duda fundada, podemos pedir la devolución física del pedido.' },
          { e: 'Portes.', t: 'Si la reclamación resulta infundada, los portes de la devolución van a cargo del cliente.' },
        ],
      },
    ],
  },
  ca: {
    titulo: 'Condicions de venda i reclamacions',
    enlace: 'Condicions de venda',
    intro: "Aquestes condicions regulen les reclamacions i els reemborsaments de les comandes de SåntåCroc (La Singular Gourmet, S.L.U.). Venem croquetes congelades i per això la cadena de fred és el més important: guarda la comanda al congelador tan bon punt la rebis.",
    secciones: [
      {
        titulo: 'Clients particulars',
        items: [
          { e: 'Desistiment.', t: "Els productes són congelats i, per raons de salut i de conservació de la cadena de fred, no es poden retornar un cop lliurats. Per això no s'aplica el dret de desistiment de 14 dies. Te'n informem abans de comprar." },
          { e: 'Quan reemborsem.', t: "Et tornem l'import del producte afectat i, si escau, de l'enviament en aquests casos:" },
          { l: [
            "L'envàs arriba en mal estat o malmès.",
            'El producte arriba descongelat.',
            'Falten unitats o bultos.',
            "El producte o el format no és el que vas demanar.",
            "Hi ha un error d'etiquetatge, com un al·lèrgen no declarat. En aquest cas no consumeixis el producte.",
            'En lliurar-lo, li queden menys de 120 dies de caducitat.',
          ] },
          { e: 'Terminis.', t: "Avisa'ns en les 24 hores següents al lliurament si l'envàs està malmès o el producte arriba descongelat: es veu en la recepció. En les 48 hores següents, si el producte o el format no és el demanat, si falta alguna cosa, si hi ha un error d'etiquetatge o si la caducitat és inferior a 120 dies. No cal que obris l'envàs en rebre'l, però guarda'l al congelador de seguida." },
          { e: 'Com reclamar.', t: "Escriu a hola@santacroc.com amb el número de comanda, el lot i fotos de l'envàs, del producte i de l'etiqueta." },
          { e: 'No cal retornar el producte.', t: "Guarda'l congelat uns dies per si hem de revisar-lo. Només si tenim una sospita fonamentada et podem demanar que el retornis; en aquest cas, si la reclamació és certa, paguem nosaltres els portes." },
          { e: 'Comprovacions i frau.', t: "Comprovem que la informació i les fotos són reals i no han estat alterades. Si s'acredita un frau, podem rebutjar la reclamació i denegar vendes futures. Guardem només les dades mínimes del cas (identificació del client i motiu), un màxim de 3 anys. Ho decideix una persona de La Singular Gourmet, no un sistema automàtic." },
          { e: 'Els teus drets.', t: 'Aquestes condicions no limiten els drets que la llei et reconeix com a consumidor.' },
        ],
      },
      {
        titulo: 'Distribuïdors i clients professionals',
        items: [
          { e: 'Mateixos motius i terminis.', t: "Valen els mateixos motius, els mateixos terminis i la mateixa documentació que per als particulars (número de comanda, lot i fotos de l'envàs, del producte i de l'etiqueta)." },
          { e: 'Devolució de la comanda.', t: 'Excepcionalment, davant un dubte fonamentat, podem demanar la devolució física de la comanda.' },
          { e: 'Portes.', t: 'Si la reclamació resulta infundada, els portes de la devolució van a càrrec del client.' },
        ],
      },
    ],
  },
  en: {
    titulo: 'Terms of sale and claims',
    enlace: 'Terms of sale',
    intro: 'These terms govern claims and refunds for SåntåCroc orders (La Singular Gourmet, S.L.U.). We sell frozen croquettes, so the cold chain is what matters most: put your order in the freezer as soon as you receive it.',
    secciones: [
      {
        titulo: 'Individual customers',
        items: [
          { e: 'Right of withdrawal.', t: 'Our products are frozen and, for health reasons and to keep the cold chain unbroken, they cannot be returned once delivered. For that reason the 14-day right of withdrawal does not apply. We tell you this before you buy.' },
          { e: 'When we refund.', t: 'We refund the price of the affected product and, where applicable, the delivery charge in these cases:' },
          { l: [
            'The packaging arrives damaged or in poor condition.',
            'The product arrives thawed.',
            'Units or packages are missing.',
            'The product or the format is not what you ordered.',
            'There is a labelling error, such as an undeclared allergen. In this case, do not eat the product.',
            'On delivery, it has less than 120 days left before its expiry date.',
          ] },
          { e: 'Deadlines.', t: 'Tell us within 24 hours of delivery if the packaging is damaged or the product arrives thawed: both are visible on receipt. Tell us within 48 hours if the product or format is not what you ordered, if something is missing, if there is a labelling error or if the expiry date is less than 120 days away. You do not need to open the package on receipt, but put it in the freezer straight away.' },
          { e: 'How to claim.', t: 'Write to hola@santacroc.com with your order number, the batch number and photos of the packaging, the product and the label.' },
          { e: 'You do not need to return the product.', t: 'Keep it frozen for a few days in case we need to check it. Only if we have a well-founded suspicion may we ask you to return it; in that case, if your claim is valid, we pay the shipping costs.' },
          { e: 'Checks and fraud.', t: 'We check that the information and photos are genuine and have not been altered. If fraud is proven, we may reject the claim and refuse future sales. We keep only the minimum data about the case (customer identification and reason), for a maximum of 3 years. A person at La Singular Gourmet decides, not an automated system.' },
          { e: 'Your rights.', t: 'These terms do not limit the rights the law gives you as a consumer.' },
        ],
      },
      {
        titulo: 'Distributors and business customers',
        items: [
          { e: 'Same reasons and deadlines.', t: 'The same reasons, deadlines and documentation apply as for individual customers (order number, batch number and photos of the packaging, the product and the label).' },
          { e: 'Returning the order.', t: 'In exceptional cases, where there is a well-founded doubt, we may ask for the order to be physically returned.' },
          { e: 'Shipping costs.', t: 'If the claim turns out to be unfounded, the cost of the return shipment is borne by the customer.' },
        ],
      },
    ],
  },
}
