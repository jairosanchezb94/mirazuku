// Cada ficha agrupa las variantes de sus anuncios. El prefijo ~ identifica fotos de piezas impresas.
// Después de editar, genera las páginas con node scripts/catalogo.mjs.
const coleccion = [
  {
    id: 'lapiceros',
    name: 'Lapiceros de escritorio',
    category: 'Escritorio',
    sub: 'Robot, cactus o monstruo',
    tags: 'lápices bolígrafos maceta infantil portalápices',
    description: 'Un pequeño compañero para guardar lápices, rotuladores y bolígrafos. Elige la figura y cuéntanos qué colores te gustaría combinar.',
    wall: 'lapicero-decorativo-y-personalizable-1327002230',
    reel: 'DgP4By-qWrW',
    models: [
      {
        name: 'Robot',
        images: [
          [ '~ig-robot', 'Lapicero robot impreso en blanco, rojo y turquesa', false ],
          [ '~lapicero-robot', 'Lapicero robot impreso lleno de lápices de colores', false ],
          [ '~trio-lapiceros', 'Cactus, robot y monstruo impresos, uno junto a otro', false ]
        ]
      },
      {
        name: 'Cactus',
        images: [
          [ '~ig-cactus', 'Lapicero de cactus impreso en verde con flor roja', false ],
          [ '~lapicero-cactus', 'Lapicero de cactus impreso lleno de lápices de colores', false ],
          [ '~trio-lapiceros', 'Cactus, robot y monstruo impresos, uno junto a otro', false ]
        ]
      },
      {
        name: 'Monstruo',
        images: [
          [ '~ig-monstruo', 'Lapicero de monstruo impreso en rojo con cuernos a rayas', false ],
          [ '~trio-lapiceros', 'Cactus, robot y monstruo impresos, uno junto a otro', false ]
        ]
      }
    ],
    illustration: true,
    cover: '~trio-lapiceros',
    personaliza: 'Figura y colores'
  },
  {
    id: 'jarrones',
    name: 'Jarrones en espiral',
    category: 'Hogar',
    sub: 'Alba, Luna y Brisa',
    tags: 'decoración florero jarrón flores salón',
    description: 'Tres siluetas con un relieve que gira alrededor de la pieza. Puedes pedir una sola o combinar varias para un rincón de casa. Dinos si quieres usarla con agua para preparar el interior adecuado.',
    reel: 'Dghi_BsKsLg',
    models: [
      {
        name: 'Alba',
        note: '15 cm de alto. Cuerpo en forma de gota y boca estrecha.',
        images: [
          [ 'studio-alba', 'Jarrón Alba en coral' ],
          [ 'studio-jarrones', 'Brisa, Luna y Alba en turquesa, arena y coral', false ]
        ],
        giro: 'alba'
      },
      {
        name: 'Luna',
        note: '21 cm de alto. La forma más ancha y redondeada de la colección.',
        images: [
          [ 'studio-luna', 'Jarrón Luna en color arena' ],
          [ '~ig-luna', 'Jarrón Luna impreso en color arena' ],
          [ 'studio-jarrones', 'Brisa, Luna y Alba en turquesa, arena y coral', false ]
        ],
        giro: 'luna'
      },
      {
        name: 'Brisa',
        note: '24 cm de alto. Cuello largo para una flor o unas ramas.',
        images: [
          [ 'studio-brisa', 'Jarrón Brisa en turquesa' ],
          [ 'studio-jarrones', 'Brisa, Luna y Alba en turquesa, arena y coral', false ]
        ],
        giro: 'brisa'
      }
    ],
    cover: 'studio-jarrones',
    personaliza: 'Color e interior para usarlo con agua'
  },
  {
    id: 'pareja',
    name: 'Llaveros a juego',
    category: 'Regalos',
    sub: 'Dos piezas en una caja',
    tags: 'pareja amistad san valentín cumpleaños llavero dúo',
    description: 'Uno para ti y otro para quien tú elijas. Tenemos doce parejas de diseños que encajan entre sí y los entregamos juntos en una caja de regalo.',
    wall: 'set-de-2-llaveros-a-juego-1326990962',
    reel: 'DgYVuJzqGOH',
    images: [
      [ '~ig-pareja', 'Pareja de patitos impresos con sus anillas', false ],
      [ '~helados', 'Pareja de helados en rosa y azul que encajan entre sí', false ]
    ],
    illustration: true,
    cover: '~ig-pareja',
    personaliza: 'Doce parejas de diseños'
  },
  {
    id: 'torii',
    name: 'Casa de té Torii',
    category: 'Hogar',
    sub: 'Giratoria · Dos alturas',
    tags: 'cocina organizador sobres infusiones japonés templo bolsitas',
    description: 'Cada puerta da acceso a un tipo de té. Gira la base para elegir una de las cuatro secciones y levanta el tejado para rellenarla.',
    reel: 'DgUoJoqKXVF',
    models: [
      {
        name: 'Alta',
        wall: 'organizador-bolsitas-de-te-giratorio-japones-3d-1321198101',
        note: '18,6 × 18,6 × 17,4 cm. Unas 28 bolsitas por sección, según el grosor.',
        images: [
          [ 'studio-te', 'Casa de té Torii alta con los sobres colocados' ],
          [ '~ig-torii', 'Casa de té alta impresa en negro, rojo y blanco' ],
          [ 'studio-te-interior', 'Cuatro compartimentos de la casa alta sin el tejado' ]
        ],
        giro: 'te'
      },
      {
        name: 'Baja',
        wall: 'organizador-te-giratorio-japones-version-pequena-1321211564',
        note: '18,6 × 18,6 × 13,4 cm. Unas 20 bolsitas por sección, de hasta 7 × 7 cm.',
        images: [ [ 'studio-te-baja', 'Casa de té Torii de menor altura' ] ],
        giro: 'te-baja'
      }
    ],
    cover: 'studio-te',
    personaliza: 'Colores'
  },
  {
    id: 'resenas',
    name: 'Placas de reseñas',
    category: 'Negocios',
    sub: 'QR y NFC · Tres tamaños',
    tags: 'Google maps placa mostrador tienda reseña comercio',
    description: 'Acerca el móvil o escanea el código para abrir el enlace a tus reseñas de Google. Ajustamos el texto, el color y el enlace para tu negocio.',
    reel: 'DggIzp7KQEu',
    models: [
      {
        name: 'S',
        wall: 'placa-resenas-google-nfc-y-qr-pequena-mostrador-1319171509',
        note: '8 × 11,5 cm. Para la caja o un mostrador pequeño.',
        images: [ [ 'studio-placa-s', 'Placa S con cinco estrellas y código QR de muestra' ] ],
        giro: 'placa-s'
      },
      {
        name: 'M',
        wall: 'placa-resenas-google-nfc---qr-personalizada-1318914548',
        note: '13 × 14 cm. Se mantiene de pie sobre el mostrador.',
        images: [
          [ 'studio-placa-m', 'Placa M con marcador NFC y código QR de muestra', false ],
          [ '~placa-perfil', 'Placa M impresa vista de lado, con su pie', 'studio-placa-m-bis' ],
          [ 'studio-placa-m-bis', 'Perfil de la placa M con su pie', '~placa-perfil' ]
        ],
        giro: 'placa-m'
      },
      {
        name: 'L',
        wall: 'placa-resenas-google-nfc-y-qr-grande-escaparate-1319172189',
        note: '17 × 18 cm. Para la entrada, la barra o el escaparate.',
        images: [ [ 'studio-placa-l', 'Placa L con marcador NFC y código QR de muestra' ] ],
        giro: 'placa-l'
      }
    ],
    defaultModel: 1,
    cover: 'studio-placa-m',
    personaliza: 'Texto, colores y enlace'
  },
  {
    id: 'soportes',
    name: 'Soportes de portátil',
    category: 'Escritorio',
    sub: 'Arcos, Ola o Perlas',
    tags: 'vertical MacBook Air Pro soporte ordenador oficina',
    description: 'Guarda el portátil cerrado de pie y recupera sitio en la mesa. La ranura mide 18 mm. Si utilizas funda, mide también su grosor.',
    reel: 'DgP9W7zK8w4',
    models: [
      {
        name: 'Arcos',
        wall: 'soporte-portatil-vertical-macbook-diseno-arcos-1319736697',
        images: [
          [ 'studio-arcos', 'Soporte Arcos en verde agua' ],
          [ '~arcos', 'Soporte Arcos impreso en verde agua translúcido' ],
          [ 'studio-arcos-bis', 'Ranura del soporte Arcos' ],
          [ 'studio-soportes', 'Arcos, Ola y Perlas juntos', false ]
        ],
        giro: 'arcos'
      },
      {
        name: 'Ola',
        wall: 'soporte-portatil-vertical-macbook-diseno-ola-1319746626',
        images: [
          [ 'studio-ola', 'Soporte Ola en naranja' ],
          [ '~ola', 'Vista frontal de las ondas' ],
          [ 'studio-ola-bis', 'Ranura del soporte Ola' ],
          [ 'studio-soportes', 'Arcos, Ola y Perlas juntos', false ]
        ],
        giro: 'ola'
      },
      {
        name: 'Perlas',
        wall: 'soporte-portatil-vertical-macbook-diseno-perlas-1319745574',
        images: [
          [ 'studio-perlas', 'Soporte Perlas en lila' ],
          [ 'studio-perlas-bis', 'Ranura del soporte Perlas' ],
          [ 'studio-soportes', 'Arcos, Ola y Perlas juntos', false ]
        ],
        giro: 'perlas'
      }
    ],
    cover: 'studio-soportes',
    personaliza: 'Modelo y color',
    note: 'Ranura de 18 mm para el portátil cerrado.'
  },
  {
    id: 'tallo',
    name: 'Marcasitios Tallo',
    category: 'Celebraciones',
    sub: 'Un nombre para cada invitado',
    tags: 'boda bodas comunión bautizo eventos mesa flor nombres personalizado',
    description: 'Convertimos cada nombre en el tallo de una flor o una mariposa. Dinos el motivo, los colores y el número de invitados para tu mesa.',
    wall: 'marcasitios-personalizados-1327049757',
    reel: 'DgafGlgKA-b',
    images: [ [ '~marca-flor', 'Rosa roja y cala blanca con nombres en el tallo', false ] ],
    illustration: true,
    cover: '~marca-flor',
    personaliza: 'Nombre, motivo y colores'
  },
  {
    id: 'domino',
    name: 'Dominó temático',
    category: 'Regalos',
    sub: '28 fichas y caja deslizante',
    tags: 'juego mesa sandía noche cielo nocturno cumpleaños',
    description: 'Las pepitas de una sandía o las estrellas del cielo hacen de puntos en las 28 fichas. Cada juego se guarda en su propia caja con tapa corredera.',
    wall: 'juego-de-domino-tematico-1324329233',
    reel: 'DgQCaNHKIMn',
    images: [
      [ '~ig-domino', 'Cajas verde y azul del dominó', false ],
      [ '~domino-duo', 'Dominós de cielo nocturno y sandía en sus cajas', false ]
    ],
    illustration: true,
    cover: '~ig-domino',
    personaliza: 'Sandía o cielo nocturno'
  },
  {
    id: 'llaveros',
    name: 'Llaveros personalizados',
    category: 'Regalos',
    sub: 'Nombres, dibujos o logotipos',
    tags: 'llavero empresa eventos negocio personalizado daruma kitsune maneki japonés animales',
    description: 'Desde un pequeño animal articulado hasta el logo de tu negocio. Dinos qué motivo quieres, cuántas unidades necesitas y qué colores tienes en mente.',
    wall: 'llaveros-personalizados-impresion-3d-1319371697',
    reel: 'DgnoExhxTuH',
    images: [
      [ '~llaveros-clasicos', 'Llaveros Daruma, Kitsune y Maneki impresos en color', false ],
      [ '~maneki', 'Llavero de gato japonés con su anilla', false ]
    ],
    illustration: true,
    cover: '~llaveros-clasicos',
    personaliza: 'Nombre, dibujo o logo, y colores'
  },
  {
    id: 'cables',
    name: 'Enrolladores de cables',
    category: 'Escritorio',
    sub: 'De bolsillo, mediano y grande',
    tags: 'organizador cable cargador móvil auriculares USB portátil viaje',
    description: 'Coloca el centro del cable en la ranura de la base y gira la tapa. Recoge los dos extremos a la vez. Podemos personalizar el color y el símbolo.',
    models: [
      {
        name: 'S',
        wall: 'enrollador-de-cables-organizador-pequeno-bolsillo-1319458658',
        note: '6,4 × 2,4 cm. Para auriculares y cables cortos.',
        images: [
          [ 'studio-cable-s', 'Enrollador pequeño en negro' ],
          [ 'studio-cable-s-bis', 'Ejemplo de uso con cable USB-C' ]
        ],
        giro: 'cable-s'
      },
      {
        name: 'M',
        wall: 'enrollador-de-cables-organizador-mediano-cargador-1319459371',
        note: '7,6 × 3,4 cm. Para el cable del cargador del móvil.',
        images: [
          [ 'studio-cable-m', 'Enrollador mediano en naranja' ],
          [ 'studio-cable-m-bis', 'Ejemplo de uso con cable USB-C' ]
        ],
        giro: 'cable-m'
      },
      {
        name: 'L',
        wall: 'enrollador-de-cables-organizador-grande-portatil-1319459867',
        note: '9,6 × 4,2 cm. Para cables largos, como el del portátil.',
        images: [
          [ 'studio-cable-l', 'Enrollador grande en violeta' ],
          [ 'studio-cable-l-bis', 'Ejemplo de uso con cable USB-C' ]
        ],
        giro: 'cable-l'
      }
    ],
    defaultModel: 1,
    cover: 'studio-cable-m',
    personaliza: 'Color y símbolo'
  },
  {
    id: 'mandos',
    name: 'Soportes para mandos',
    category: 'Escritorio',
    sub: 'Frontal retro intercambiable',
    tags: 'PS5 DualSense consola gaming mando torre',
    description: 'Nuestro frontal Atardecer se cambia sin herramientas. Elige la referencia para uno o dos mandos DualSense y consúltanos las opciones de personalización.',
    reel: 'DgUt3VDKyCA',
    defaultModel: 1,
    models: [
      {
        name: 'Un mando',
        wall: 'soporte-1-mando-ps5-vertical-frontal-retro-1333391215',
        images: [
          [ 'studio-mando', 'Frontal Atardecer en la referencia para un mando' ],
          [ '~mando', 'Mando azul sobre la base individual con frontal retro' ],
          [ 'studio-mando-bis', 'Vista lateral de la referencia individual' ],
          [ 'studio-frontal', 'Detalle de las palmeras y el sol de colores' ]
        ],
        giro: 'mando'
      },
      {
        name: 'Dos mandos',
        wall: 'soporte-2-mandos-ps5-vertical-frontal-retro-3d-1320828510',
        images: [
          [ 'studio-torre', 'Frontal Atardecer en la referencia para dos mandos' ],
          [ '~ig-mandos', 'Soporte doble con mandos y frontal Atardecer' ],
          [ '~torre-perfil', 'Torre doble vista de lado', 'studio-torre-bis' ],
          [ 'studio-torre-bis', 'Vista lateral de la referencia doble', '~torre-perfil' ],
          [ 'studio-frontal', 'Detalle de las palmeras y el sol de colores' ]
        ],
        giro: 'torre'
      }
    ],
    cover: 'studio-torre',
    personaliza: 'Frontal intercambiable'
  },
  {
    id: 'mesa',
    name: 'Carta de mesa con QR',
    category: 'Negocios',
    sub: 'Servilletas, cubiertos y NFC',
    tags: 'servilletero hostelería restaurante bar menú soporte carta digital instagram',
    description: 'Reunimos el servilletero, el cubertero y el acceso a la carta en una sola pieza de 19 × 11 cm. Incluye espacio para dos códigos QR y acceso por NFC.',
    wall: 'soporte-mesa-restaurante-servilletero-qr-carta-nfc-1319174035',
    images: [
      [ 'studio-mesa', 'Soporte para servilletas y cubiertos con dos códigos de muestra' ],
      [ 'studio-mesa-bis', 'Parte posterior y huecos del soporte de mesa' ]
    ],
    cover: 'studio-mesa',
    personaliza: 'Colores, códigos QR y enlaces',
    note: '19 × 11 cm.',
    giro: 'mesa'
  },
  {
    id: 'cajas',
    name: 'Cajitas temáticas',
    category: 'Regalos',
    sub: 'Con sorpresa en el interior',
    tags: 'caja cumpleaños sensorial clicker giroscopio cubo llavero regalo',
    description: 'Elegimos contigo el diseño de la caja y lo que lleva dentro. Puede ser un cubo infinito, un giroscopio, un clicker o un llavero articulado.',
    wall: 'caja-regalo-tematica-1334218474',
    reel: 'Dg0ahdRKklW',
    images: [ [ '~ig-cajas', 'Cajitas de regalo impresas en amarillo y verde', false ] ],
    illustration: true,
    cover: '~ig-cajas',
    personaliza: 'Diseño de la caja y sorpresa'
  },
  {
    id: 'boda',
    name: 'Cartel de boda',
    category: 'Celebraciones',
    sub: 'Texto y motivos en relieve',
    tags: 'novios dedicatoria regalo mariposas ceremonia bodas',
    description: 'Una dedicatoria, una fecha o un mensaje para la ceremonia. Componemos el texto junto con el motivo que elijas y te enseñamos el diseño antes de imprimirlo.',
    wall: 'cartel-de-boda-personalizable-impresion-3d-1320882224',
    images: [ [ '~08_cartel', 'Cartel de boda impreso con mariposas y una dedicatoria', false ] ],
    illustration: true,
    cover: '~08_cartel',
    personaliza: 'Texto, motivo y colores'
  },
  {
    id: 'tarta',
    name: 'Toppers para tarta',
    category: 'Celebraciones',
    sub: 'Nombres, frases y edades',
    tags: 'topper pastel cumpleaños comunión aniversario boda',
    description: 'Un nombre, una edad o esa frase que solo entendéis en casa. Cuéntanos el tema de la celebración y el ancho que quieres para el adorno.',
    wall: 'toppers-personalizados-para-tarta-1327228848',
    images: [
      [ 'studio-tarta', 'Topper con número, nombre y flor sobre la tarta' ],
      [ 'studio-tarta-bis', 'Topper de cumpleaños con nombre y corona' ]
    ],
    illustration: true,
    cover: 'studio-tarta',
    personaliza: 'Texto, tema y ancho'
  },
  {
    id: 'lapiz',
    name: 'Toppers para lápiz',
    category: 'Escritorio',
    sub: 'Con nombre o figura',
    tags: 'topper colegio lápices papelería cole niños personalizado regalo',
    description: 'Pequeños adornos para identificar los lápices de un vistazo. Podemos hacer un nombre en relieve o una figura a juego con tu estuche.',
    wall: 'topper-para-lapiz-1328942354',
    images: [ [ 'studio-lapiz', 'Lápices con un nombre y pequeñas figuras en el extremo' ] ],
    illustration: true,
    cover: 'studio-lapiz',
    personaliza: 'Nombre o figura'
  },
  {
    id: 'tarjetas',
    name: 'Tarjetas de visita',
    category: 'Negocios',
    sub: 'Acceso con QR y NFC',
    tags: 'red social instagram empresa contacto enlace logo marca tarjeta',
    description: 'Tu logo por una cara y un acceso directo a tu perfil, tu web o tu carta digital por la otra. Elegimos el enlace y preparamos el diseño con tus colores.',
    reel: 'DggIzp7KQEu',
    images: [
      [ 'studio-tarjetas', 'Tarjeta con el logo de Mirazuku en relieve' ],
      [ '~ig-tarjeta', 'Anverso de la tarjeta impresa de Mirazuku' ],
      [ 'studio-tarjetas-bis', 'Dorso de la tarjeta con QR y usuario de Instagram' ]
    ],
    cover: 'studio-tarjetas',
    personaliza: 'Logo, colores y enlace',
    note: '8,5 × 5,4 cm.',
    giro: 'tarjetas'
  },
  {
    id: 'expositor',
    name: 'Expositor de tarjetas',
    category: 'Negocios',
    sub: 'Cuatro huecos para el mostrador',
    tags: 'tarjeta regalo tienda recepción empresa',
    description: 'Organizamos las tarjetas regalo por tipo o importe para que se vean desde el otro lado del mostrador. Adaptamos los huecos al tamaño de tus tarjetas.',
    reel: 'DhK-5AUR9aO',
    images: [
      [ '~ig-expositor', 'Expositor impreso con cuatro tarjetas de muestra', false ],
      [ 'studio-expositor-bis', 'Expositor vacío con filas a dos alturas', false ]
    ],
    illustration: true,
    cover: '~ig-expositor',
    personaliza: 'Número y tamaño de los huecos'
  },
  {
    id: 'pastillero',
    name: 'Pastillero de bolsillo',
    category: 'Hogar',
    sub: 'Tapa abatible personalizable',
    tags: 'caja viaje compartimentos pastillas',
    description: 'Una caja compacta con separadores y tapa abatible. Elige las cápsulas de colores de la imagen o pídenos un motivo distinto para reconocerla fácilmente.',
    wall: 'pastillero-de-bolsillo-impresion-3d-personalizados-1320490940',
    images: [
      [ '~07_pastillero', 'Pastilleros blancos con cápsulas impresas en la tapa', false ],
      [ '~pastillero-abierto', 'Interior del pastillero con divisiones', false ]
    ],
    illustration: true,
    cover: '~07_pastillero',
    personaliza: 'Motivo de la tapa'
  },
  {
    id: 'navidad',
    name: 'Figuras con efecto punto',
    category: 'Hogar',
    sub: 'Colección de Navidad',
    tags: 'figura navideña muñeco oso árbol gnomo pingüino papá noel decoración belén',
    description: 'El relieve de estas figuras imita los puntos de un jersey. Elige una para la estantería o combina varios personajes para montar tu escena de Navidad.',
    wall: 'figura-navidena-con-efecto-punto-1324000908',
    images: [
      [ '~trio-navidad', 'Gnomo, abeto y pingüino impresos con textura de punto', false ],
      [ '~gnomo', 'Gnomo con gorro rojo', false ],
      [ '~arbol', 'Árbol decorado con bolas de colores', false ],
      [ '~pinguino', 'Pingüino con bufanda', false ],
      [ '~oso', 'Oso con bufanda azul', false ],
      [ '~noel', 'Papá Noel con textura de punto', false ],
      [ '~navidad', 'Figuras de Navidad en una bandeja de madera', false ]
    ],
    illustration: true,
    cover: '~trio-navidad',
    personaliza: 'Personajes a elegir'
  },
  {
    id: 'uvas',
    name: 'Bandeja de las doce uvas',
    category: 'Celebraciones',
    sub: 'Personalizada con nombre',
    tags: 'nochevieja fin de año navidad campanadas mesa',
    description: 'Doce huecos, uno por campanada. Ponemos el nombre de cada persona en su bandeja para que encuentre su sitio en la cena de Nochevieja.',
    reel: 'DhBo3AnK3pK',
    models: [
      {
        name: 'Racimo',
        images: [
          [ '~ig-racimo', 'Bandeja roja con doce uvas en forma de racimo', false ],
          [ 'studio-racimo-bis', 'Bandeja en forma de racimo sin las uvas', false ]
        ]
      },
      {
        name: 'Redonda',
        images: [
          [ '~ig-uvas-redondo', 'Bandeja redonda con nombre en el centro', false ],
          [ 'studio-redonda-bis', 'Bandeja circular con uvas', false ]
        ]
      }
    ],
    illustration: true,
    cover: '~ig-racimo',
    personaliza: 'Nombre y forma'
  },
  {
    id: 'sobres',
    name: 'Sobres de Navidad',
    category: 'Regalos',
    sub: 'Ocho diseños con lazo',
    tags: 'tarjetas regalo navideñas dinero billete nota sobre',
    description: 'Para regalar un billete o una nota escrita a mano. Hay ocho motivos navideños, desde una campana hasta una taza, y cada sobre se cierra con su lazo.',
    wall: 'tarjetas-regalo-navidenas-1331168548',
    reel: 'Dgp9pq4K6W5',
    images: [ [ '~tarjetas-navidad', 'Sobres rojo y verde con lazos de colores', false ] ],
    illustration: true,
    cover: '~tarjetas-navidad',
    personaliza: 'Ocho motivos navideños'
  },
  {
    id: 'servilleteros',
    name: 'Servilleteros de Navidad',
    category: 'Hogar',
    sub: 'Reno y galleta de jengibre',
    tags: 'mesa servilletas navideños cena navideña',
    description: 'Un reno con bufanda y una galleta de jengibre para la mesa. Las piezas encajan a presión en la base y admiten servilletas de 33 × 33 cm dobladas.',
    wall: 'servilleteros-navidenos-3d-1320368834',
    reel: 'DgUrpFJK5l0',
    images: [
      [ '~servilletas', 'Las dos figuras con servilletas colocadas', false ],
      [ 'studio-servilleteros', 'Servilleteros con forma de reno y galleta de jengibre', false ]
    ],
    illustration: true,
    cover: '~servilletas',
    personaliza: 'Diseño y colores',
    note: 'Para servilletas de 33 × 33 cm dobladas.'
  },
  {
    id: 'llave',
    name: 'Colgador con llave mágica',
    category: 'Celebraciones',
    sub: 'Para Papá Noel y los Reyes',
    tags: 'puerta navidad navideño ayudante reyes magos regalo colgadores',
    description: 'Una llave con lazo que se cuelga en el picaporte antes de irse a dormir. Elige el mensaje y a quién le dejáis la llave esta Navidad.',
    wall: 'colgador-de-puerta-navideno-impresion-3d-1321187222',
    reel: 'DgUyA5pqa76',
    images: [
      [ '~trio-llaves', 'Colgadores de Papá Noel, Reyes Magos y Ayudante Oficial con sus llaves', false ],
      [ '~llave-noel', 'Modelo Papá Noel', false ],
      [ '~llave-reyes', 'Modelo Reyes Magos', false ],
      [ '~llave-ayudante', 'Modelo Ayudante oficial', false ]
    ],
    illustration: true,
    cover: '~trio-llaves',
    personaliza: 'Mensaje y personaje'
  }
];
