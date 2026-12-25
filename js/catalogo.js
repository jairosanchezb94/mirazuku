// Cada ficha agrupa las variantes de sus anuncios. El prefijo ~ identifica fotos de piezas impresas.
// Después de editar, genera las páginas con node scripts/catalogo.mjs.
const coleccion = [
  {
    id: 'lapiceros',
    name: 'Lapiceros de escritorio',
    category: 'Escritorio',
    sub: 'Robot, cactus, monstruo o flor',
    tags: 'lápices bolígrafos maceta infantil portalápices margarita cerezo',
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
          [ '~lapicero-monstruo', 'Lapicero de monstruo impreso lleno de lápices de colores', false ],
          [ '~trio-lapiceros', 'Cactus, robot y monstruo impresos, uno junto a otro', false ]
        ]
      },
      {
        name: 'Margarita',
        images: [ [ 'lapicero-margarita', 'Lapicero de margarita con pétalos crema y base verde' ] ]
      },
      {
        name: 'Cerezo',
        images: [ [ 'lapicero-cerezo', 'Lapicero de flor de cerezo con pétalos rosas y base verde' ] ]
      }
    ],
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
    id: 'flores',
    name: 'Flores con peana',
    category: 'Regalos',
    sub: '«Te amo» escrito en el tallo',
    tags: 'flor te amo san valentín aniversario día de la madre ramo rosas tulipán regalo pareja decoración',
    description: 'El tallo dice «Te amo» y la flor no se marchita. Hay diez para elegir, de la rosa al nomeolvides, y todas se sostienen de pie en su peana. Si quieres otro mensaje, pregúntanos.',
    models: [
      { name: 'Rosa', images: [ [ 'flor-rosa', 'Rosa roja con «Te amo» en el tallo sobre una peana blanca' ] ] },
      { name: 'Tulipán', images: [ [ 'flor-tulipan', 'Tulipán rosa con «Te amo» en el tallo sobre una peana blanca' ] ] },
      { name: 'Margarita', images: [ [ 'flor-margarita', 'Margarita blanca con un corazón en el centro y «Te amo» en el tallo' ] ] },
      { name: 'Clavel', images: [ [ 'flor-clavel', 'Clavel rojo con «Te amo» en el tallo sobre una peana blanca' ] ] },
      { name: 'Cala', images: [ [ 'flor-cala', 'Cala blanca con «Te amo» en el tallo sobre una peana blanca' ] ] },
      { name: 'Loto', images: [ [ 'flor-loto', 'Flor de loto rosa con «Te amo» en el tallo sobre una peana blanca' ] ] },
      { name: 'Girasol', images: [ [ 'flor-girasol', 'Girasol con «Te amo» en el tallo sobre una peana blanca' ] ] },
      { name: 'Orquídea', images: [ [ 'flor-orquidea', 'Orquídea lila con «Te amo» en el tallo sobre una peana blanca' ] ] },
      { name: 'Amapola', images: [ [ 'flor-amapola', 'Amapola roja con «Te amo» en el tallo sobre una peana blanca' ] ] },
      { name: 'Nomeolvides', images: [ [ 'flor-nomeolvides', 'Nomeolvides azul con «Te amo» en el tallo sobre una peana blanca' ] ] }
    ],
    images: [ [ 'flor-todas', 'Girasol, amapola, rosa, orquídea, tulipán, cala y margarita en sus peanas' ] ],
    cover: 'flor-todas',
    personaliza: 'Diez flores a elegir'
  },
  {
    id: 'pareja',
    name: 'Llaveros a juego',
    category: 'Regalos',
    sub: 'Doce parejas que encajan',
    tags: 'pareja amistad san valentín cumpleaños llavero dúo novios amigas caja regalo patos cohete arcoíris claqueta',
    description: 'Uno para ti y otro para quien tú elijas. Tenemos doce parejas de diseños que encajan entre sí y los entregamos juntos en una caja de regalo.',
    wall: 'set-de-2-llaveros-a-juego-1326990962',
    reel: 'DgYVuJzqGOH',
    models: [
      {
        name: 'Patitos',
        images: [
          [ '~ig-pareja', 'Pareja de patitos impresos con sus anillas', 'pareja-patitos' ],
          [ 'pareja-patitos', 'Patito amarillo y patito rosa que se besan sobre el agua', '~ig-pareja' ]
        ]
      },
      {
        name: 'Helados',
        images: [
          [ '~helados', 'Pareja de helados en rosa y azul que encajan entre sí', 'pareja-helados' ],
          [ 'pareja-helados', 'Helado rosa y helado verde menta, los dos sonrientes', '~helados' ]
        ]
      },
      {
        name: 'Fantasmas',
        images: [ [ 'pareja-fantasmas', 'Fantasma lila y fantasma rosa que forman un corazón al juntarse' ] ]
      },
      {
        name: 'Corazones',
        images: [ [ 'pareja-corazones', 'Corazón verde y corazón rosa pixelados que encajan con una cruz' ] ]
      },
      {
        name: 'Palomitas',
        images: [ [ 'pareja-palomitas', 'Cubo de palomitas a rayas y claqueta de cine roja' ] ]
      },
      {
        name: 'Planeta',
        images: [ [ 'pareja-cohete', 'Planeta con anillo en morado y cohete sobre fondo crema' ] ]
      },
      {
        name: 'Nube',
        images: [ [ 'pareja-nube', 'Nube lila sonriente de la que sale un arcoíris' ] ]
      },
      {
        name: 'Hilo rojo',
        images: [ [ 'pareja-hilo', 'Dos bobinas, granate y rosa, unidas por un mismo hilo rojo' ] ]
      },
      {
        name: 'Manta',
        images: [ [ 'pareja-manta', 'Dos personas asomadas bajo la misma manta de cuadros' ] ]
      },
      {
        name: 'Patatas',
        images: [ [ 'pareja-patatas', 'Caja roja de patatas fritas con un corazón y una patata suelta' ] ]
      },
      {
        name: 'Cámara',
        images: [ [ 'pareja-camara', 'Cámara granate y foto instantánea de un sol sonriente' ] ]
      },
      {
        name: 'Zapatillas',
        images: [ [ 'pareja-zapatillas', 'Zapatilla rosa y zapatilla azul que completan un sol al juntarse' ] ]
      }
    ],
    images: [ [ 'pareja-caja', 'Caja de regalo con dos llaveros de fantasma y tapa rosa con un corazón', false ] ],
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
    id: 'corazones',
    name: 'Cajas de San Valentín',
    category: 'Regalos',
    sub: 'Cinco diseños en forma de corazón',
    tags: 'caja cajita corazón amor aniversario pareja rosas rubí luna árbol de la vida regalo decoración',
    description: 'Cinco cajas en forma de corazón para poner dentro el regalo de San Valentín, de un aniversario o de un martes cualquiera. Elige entre rosas, rubí, fresa y nata, luna o árbol de la vida y dinos en qué colores la quieres.',
    models: [
      { name: 'Rosas', images: [ [ 'corazon-rosas', 'Caja roja en forma de corazón con tres rosas caladas en la tapa' ] ] },
      { name: 'Rubí', images: [ [ 'corazon-rubi', 'Caja roja en forma de corazón con la tapa en facetas, como una piedra preciosa' ] ] },
      { name: 'Fresa y nata', images: [ [ 'corazon-fresa', 'Caja rosa en forma de corazón, de borde ondulado y con una franja color crema' ] ] },
      { name: 'Luna', images: [ [ 'corazon-luna', 'Caja morada en forma de corazón con una luna y cinco estrellas en lila' ] ] },
      { name: 'Árbol de la vida', images: [ [ 'corazon-arbol', 'Caja granate en forma de corazón con un árbol calado, de la copa a las raíces' ] ] }
    ],
    images: [ [ 'corazon-todos', 'Las cinco cajas en forma de corazón: luna, árbol de la vida, fresa y nata, rosas y rubí' ] ],
    cover: 'corazon-todos',
    personaliza: 'Diseño y colores'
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
    images: [
      [ '~marca-flor', 'Rosa roja y cala blanca con nombres en el tallo', 'nombre-laura' ],
      [ 'nombre-laura', 'Rosa roja con el nombre Laura escrito sobre el tallo', '~marca-flor' ]
    ],
    cover: '~marca-flor',
    personaliza: 'Nombre, motivo y colores'
  },
  {
    id: 'marcasitios',
    name: 'Marcasitios con nombre',
    category: 'Celebraciones',
    sub: 'Con base, en cartel o para la copa',
    tags: 'boda bodas comunión bautizo cumpleaños eventos mesa invitados nombres copa etiqueta regalo personalizado',
    description: 'El nombre de cada invitado en su sitio de la mesa, en el borde de la copa o sobre el regalo. Dinos los nombres, los colores y si quieres añadir un detalle, como una flor o un corazón.',
    models: [
      {
        name: 'Con base',
        images: [
          [ 'nombre-todos', 'Pablo, Lucía, Valeria y Alba, cuatro nombres de colores con su base' ],
          [ 'nombre-valeria', 'Valeria en dorado sobre fondo y base granates' ],
          [ 'nombre-elena', 'Elena en blanco con una ramita verde y base a juego' ],
          [ 'nombre-pablo', 'Pablo en azul con un corazón rosa y base blanca' ],
          [ 'nombre-mateo', 'Mateo en blanco sobre fondo rosa y base blanca' ],
          [ 'nombre-lucia', 'Lucía en dorado con base negra' ],
          [ 'nombre-alba', 'Alba en naranja con una margarita y base crema' ]
        ]
      },
      {
        name: 'Cartel',
        images: [ [ 'nombre-carmen', 'Cartel crema con el nombre Carmen, un filo dorado y dos ramas de olivo' ] ]
      },
      {
        name: 'Para la copa',
        images: [ [ 'nombre-martin', 'Nombre Martín en azul encajado en el borde de una copa' ] ]
      },
      {
        name: 'Para el regalo',
        images: [ [ 'nombre-sofia', 'Etiqueta con el nombre Sofía y un corazón sobre una caja de regalo' ] ]
      }
    ],
    cover: 'nombre-todos',
    personaliza: 'Nombre, colores y detalle'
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
    models: [
      {
        name: 'Cielo nocturno',
        images: [
          [ '~ig-domino', 'Cajas verde y azul del dominó', 'domino-cielo' ],
          [ 'domino-cielo', 'Caja azul del dominó con el título en amarillo', '~ig-domino' ],
          [ 'domino-cielo-juego', 'Las 28 fichas azules con estrellas amarillas', false ],
          [ 'domino-cielo-fichas', 'Cuatro fichas azules con estrellas en lugar de puntos', false ],
          [ 'domino-cielo-abierta', 'Caja azul con la tapa corredera a medio abrir', '~domino-duo' ],
          [ '~domino-duo', 'Dominós de cielo nocturno y sandía en sus cajas', 'domino-cielo-abierta' ]
        ]
      },
      {
        name: 'Sandía',
        images: [
          [ 'domino-sandia', 'Caja verde del dominó con la tapa roja', '~ig-domino' ],
          [ '~ig-domino', 'Cajas verde y azul del dominó', 'domino-sandia' ],
          [ 'domino-sandia-juego', 'Las 28 fichas rojas y verdes con pepitas negras', false ],
          [ 'domino-sandia-fichas', 'Cuatro fichas rojas con pepitas en lugar de puntos', false ],
          [ 'domino-sandia-abierta', 'Caja verde con la tapa corredera a medio abrir', '~domino-duo' ],
          [ '~domino-duo', 'Dominós de cielo nocturno y sandía en sus cajas', 'domino-sandia-abierta' ]
        ]
      }
    ],
    cover: '~ig-domino',
    personaliza: 'Sandía o cielo nocturno'
  },
  {
    id: 'llaveros',
    name: 'Llaveros personalizados',
    category: 'Regalos',
    sub: 'Nombres, dibujos o logotipos',
    tags: 'llavero empresa eventos negocio personalizado daruma kitsune maneki japonés animales flamenco radiocasete tiburón mascota gimnasio pesas gato',
    description: 'Desde un pequeño animal articulado hasta el logo de tu negocio. Dinos qué motivo quieres, cuántas unidades necesitas y qué colores tienes en mente.',
    wall: 'llaveros-personalizados-impresion-3d-1319371697',
    reel: 'DgnoExhxTuH',
    models: [
      {
        name: 'Japoneses',
        images: [
          [ '~llaveros-clasicos', 'Llaveros Daruma, Kitsune y Maneki impresos en color', false ],
          [ '~maneki', 'Llavero de gato japonés con su anilla', false ]
        ]
      },
      { name: 'Beach Club', images: [ [ 'llavero-beach', 'Llavero de flamenco y palmera con el texto «beach Club»' ] ] },
      { name: 'Retro Wave', images: [ [ 'llavero-retro', 'Llavero de radiocasete con el texto «retro Wave»' ] ] },
      { name: 'Surf Crew', images: [ [ 'llavero-surf', 'Llavero de tiburón sobre una tabla con el texto «surf Crew»' ] ] },
      { name: 'Cerezas', images: [ [ 'llavero-cerezas', 'Llavero de dos cerezas rojas con rabillo y hoja verdes' ] ] },
      { name: 'Perro globo', images: [ [ 'llavero-globo', 'Llavero de perro hecho con globos en verde azulado' ] ] },
      { name: 'Huella', images: [ [ 'llavero-huella', 'Llavero redondo verde con la huella de una mascota' ] ] },
      { name: 'Lazo', images: [ [ 'llavero-lazo', 'Llavero con forma de lazo plisado en color crema' ] ] },
      { name: 'Loto', images: [ [ 'llavero-loto', 'Llavero con forma de flor de loto en color crema' ] ] },
      { name: 'Mancuerna', images: [ [ 'llavero-mancuerna', 'Llavero de mancuerna hexagonal en gris oscuro' ] ] },
      { name: 'Ola', images: [ [ 'llavero-ola', 'Llavero azul de esquinas redondas con una ola blanca' ] ] }
    ],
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
    id: 'flores-planas',
    name: 'Flores planas',
    category: 'Regalos',
    sub: 'Caladas o macizas, con «Te amo»',
    tags: 'flor te amo san valentín aniversario día de la madre ramo rosas regalo pareja calada maciza',
    description: 'Una flor plana con «Te amo» en el tallo, para acompañar un ramo, una carta o un regalo. Puede ir calada, solo con el contorno, o maciza, con los pétalos rellenos de color.',
    models: [
      { name: 'Rosa', images: [ [ 'flor-plana-rosa', 'Rosa plana en rojo, calada y maciza, con «Te amo» en el tallo' ] ] },
      { name: 'Tulipán', images: [ [ 'flor-plana-tulipan', 'Tulipán plano en rosa, calado y macizo, con «Te amo» en el tallo' ] ] },
      { name: 'Margarita', images: [ [ 'flor-plana-margarita', 'Margarita plana en blanco y crema, calada y maciza, con «Te amo» en el tallo' ] ] },
      { name: 'Clavel', images: [ [ 'flor-plana-clavel', 'Clavel plano en tonos coral, calado y macizo, con «Te amo» en el tallo' ] ] },
      { name: 'Cala', images: [ [ 'flor-plana-cala', 'Cala plana en blanco y crema, calada y maciza, con «Te amo» en el tallo' ] ] },
      { name: 'Loto', images: [ [ 'flor-plana-loto', 'Flor de loto plana en rosa y morado, calada y maciza, con «Te amo» en el tallo' ] ] },
      { name: 'Girasol', images: [ [ 'flor-plana-girasol', 'Girasol plano, calado y macizo, con «Te amo» en el tallo' ] ] },
      { name: 'Orquídea', images: [ [ 'flor-plana-orquidea', 'Orquídea plana en morado, calada y maciza, con «Te amo» en el tallo' ] ] },
      { name: 'Amapola', images: [ [ 'flor-plana-amapola', 'Amapola plana en rojo, calada y maciza, con «Te amo» en el tallo' ] ] },
      { name: 'Nomeolvides', images: [ [ 'flor-plana-nomeolvides', 'Nomeolvides plano en azul, calado y macizo, con «Te amo» en el tallo' ] ] }
    ],
    images: [ [ 'flor-plana-todas', 'Seis flores planas en fila: rosa, margarita, girasol, loto, amapola y nomeolvides' ] ],
    cover: 'flor-plana-todas',
    personaliza: 'Flor y acabado, calado o macizo'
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
      [ 'studio-mesa-bis', 'Soporte de mesa visto desde el otro lado, con los huecos para servilletas y cubiertos' ]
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
    images: [ [ '~ig-cajas', 'Tres cajitas de regalo verdes con asa', false ] ],
    illustration: true,
    cover: '~ig-cajas',
    personaliza: 'Diseño de la caja y sorpresa'
  },
  {
    id: 'cubo',
    name: 'Cubo infinito de dos tactos',
    category: 'Escritorio',
    sub: 'Puntos en unas caras, líneas en otras',
    tags: 'sensorial fidget antiestrés juguete manos relieve plegable infinito',
    description: 'Un cubo articulado que se pliega sobre sí mismo una y otra vez. Unas caras llevan puntos y otras líneas, así que notas el cambio con los dedos, sin mirar.',
    images: [ [ 'cubo-tactos', 'Cubo articulado amarillo en tres posiciones, con caras de puntos y de líneas' ] ],
    cover: 'cubo-tactos',
    personaliza: 'Color'
  },
  {
    id: 'boda',
    name: 'Cartel de boda',
    category: 'Celebraciones',
    sub: 'Texto y motivos en relieve',
    tags: 'novios dedicatoria regalo mariposas ceremonia bodas pañuelos lágrimas arroz pétalos varitas',
    description: 'Un mensaje para los pañuelos, los pétalos o la salida de la ceremonia. Componemos el texto junto con el motivo que elijas y te enseñamos el diseño antes de imprimirlo.',
    wall: 'cartel-de-boda-personalizable-impresion-3d-1320882224',
    models: [
      {
        name: 'Mariposas',
        images: [ [ 'cartel-mariposas', 'Cartel con mariposas y el texto «Porque sabemos que no es algo que se te ha metido en el ojo»' ] ]
      },
      {
        name: 'Hojas',
        images: [ [ 'cartel-hojas', 'Cartel con hojas doradas y el texto «Lánzalos con cariño al grito de ¡Vivan los novios!»' ] ]
      },
      {
        name: 'Flores',
        images: [ [ 'cartel-flores', 'Cartel hexagonal con flores granates y el título «Lágrimas de felicidad»' ] ]
      },
      {
        name: 'Varitas',
        images: [ [ 'cartel-varitas', 'Cartel con dos varitas cruzadas y el título «Que ondee el amor»' ] ]
      }
    ],
    cover: 'cartel-mariposas',
    personaliza: 'Texto, motivo y colores'
  },
  {
    id: 'tarta',
    name: 'Toppers para tarta',
    category: 'Celebraciones',
    sub: 'Nombres, frases y edades',
    tags: 'topper pastel cumpleaños comunión aniversario boda dinosaurio fútbol balón león fresa corona cerveza vino',
    description: 'Un nombre, una edad o esa frase que solo entendéis en casa. Cuéntanos el tema de la celebración y el ancho que quieres para el adorno.',
    wall: 'toppers-personalizados-para-tarta-1327228848',
    models: [
      {
        name: 'Con número',
        images: [
          [ 'tarta-fresa', 'Número 3 con aspecto de fresa y el nombre Olivia sobre una tarta' ],
          [ 'tarta-margarita', 'Número 4 con una margarita y el nombre Emma sobre una tarta' ],
          [ 'tarta-corona', 'Número 7 dorado con corona y el nombre Sofía sobre una tarta' ]
        ]
      },
      {
        name: 'Con dibujo',
        images: [
          [ 'tarta-dino', 'Dinosaurio con «¡Feliz cumple!» y el nombre Hugo sobre una tarta' ],
          [ 'tarta-balon', 'Balón de fútbol con «¡Feliz cumple!» y el nombre Mateo sobre una tarta' ],
          [ 'tarta-leon', 'León con «¡Feliz cumple!» y el nombre Leo sobre una tarta' ]
        ]
      },
      {
        name: 'Con frase',
        images: [
          [ 'tarta-canas', 'Dos jarras de cerveza y la frase «No cumplo años, ¡cumplo cañas!»' ],
          [ 'tarta-viejoven', 'Gafas con bigote y la frase «Oficialmente Viejoven»' ],
          [ 'tarta-vino', 'Dos copas de vino y la frase «Como el buen vino, ¡mejor con los años!»' ]
        ]
      }
    ],
    cover: 'tarta-fresa',
    personaliza: 'Texto, tema y ancho'
  },
  {
    id: 'lapiz',
    name: 'Toppers para lápiz',
    category: 'Escritorio',
    sub: 'Con nombre o figura',
    tags: 'topper colegio lápices papelería cole niños personalizado regalo pulpo perro fantasma',
    description: 'Pequeños adornos para identificar los lápices de un vistazo. Podemos hacer un nombre en relieve o una figura a juego con tu estuche.',
    wall: 'topper-para-lapiz-1328942354',
    models: [
      {
        name: 'Con figura',
        images: [
          [ 'lapiz-pulpo', 'Pulpo lila sonriente en el extremo de un lápiz' ],
          [ 'lapiz-perrito', 'Perrito blanco sentado en el extremo de un lápiz' ],
          [ 'lapiz-fantasma', 'Fantasma con los brazos abiertos en el extremo de un lápiz' ]
        ]
      },
      {
        name: 'Con nombre',
        images: [
          [ 'lapiz-lucia', 'Nombre Lucía en dorado sobre blanco en el extremo de un lápiz' ],
          [ 'lapiz-hugo', 'Nombre Hugo en blanco sobre negro en el extremo de un lápiz' ]
        ]
      }
    ],
    images: [ [ 'lapiz-todos', 'Lápices con los nombres Lucía y Hugo, un pulpo, un perrito y un fantasma' ] ],
    cover: 'lapiz-todos',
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
      [ '~07_pastillero', 'Pastilleros blancos con cápsulas impresas en la tapa', 'pastillero-duo' ],
      [ 'pastillero-duo', 'Dos pastilleros blancos, uno con una cápsula sonriente y otro con dos cápsulas', '~07_pastillero' ],
      [ '~pastillero-abierto', 'Interior del pastillero con divisiones', 'pastillero-abierto' ],
      [ 'pastillero-abierto', 'Pastillero blanco abierto con ocho huecos', '~pastillero-abierto' ],
      [ 'pastillero-rosa', 'Pastillero rosa con una cápsula azul sonriente en la tapa', false ],
      [ 'pastillero-rosa-abierto', 'Pastillero rosa abierto con ocho huecos', false ],
      [ 'pastillero-rojo', 'Pastillero blanco con cápsulas en rojo y amarillo en la tapa', false ],
      [ 'pastillero-redondo', 'Pastillero de esquinas redondas abierto con ocho huecos', false ]
    ],
    cover: '~07_pastillero',
    personaliza: 'Motivo de la tapa'
  },
  {
    id: 'navidad',
    name: 'Figuras con efecto punto',
    category: 'Hogar',
    sub: 'Colección de Navidad',
    tags: 'figura navideña muñeco oso árbol gnomo pingüino papá noel reno galleta chimenea oca decoración belén',
    description: 'El relieve de estas figuras imita los puntos de un jersey. Elige una para la estantería o combina varios personajes para montar tu escena de Navidad.',
    wall: 'figura-navidena-con-efecto-punto-1324000908',
    models: [
      {
        name: 'Gnomo',
        images: [
          [ '~gnomo', 'Gnomo impreso con gorro rojo y barba blanca', 'punto-gnomo' ],
          [ 'punto-gnomo', 'Gnomo de punto con gorro rojo y barba blanca', '~gnomo' ]
        ]
      },
      {
        name: 'Árbol',
        images: [
          [ '~arbol', 'Árbol impreso con bolas de colores y una estrella', 'punto-arbol' ],
          [ 'punto-arbol', 'Árbol de punto con bolas rojas y doradas y una estrella', '~arbol' ]
        ]
      },
      {
        name: 'Pingüino',
        images: [
          [ '~pinguino', 'Pingüino impreso con gorro y bufanda rojos', 'punto-pinguino' ],
          [ 'punto-pinguino', 'Pingüino de punto con gorro y bufanda rojos', '~pinguino' ]
        ]
      },
      {
        name: 'Oso polar',
        images: [
          [ '~oso', 'Oso polar impreso con gorro y bufanda azules', 'punto-oso' ],
          [ 'punto-oso', 'Oso polar de punto con gorro y bufanda azules', '~oso' ]
        ]
      },
      {
        name: 'Papá Noel',
        images: [
          [ '~noel', 'Papá Noel impreso con textura de punto', 'punto-noel' ],
          [ 'punto-noel', 'Papá Noel de punto con traje rojo y cinturón negro', '~noel' ]
        ]
      },
      {
        name: 'Muñeco de nieve',
        images: [ [ 'punto-muneco', 'Muñeco de nieve de punto con gorro y bufanda en rojo y verde', false ] ]
      },
      {
        name: 'Reno',
        images: [ [ 'punto-reno', 'Reno de punto sentado con una bufanda verde', false ] ]
      },
      {
        name: 'Galleta',
        images: [ [ 'punto-galleta', 'Galleta de jengibre de punto con pajarita y gorro de Navidad', false ] ]
      },
      {
        name: 'Galleta con vestido',
        images: [ [ 'punto-galleta-nina', 'Galleta de jengibre de punto con vestido rojo y lazo', false ] ]
      },
      {
        name: 'Chimenea',
        images: [ [ 'punto-chimenea', 'Piernas de Papá Noel que asoman por una chimenea de punto', false ] ]
      },
      {
        name: 'Oca',
        images: [ [ 'punto-oca', 'Oca de punto vestida de Papá Noel con un saco y una estrella', false ] ]
      }
    ],
    images: [
      [ '~trio-navidad', 'Gnomo, abeto y pingüino impresos con textura de punto', false ],
      [ '~navidad', 'Oca, árbol y chimenea en una bandeja con el mismo efecto punto', false ]
    ],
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
    description: 'Para regalar un billete o una nota escrita a mano. Hay ocho motivos navideños, desde una campana hasta una taza, y cada sobre se cierra con un lazo a cada lado.',
    wall: 'tarjetas-regalo-navidenas-1331168548',
    reel: 'Dgp9pq4K6W5',
    models: [
      {
        name: 'Regalo',
        images: [
          [ '~tarjetas-navidad', 'Sobres rojo y verde con lazos de colores', 'sobre-regalo' ],
          [ 'sobre-regalo', 'Sobre rojo con un regalo y el texto «Feliz Navidad»', '~tarjetas-navidad' ]
        ]
      },
      {
        name: 'Bastones',
        images: [
          [ 'sobre-bastones', 'Sobre verde con dos bastones de caramelo y el texto «Con cariño»', '~tarjetas-navidad' ],
          [ '~tarjetas-navidad', 'Sobres rojo y verde con lazos de colores', 'sobre-bastones' ]
        ]
      },
      { name: 'Árbol', images: [ [ 'sobre-arbol', 'Sobre beige con un árbol y el texto «Feliz Navidad»' ] ] },
      { name: 'Taza', images: [ [ 'sobre-taza', 'Sobre rojo con una taza de chocolate y el texto «Con mucho cariño»' ] ] },
      { name: 'Calcetín', images: [ [ 'sobre-calcetin', 'Sobre verde con un calcetín y el texto «Feliz Navidad»' ] ] },
      { name: 'Luces', images: [ [ 'sobre-luces', 'Sobre azul oscuro con luces de colores y el texto «Felices Fiestas»' ] ] },
      { name: 'Estrella', images: [ [ 'sobre-estrella', 'Sobre azul con una estrella y el texto «Felices Fiestas»' ] ] },
      { name: 'Campana', images: [ [ 'sobre-campanas', 'Sobre verde con una campana y el texto «Feliz Navidad»' ] ] }
    ],
    images: [ [ 'sobre-todos', 'Los ocho sobres navideños en dos columnas', false ] ],
    cover: '~tarjetas-navidad',
    personaliza: 'Ocho motivos navideños'
  },
  {
    id: 'servilleteros',
    name: 'Servilleteros de Navidad',
    category: 'Hogar',
    sub: 'Reno y galleta de jengibre',
    tags: 'mesa servilletas navideños cena navideña',
    description: 'Un reno con bufanda y una galleta de jengibre para la mesa. Las piezas encajan a presión en la base y admiten servilletas de 33 × 33 cm dobladas.',
    wall: 'servilleteros-navidenos-3d-1320368834',
    reel: 'DgUrpFJK5l0',
    models: [
      {
        name: 'Galleta',
        images: [
          [ '~servilletas', 'Las dos figuras con servilletas colocadas', 'servilletero-galleta' ],
          [ 'servilletero-galleta', 'Servilletero de galleta de jengibre con servilletas verdes', '~servilletas' ]
        ]
      },
      {
        name: 'Reno',
        images: [
          [ 'servilletero-reno', 'Servilletero de reno con bufanda rosa y servilletas verdes', '~servilletas' ],
          [ '~servilletas', 'Las dos figuras con servilletas colocadas', 'servilletero-reno' ]
        ]
      }
    ],
    cover: '~servilletas',
    personaliza: 'Diseño y colores',
    note: 'Para servilletas de 33 × 33 cm dobladas.'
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
