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
export const VERSION_CONDICIONES = 'cond-v2-2026-12'

export const CONDICIONES = {
  es: {
    titulo: 'Condiciones de venta y reclamaciones',
    enlace: 'Condiciones de venta',
    intro: 'Estas condiciones regulan las reclamaciones y los reembolsos de los pedidos de SåntåCroc (La Singular Gourmet, S.L.U.). Vendemos croquetas congeladas y por eso la cadena de frío es lo más importante: guarda el pedido en el congelador en cuanto lo recibas.',
    secciones: [
      {
        titulo: 'Clientes particulares',
        items: [
          { e: 'Desistimiento.', t: 'Nuestros productos son congelados y deben conservarse a -18 °C. Si se rompe la cadena de frío se deterioran con rapidez, y una vez entregados no podemos comprobar cómo se han conservado, así que no pueden volver a la venta. Por eso no se aplica el derecho de desistimiento de 14 días (art. 103.d del Real Decreto Legislativo 1/2007). Te lo indicamos antes de comprar.' },
          { e: 'Cuándo reembolsamos.', t: 'Te devolvemos el importe del producto afectado en estos casos:' },
          { l: [
            'El envase llega en mal estado o dañado.',
            'El producto llega descongelado.',
            'Faltan unidades o bultos.',
            'El producto o el formato no es el que pediste.',
            'Hay un error de etiquetado, como un alérgeno no declarado. En este caso no consumas el producto.',
            'Al entregarlo, le quedan menos de 120 días de caducidad.',
          ] },
          { e: 'Envío.', t: 'Si la incidencia afecta a todo el pedido, también te devolvemos el envío.' },
          { e: 'Plazos.', t: 'Para poder verificar la incidencia y garantizar la trazabilidad, avísanos preferentemente en las 24 horas siguientes a la entrega si el envase está dañado o el producto llega descongelado, y en las 48 horas en los demás casos. Estos plazos no limitan ni sustituyen tus derechos legales como consumidor. No hace falta que abras el envase al recibirlo, pero guárdalo en el congelador de inmediato.' },
          { e: 'Cómo reclamar.', t: 'Escribe a hola@santacroc.com con el número de pedido, el lote y fotos del envase, del producto y de la etiqueta.' },
          { e: 'No hace falta devolver el producto.', t: 'Guárdalo congelado unos días por si necesitamos revisarlo. Solo si tenemos una sospecha fundada podemos pedirte que lo devuelvas; en ese caso, si la reclamación es cierta, pagamos nosotros los portes.' },
          { e: 'Comprobaciones y fraude.', t: 'Comprobamos que la información y las fotos son reales y no han sido alteradas. Si se acredita un fraude, podemos rechazar la reclamación y denegar futuras ventas. Guardamos solo la identificación y el motivo, para no volver a vender a quien ha cometido el fraude, durante 1 año, que solo se amplía si hay un nuevo intento; y para defendernos si se discute la decisión, mientras se pueda reclamar y como máximo 3 años. Revisamos cada caso una vez al año y borramos lo que deja de ser necesario. Lo decide una persona de La Singular Gourmet, no un sistema automático.' },
          { e: 'Hojas de reclamación.', t: 'Tienes a tu disposición las hojas oficiales de queja, reclamación y denuncia de la Generalitat de Catalunya. Pídelas en hola@santacroc.com y te las enviaremos por correo. Puedes dirigir tus quejas y reclamaciones a esa dirección o a La Singular Gourmet, S.L.U., Calle La Fita, 7, 08800 Vilanova i la Geltrú.' },
          { e: 'Tus derechos.', t: 'Estas condiciones no limitan los derechos que la ley te reconoce como consumidor.' },
        ],
      },
      {
        titulo: 'Distribuidores y clientes profesionales',
        items: [
          { e: 'Mismos motivos.', t: 'Valen los mismos motivos, la misma regla de envío y la misma documentación que para los particulares (número de pedido, lote y fotos del envase, del producto y de la etiqueta).' },
          { e: 'Plazos obligatorios.', t: '24 horas desde la entrega si el envase está dañado o el producto llega descongelado, y 48 horas en los demás casos.' },
          { e: 'Desistimiento.', t: 'El derecho de desistimiento es de los consumidores y no se aplica a las compras profesionales.' },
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
          { e: 'Desistiment.', t: "Els nostres productes són congelats i s'han de conservar a -18 °C. Si es trenca la cadena de fred es deterioren amb rapidesa, i un cop lliurats no podem comprovar com s'han conservat, de manera que no poden tornar a la venda. Per això no s'aplica el dret de desistiment de 14 dies (art. 103.d del Reial decret legislatiu 1/2007). Te'n informem abans de comprar." },
          { e: 'Quan reemborsem.', t: "Et tornem l'import del producte afectat en aquests casos:" },
          { l: [
            "L'envàs arriba en mal estat o malmès.",
            'El producte arriba descongelat.',
            'Falten unitats o bultos.',
            "El producte o el format no és el que vas demanar.",
            "Hi ha un error d'etiquetatge, com un al·lèrgen no declarat. En aquest cas no consumeixis el producte.",
            'En lliurar-lo, li queden menys de 120 dies de caducitat.',
          ] },
          { e: 'Enviament.', t: "Si la incidència afecta tota la comanda, també et tornem l'enviament." },
          { e: 'Terminis.', t: "Per poder verificar la incidència i garantir la traçabilitat, avisa'ns preferentment en les 24 hores següents al lliurament si l'envàs està malmès o el producte arriba descongelat, i en les 48 hores en la resta de casos. Aquests terminis no limiten ni substitueixen els teus drets legals com a consumidor. No cal que obris l'envàs en rebre'l, però guarda'l al congelador de seguida." },
          { e: 'Com reclamar.', t: "Escriu a hola@santacroc.com amb el número de comanda, el lot i fotos de l'envàs, del producte i de l'etiqueta." },
          { e: 'No cal retornar el producte.', t: "Guarda'l congelat uns dies per si hem de revisar-lo. Només si tenim una sospita fonamentada et podem demanar que el retornis; en aquest cas, si la reclamació és certa, paguem nosaltres els portes." },
          { e: 'Comprovacions i frau.', t: "Comprovem que la informació i les fotos són reals i no han estat alterades. Si s'acredita un frau, podem rebutjar la reclamació i denegar vendes futures. Guardem només la identificació i el motiu, per no tornar a vendre a qui ha comès el frau, durant 1 any, que només s'amplia si hi ha un nou intent; i per defensar-nos si es discuteix la decisió, mentre es pugui reclamar i com a màxim 3 anys. Revisem cada cas un cop l'any i esborrem el que deixa de ser necessari. Ho decideix una persona de La Singular Gourmet, no un sistema automàtic." },
          { e: 'Fulls de reclamació.', t: "Tens a la teva disposició els fulls oficials de queixa, reclamació i denúncia de la Generalitat de Catalunya. Demana'ls a hola@santacroc.com i te'ls enviarem per correu. Pots adreçar les teves queixes i reclamacions a aquesta adreça o a La Singular Gourmet, S.L.U., carrer La Fita, 7, 08800 Vilanova i la Geltrú." },
          { e: 'Els teus drets.', t: 'Aquestes condicions no limiten els drets que la llei et reconeix com a consumidor.' },
        ],
      },
      {
        titulo: 'Distribuïdors i clients professionals',
        items: [
          { e: 'Mateixos motius.', t: "Valen els mateixos motius, la mateixa regla d'enviament i la mateixa documentació que per als particulars (número de comanda, lot i fotos de l'envàs, del producte i de l'etiqueta)." },
          { e: 'Terminis obligatoris.', t: "24 hores des del lliurament si l'envàs està malmès o el producte arriba descongelat, i 48 hores en la resta de casos." },
          { e: 'Desistiment.', t: "El dret de desistiment és dels consumidors i no s'aplica a les compres professionals." },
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
          { e: 'Right of withdrawal.', t: 'Our products are frozen and must be kept at -18 °C. If the cold chain is broken they deteriorate rapidly, and once delivered we cannot check how they have been stored, so they cannot be put back on sale. For that reason the 14-day right of withdrawal does not apply (art. 103.d of Spanish Royal Legislative Decree 1/2007). We tell you this before you buy.' },
          { e: 'When we refund.', t: 'We refund the price of the affected product in these cases:' },
          { l: [
            'The packaging arrives damaged or in poor condition.',
            'The product arrives thawed.',
            'Units or packages are missing.',
            'The product or the format is not what you ordered.',
            'There is a labelling error, such as an undeclared allergen. In this case, do not eat the product.',
            'On delivery, it has less than 120 days left before its expiry date.',
          ] },
          { e: 'Delivery charge.', t: 'If the incident affects the whole order, we also refund the delivery charge.' },
          { e: 'Deadlines.', t: 'So that we can check the incident and keep traceability, please tell us preferably within 24 hours of delivery if the packaging is damaged or the product arrives thawed, and within 48 hours in all other cases. These time frames do not limit or replace your legal rights as a consumer. You do not need to open the package on receipt, but put it in the freezer straight away.' },
          { e: 'How to claim.', t: 'Write to hola@santacroc.com with your order number, the batch number and photos of the packaging, the product and the label.' },
          { e: 'You do not need to return the product.', t: 'Keep it frozen for a few days in case we need to check it. Only if we have a well-founded suspicion may we ask you to return it; in that case, if your claim is valid, we pay the shipping costs.' },
          { e: 'Checks and fraud.', t: 'We check that the information and photos are genuine and have not been altered. If fraud is proven, we may reject the claim and refuse future sales. We keep only your identification and the reason, to refuse sales to whoever committed the fraud, for 1 year, extended only if there is a new attempt; and to defend ourselves if the decision is disputed, for as long as a claim can be made and for 3 years at most. We review each case once a year and delete what is no longer needed. A person at La Singular Gourmet decides, not an automated system.' },
          { e: 'Official complaint forms.', t: 'The official complaint, claim and report forms of the Government of Catalonia (Generalitat de Catalunya) are available to you. Ask for them at hola@santacroc.com and we will email them to you. You can send your complaints and claims to that address or to La Singular Gourmet, S.L.U., Calle La Fita, 7, 08800 Vilanova i la Geltrú, Spain.' },
          { e: 'Your rights.', t: 'These terms do not limit the rights the law gives you as a consumer.' },
        ],
      },
      {
        titulo: 'Distributors and business customers',
        items: [
          { e: 'Same reasons.', t: 'The same reasons, delivery charge rule and documentation apply as for individual customers (order number, batch number and photos of the packaging, the product and the label).' },
          { e: 'Mandatory deadlines.', t: '24 hours from delivery if the packaging is damaged or the product arrives thawed, and 48 hours in all other cases.' },
          { e: 'Right of withdrawal.', t: 'The right of withdrawal belongs to consumers and does not apply to business purchases.' },
          { e: 'Returning the order.', t: 'In exceptional cases, where there is a well-founded doubt, we may ask for the order to be physically returned.' },
          { e: 'Shipping costs.', t: 'If the claim turns out to be unfounded, the cost of the return shipment is borne by the customer.' },
        ],
      },
    ],
  },
}
