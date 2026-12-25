import { ADDRESS, EMAIL, EMAIL_LINK, PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import { formatPercent, formatPrice } from '@/lib/format';
import { FREQUENCY_DISCOUNTS, PRICES, SECOND_BED_BUG_TREATMENT, SEVERITY_MULTIPLIERS } from '@/lib/quote';
import type { PackageId, ServiceId } from '@/lib/quote';
import { LANDLORD_LETTER } from '../guides/who-pays-exterminator';
import type { Translation } from './types';

const price = (amount: number) => formatPrice('en', amount);
const percent = (ratio: number) => formatPercent('en', ratio);
const { apartment, townhouse, commercial, 'detached-small': house } = PRICES;
const phone = `[${PHONE_NUMBER}](${PHONE_LINK})`;

const PRICED_PESTS: [ServiceId, string][] = [
  ['bed-bugs', '[Chinches de cama](pest/bed-bugs)'],
  ['cockroaches', '[Cucarachas](pest/cockroaches)'],
  ['mice', '[Ratones](pest/mice)'],
  ['rats', '[Ratas](pest/rats)'],
  ['ants', '[Hormigas](pest/ants)'],
  ['carpenter-ants', 'Hormigas carpinteras'],
  ['wasps', 'Avispas'],
  ['fleas', 'Pulgas'],
  ['spiders', 'Arañas'],
  ['silverfish', 'Pececillos de plata'],
  ['centipedes', 'Ciempiés'],
  ['earwigs', 'Tijeretas'],
  ['fruit-flies', 'Moscas de la fruta'],
];

const PRICED_PACKAGES: [PackageId, string][] = [
  ['rodent-family', 'Ratones y ratas'],
  ['general-guard', 'Hormigas, arañas y ratones'],
  ['crawling-defense', 'Hormigas, arañas y cucarachas'],
];

const translation: Translation = {
  updated: '2026-12-25',
  topics: 'Plagas y precios',
  ui: {
    skipToContent: 'Ir al contenido',
    mainNavigation: 'Navegación principal',
    breadcrumbs: 'Ruta de navegación',
    menu: 'Menú',
    languages: 'Otros idiomas',
    home: 'Inicio',
    quote: 'Cotización gratis',
    call: 'Llamar',
    whatsapp: 'WhatsApp',
    whatsappMessages: {
      general: 'Hola, tengo un problema de plagas. Esto es lo que vi / Hi, I have a pest problem. Here is what I saw: ',
      photo: 'Hola, le mando una foto. ¿Me puede decir qué es? / Hi, here is a photo. Can you tell me what this is? ',
      about: (page, pageInEnglish) => `Hola, leí la página "${page}" en español. Esto es lo que vi / Hi, I read the page "${pageInEnglish}" in Spanish. Here is what I saw: `,
    },
    emergency: 'Emergencias las 24 horas:',
    emergencyLabel: 'Emergencia',
    quickContact: 'Contacto rápido',
    googleRating: (rating, reviewCount) => `${rating} en Google (${reviewCount} reseñas)`,
    faq: 'Preguntas frecuentes',
    onThisPage: 'En esta página',
    photo: 'Foto recortada:',
    publicDomain: 'dominio público',
    footerCta: {
      general: {
        title: '¿Tiene una plaga en casa?',
        text: 'Cuéntenos qué vio. La inspección es gratis. Le decimos qué hacer y cuánto cuesta. Atendemos en francés y en inglés.',
      },
    },
    footerText: 'Exterminador en LaSalle desde 2020. Tratamos apartamentos, casas y comercios en todo el Gran Montreal.',
    privacy: 'Privacidad (en inglés)',
    terms: 'Condiciones del servicio (en inglés)',
    accessibility: 'Accesibilidad (en inglés)',
    rights: 'Todos los derechos reservados.',
    backToTop: 'Volver arriba',
    print: 'Imprimir esta página',
    copyText: 'Copiar el texto',
    copied: 'Texto copiado.',
    copyFailed: 'No se pudo copiar. Seleccione el texto y cópielo a mano.',
  },
  pages: {
    home: {
      title: 'Exterminador en Montreal y LaSalle | SN Pest Control',
      description: 'Exterminador en LaSalle, Montreal: chinches de cama, cucarachas, ratones, ratas y hormigas. Precios con impuestos incluidos. Cotización gratis: 514-582-4400.',
      name: 'Inicio',
      cardText: 'Qué plagas tratamos, cómo es una visita y cómo contactarnos.',
      heading: 'Control de plagas y exterminador en Montreal',
      summary: `SN Pest Control es una empresa pequeña de control de plagas, establecida en LaSalle desde 2020. Tratar un apartamento cuesta desde ${price(apartment.mice)} si son ratones, ratas, cucarachas u hormigas, y desde ${price(apartment['bed-bugs'])} si son chinches de cama, con impuestos incluidos. La inspección es gratis y usted sabe el precio antes de que empecemos.`,
      imageAlt: 'SN Pest Control, exterminador en LaSalle, Montreal',
      sections: [
        {
          heading: 'Qué plagas tratamos',
          blocks: [
            {
              list: [
                '[Chinches de cama](pest/bed-bugs). Revisamos la cama, los muebles y los zócalos antes de elegir el tratamiento, y le damos una lista para preparar la casa.',
                '[Cucarachas](pest/cockroaches). Ponemos cebo en gel en las grietas, debajo del fregadero y detrás de los electrodomésticos.',
                '[Ratones](pest/mice) y [ratas](pest/rats). Buscamos por dónde entran, ponemos trampas o estaciones de cebo cerradas con llave y después tapamos los huecos.',
                '[Hormigas](pest/ants). Seguimos la fila hasta el nido.',
              ],
            },
            'También tratamos avispas, arañas, pulgas y otros insectos. Si no reconoce lo que vio, mándenos una foto [por WhatsApp](whatsapp) y le decimos qué es.',
            'Mucha gente llama a todo esto fumigación. Según la plaga, ponemos cebo o trampas, o aplicamos un insecticida.',
          ],
        },
        {
          heading: 'Cómo es una visita',
          blocks: [
            {
              steps: [
                'Usted llama o escribe por WhatsApp. Una foto ayuda mucho. Ponga una moneda al lado del insecto o de los excrementos para que se vea el tamaño.',
                'Inspeccionamos para confirmar la especie y ver de dónde viene, y le damos el precio. Usted no está obligado a aceptarlo.',
                'Antes del tratamiento le decimos qué preparar y cuánto tiempo hay que estar fuera.',
                'Si la plaga vuelve durante la garantía, regresamos sin costo.',
              ],
            },
            'La garantía dura normalmente de 30 a 90 días, según la plaga, y se aplica solo si usted siguió los pasos de preparación. Vea también la lista de [precios](prices).',
          ],
        },
        {
          heading: 'Atendemos en francés y en inglés',
          blocks: [
            'Son los dos idiomas que usamos por teléfono, por escrito y en la visita. No podemos prometerle una persona que hable español.',
            'Si le cuesta hablar francés o inglés, escríbanos [por WhatsApp](whatsapp) y mande fotos del insecto y del lugar donde lo vio. El mensaje ya empieza con una frase en español y la misma en inglés. Para la llamada o el día de la visita, un familiar o un amigo puede ayudarle a traducir.',
          ],
        },
        {
          heading: 'Dónde trabajamos',
          blocks: [
            'Vamos a toda la isla de Montreal, a Laval y a la Rive-Sud (la orilla sur), hasta 50 km del centro.',
            'En una emergencia, calcule que llegamos en 2 a 4 horas en el Gran Montreal. Llame en vez de escribir si tiene chinches de cama activas, una rata dentro de la casa o un avispero cerca de una puerta.',
            'Las chinches de cama no se tratan en esa primera visita. En Montreal, el exterminador debe inspeccionar primero y avisar por escrito a los residentes al menos 3 días antes del tratamiento ([reglamento 03-096](https://montreal.ca/en/reglements-municipaux/recherche/60d7656afd6531443f578d96), en francés).',
          ],
        },
        {
          heading: 'Cómo contactarnos',
          blocks: [
            {
              list: [
                `Teléfono, con línea de emergencia las 24 horas: ${phone}`,
                'WhatsApp: [mande su mensaje y sus fotos](whatsapp)',
                `Correo electrónico: [${EMAIL}](${EMAIL_LINK})`,
                `Dirección: ${ADDRESS.street}, LaSalle, ${ADDRESS.city} (${ADDRESS.province}) ${ADDRESS.postalCode}`,
                '[Calculadora de precios](quote), en inglés: da un estimado en menos de un minuto',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: '¿Hablan español?',
          answer: 'No se lo podemos asegurar. Las llamadas y las visitas son en francés o en inglés. Puede escribirnos por WhatsApp con fotos, y un familiar o un amigo puede ayudarle por teléfono.',
        },
        {
          question: '¿Cuánto cuesta un exterminador en Montreal?',
          answer: `Con nosotros, un apartamento cuesta desde ${price(apartment.spiders)} para arañas, desde ${price(apartment.mice)} para ratones, ratas, cucarachas u hormigas, y desde ${price(apartment['bed-bugs'])} para chinches de cama o un avispero. Los impuestos están incluidos. Una infestación más grande cuesta más.`,
        },
        {
          question: '¿Quién paga, el dueño o el inquilino?',
          answer: 'En Quebec, la regla general es que paga el dueño. Si demuestra que el inquilino causó el problema, puede tocarle pagar al inquilino. La guía [quién paga al exterminador](guide/who-pays-exterminator) lo explica y trae una carta en francés para avisar al dueño.',
        },
        {
          question: '¿Hay que salir de la casa durante el tratamiento?',
          answer: 'Sí, si aplicamos un pesticida. En Quebec, las personas y las mascotas deben estar fuera durante la aplicación, y le decimos a qué hora puede volver. Para poner una trampa o tapar un hueco no hace falta salir.',
        },
      ],
    },
    'pest/bed-bugs': {
      title: 'Exterminador de chinches de cama en Montreal',
      description: `¿Puntos negros en el colchón o picaduras al despertar? Qué revisar, qué hacer esta noche y cómo tratamos las chinches. Desde ${price(apartment['bed-bugs'])}. 514-582-4400.`,
      name: 'Chinches',
      cardText: 'Cómo encontrarlas, qué hacer esta noche y cómo preparar el apartamento.',
      heading: 'Tratamiento contra chinches de cama en Montreal',
      summary: `Una chinche viva, una piel vacía o puntos negros en las costuras del colchón quieren decir que tiene chinches de cama. Siga durmiendo en el mismo cuarto, no rocíe nada y guarde una en una bolsa transparente. Después llámenos al ${phone}. La inspección es gratis.`,
      imageAlt: 'Chinche de cama marrón y ovalada, vista de lado sobre la piel',
      sections: [
        {
          heading: 'Qué hacer hoy',
          blocks: [
            {
              steps: [
                'Con una linterna, revise las costuras y la parte de abajo del colchón, la base de la cama (box spring), la cabecera y los zócalos.',
                'Si encuentra un insecto, métalo en una bolsa con cierre, tómele una foto y mándela [por WhatsApp](whatsapp).',
                'Si alquila, avise hoy al dueño por escrito. La [Ciudad de Montreal](https://montreal.ca/en/topics/bed-bugs) pide a los inquilinos que no traten el problema por su cuenta.',
                'Meta las sábanas y la ropa en bolsas cerradas antes de sacarlas del cuarto. Páselas por la secadora en el ciclo más caliente, al menos 30 minutos.',
                'Deje el colchón y el sofá donde están. Si los mueve, o si se va a dormir a la sala, puede llevar las chinches a otro cuarto.',
              ],
            },
            'No use insecticida de la tienda. La salud pública de Montreal lo desaconseja en un [folleto en español](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_DepliantPesticides_ESP.pdf), porque puede irritar la piel, dificultar la respiración y empujar a los insectos hacia otras partes del edificio.',
          ],
        },
        {
          heading: 'Cómo reconocer las chinches',
          blocks: [
            'Una chinche adulta mide de 4 a 7 mm, como una semilla de manzana. Es ovalada, plana y marrón, y se pone roja después de comer. No salta ni vuela. Busque estas señales:',
            {
              list: [
                'Puntos negros en las costuras, la base de la cama y las sábanas. Son excrementos y parecen hechos con un marcador.',
                'Pieles vacías y claras en los pliegues del colchón.',
                'Huevos blancos de alrededor de 1 mm, pegados en una grieta o un pliegue.',
              ],
            },
            'Las picaduras no bastan para saberlo. Se parecen a las de mosquito, y unas 3 de cada 10 personas no reaccionan.',
          ],
        },
        {
          heading: 'Cómo tratamos las chinches',
          blocks: [
            'Revisamos la cama, los sofás, los zócalos y los enchufes para ver hasta dónde llegaron. En un edificio recomendamos revisar también los apartamentos de los lados, el de arriba y el de abajo.',
            'En Montreal, el exterminador debe inspeccionar primero y avisar por escrito a los residentes al menos 3 días antes del tratamiento ([reglamento 03-096](https://montreal.ca/en/reglements-municipaux/recherche/60d7656afd6531443f578d96), en francés).',
            'Los productos que aplicamos están registrados por Health Canada, el ministerio de salud federal, y los usamos según la etiqueta. Durante la aplicación, las personas y las mascotas deben estar fuera. La [salud pública de Montreal](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/punaises-de-lit) aconseja esperar al menos 6 horas para volver, hasta 12 horas para los niños y las personas con alergias o problemas respiratorios, y hasta 24 horas para los bebés y las mujeres embarazadas. El técnico le dice la hora exacta según el producto.',
            'Al volver, ventile y no camine descalzo durante 48 horas. Puede dormir en su cama, con sábanas recién salidas de la secadora. Un huevo puede tardar hasta 17 días en abrirse, así que a veces hace falta un segundo tratamiento.',
          ],
        },
        {
          heading: 'Cómo preparar el apartamento',
          blocks: [
            {
              list: [
                'Pase la ropa de cama, la ropa y las cortinas por la secadora y guárdelas en bolsas cerradas.',
                'Vacíe los cajones y los clósets de los cuartos.',
                'Separe los muebles de las paredes.',
                'Aspire el colchón, la base y los zócalos. Tire la bolsa de la aspiradora dentro de otra bolsa cerrada.',
                'Díganos si tiene mascotas, un acuario o una persona con dificultad para moverse.',
              ],
            },
          ],
        },
        {
          heading: 'Precio y garantía',
          blocks: [
            `Desde ${price(apartment['bed-bugs'])} en un apartamento y desde ${price(house['bed-bugs'])} en una casa, con impuestos incluidos. Un segundo tratamiento, si hace falta, cuesta ${price(SECOND_BED_BUG_TREATMENT)}. El monto depende del número de cuartos y de cuántas chinches haya. La garantía dura normalmente de 30 a 90 días.`,
          ],
        },
        {
          heading: 'Si usted alquila',
          blocks: [
            'En Montreal, cuando el dueño recibe su aviso debe llamar de inmediato a un exterminador y dejarlo revisar todo el edificio. Si no hace nada, llame al 311. El exterminador [declara el tratamiento a la Ciudad](https://montreal.ca/en/declare-bedbug-extermination-work); usted no llena ningún formulario. La guía [quién paga al exterminador](guide/who-pays-exterminator) trae una carta en francés para copiar.',
          ],
        },
      ],
      faqs: [
        {
          question: '¿La secadora mata las chinches?',
          answer: 'Sí, y es el mejor método para la ropa y las sábanas: al menos 30 minutos en el ciclo más caliente, a 50 °C o más. Si solo lava la ropa, algunas pueden quedar vivas.',
        },
        {
          question: '¿Tengo que botar el colchón?',
          answer: 'No necesariamente. Se puede aspirar, tratar con vapor y meter en una funda contra chinches. Si está roto y lo bota, envuélvalo, hágale cortes y escriba encima "punaises / bed bugs" para que nadie se lo lleve.',
        },
        {
          question: '¿Las chinches transmiten enfermedades?',
          answer: 'Que se sepa, no, según [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-what-are-they.html). Las picaduras dan comezón y pueden tardar hasta 14 días en aparecer. Si la piel se infecta o se hincha mucho, llame a Info-Santé al 811.',
        },
      ],
    },
    'pest/cockroaches': {
      title: 'Exterminador de cucarachas en Montreal | SN Pest Control',
      description: `¿Cucarachas en la cocina? Cómo reconocer la especie, dónde poner trampas adhesivas esta noche y cómo actúa el cebo en gel. Desde ${price(apartment.cockroaches)}. 514-582-4400.`,
      name: 'Cucarachas',
      cardText: 'Dónde poner las trampas, por qué evitar el aerosol y cómo actúa el gel.',
      heading: 'Control de cucarachas en casas y apartamentos de Montreal',
      summary: 'La cucaracha pequeña, marrón claro y con dos rayas oscuras detrás de la cabeza vive y se reproduce dentro de la casa. Ponga trampas adhesivas detrás del refrigerador y debajo del fregadero, y no use aerosol. Nosotros ponemos después cebo en gel donde se esconden.',
      imageAlt: 'Cucaracha alemana marrón de antenas largas, vista desde arriba sobre un piso',
      sections: [
        {
          heading: 'Qué hacer esta noche',
          blocks: [
            {
              steps: [
                'Atrape una en un frasco o tómele una foto clara desde arriba. El tratamiento depende de la especie.',
                'Ponga trampas adhesivas contra la pared, detrás del refrigerador, debajo del fregadero y al lado de la estufa. Numérelas y mire al día siguiente cuál atrapó más.',
                'Lave los platos, limpie la grasa alrededor de la estufa, saque la basura y guarde el plato de la mascota.',
                'Repare las llaves y los tubos que gotean, o avise al dueño.',
              ],
            },
          ],
        },
        {
          heading: 'Cómo reconocerlas',
          blocks: [
            'En la ciudad casi siempre es la cucaracha alemana, que mide de 13 a 16 mm y vive en cocinas y baños cálidos. Busque también:',
            {
              list: [
                'Manchitas oscuras (excrementos) en las esquinas y las bisagras de los gabinetes.',
                'Cápsulas de huevos de color beige, de unos 8 mm, detrás de un electrodoméstico.',
                'Cucarachas de 3 mm sin alas. Acaban de nacer, así que se están reproduciendo en su casa o muy cerca.',
              ],
            },
            'Si las ve en pleno día, probablemente ya son demasiadas para sus escondites. Si la que vio es mucho más grande, puede ser la americana (unos 5 cm) o la oriental (unos 3 cm, casi negra). Esas suelen subir del sótano o de los desagües, y el gel en la cocina no basta.',
          ],
        },
        {
          heading: 'Cómo tratamos las cucarachas',
          blocks: [
            'Identificamos la especie y revisamos la cocina, el baño y los huecos por donde pasan los tubos. Para la cucaracha alemana ponemos gotitas de cebo en gel en las grietas, en las bisagras, debajo del fregadero y detrás de los electrodomésticos. De noche salen, comen el cebo y mueren.',
            'Según [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html), mueren entre 48 y 96 horas después de comer el cebo. Para ver una diferencia clara hacen falta 7 días o más, según la Universidad de California. Puede hacer falta otra visita, porque la hembra carga sus huevos de 20 a 30 días y las crías nacen después.',
          ],
        },
        {
          heading: 'Antes y después de la visita',
          blocks: [
            {
              list: [
                'Vacíe el gabinete del fregadero y los cajones cerca de la estufa.',
                'Limpie la grasa alrededor y detrás de la estufa. Si la encuentran, no comen el cebo.',
                'Guarde la comida en recipientes cerrados.',
                'Deje las trampas en su lugar, con sus números.',
                'Díganos qué productos ya roció y dónde.',
              ],
            },
            'Después, limpie los mostradores y el piso como siempre, pero no toque las gotas de gel ni rocíe nada cerca. En Quebec, las personas y las mascotas deben estar fuera mientras se aplica un pesticida. El técnico le dice a qué hora volver.',
          ],
        },
        {
          heading: 'Si alquila o si el vecino también tiene',
          blocks: [
            'Las cucarachas pasan de un apartamento a otro por los tubos y las grietas, y si se trata uno solo pueden volver. La salud pública de Montreal pide a los dueños que hagan tratar [todo el edificio](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf) (folleto en francés).',
            'Avise al dueño por escrito aunque haya visto una sola. Si no hace nada, mande el aviso por correo certificado y guarde el recibo. Si en 10 días hábiles nada ha cambiado, llame al 311 para quejarse. La guía [quién paga al exterminador](guide/who-pays-exterminator) trae la carta en francés.',
          ],
        },
        {
          heading: 'Precio y garantía',
          blocks: [
            `Un apartamento cuesta desde ${price(apartment.cockroaches)}, con impuestos incluidos, y más si la infestación es grande o hay varios apartamentos. La garantía dura normalmente de 30 a 90 días. Vea todos los [precios](prices).`,
          ],
        },
      ],
      faqs: [
        {
          question: '¿Funcionan las bombas insecticidas?',
          answer: 'No. La [Universidad Estatal de Carolina del Norte](https://news.ncsu.edu/2019/01/27/bug-bombs-are-ineffective) probó cuatro productos en 20 apartamentos y un mes después había tantas cucarachas como antes. En otros 10 tratados con gel, el número bajó claramente. El aerosol de la tienda mata unas pocas y manda a las demás a las paredes o al apartamento de al lado.',
        },
        {
          question: '¿Es normal ver cucarachas después del tratamiento?',
          answer: 'Sí, durante unos días. Primero tienen que comer el cebo, y pueden nacer crías de los huevos que quedaban. Si dos semanas después las trampas siguen atrapando la misma cantidad, llámenos.',
        },
        {
          question: '¿Por qué tengo cucarachas si mi casa está limpia?',
          answer: 'Llegan por las paredes, en un electrodoméstico usado o en una caja del supermercado. Limpiar no evita que entren, pero ayuda mucho al tratamiento, porque comen el cebo cuando no encuentran otra cosa.',
        },
        {
          question: '¿Afectan la salud?',
          answer: 'Sus excrementos y restos se mezclan con el polvo y pueden causar o empeorar el asma y la rinitis alérgica, según la [salud pública de Montreal](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes). Para preguntas de salud, llame a Info-Santé al 811.',
        },
      ],
    },
    'pest/mice': {
      title: 'Exterminador de ratones en Montreal | SN Pest Control',
      description: `¿Excrementos en la cocina o ruidos en la pared? Por dónde entran los ratones, qué hacer esta noche y cómo tapamos los huecos. Desde ${price(apartment.mice)}. 514-582-4400.`,
      name: 'Ratones',
      cardText: 'Las señales, las trampas para esta noche y los huecos que hay que tapar.',
      heading: 'Control de ratones en apartamentos y casas de Montreal',
      summary: 'Si vio un ratón, busque excrementos de 3 a 6 mm debajo del fregadero y detrás de la estufa. Si hay, ponga trampas a lo largo de las paredes esta misma noche. Después hay que tapar todos los huecos de más de 6 mm, porque si quedan abiertos entrarán otros.',
      imageAlt: 'Ratón gris de orejas grandes y redondas comiendo semillas',
      sections: [
        {
          heading: 'Señales de que hay ratones',
          blocks: [
            {
              list: [
                'Excrementos del tamaño de un grano de arroz debajo del fregadero, detrás de la estufa o al fondo de la despensa. Si miden 13 mm o más, es más probable que sean de [rata](pest/rats).',
                'Ruidos en la pared o en el techo por la noche.',
                'Bolsas de arroz o de cereal con una esquina roída.',
                'Un nido hecho de papel, tela o aislante, en un cajón o detrás de una caja.',
              ],
            },
          ],
        },
        {
          heading: 'Qué hacer esta noche',
          blocks: [
            {
              steps: [
                'Mueva la estufa y el refrigerador, abra el gabinete del fregadero y busque los excrementos. Ahí van las trampas.',
                'Ponga una trampa de resorte por cada metro de pared donde vea excrementos. El lado del cebo debe tocar la pared.',
                'Como cebo, use muy poca mantequilla de maní.',
                'Guarde el cereal, el arroz y la comida de las mascotas en recipientes de metal o de vidrio.',
                'Si alquila, escriba hoy al dueño. En general, [él paga al exterminador](guide/who-pays-exterminator).',
              ],
            },
          ],
        },
        {
          heading: 'Por dónde entran',
          blocks: [
            'Un ratón pasa por un hueco de 6 mm, el ancho de un lápiz. En los dúplex y los tríplex suele haber huecos alrededor de la plomería, y los ratones siguen los tubos de un piso a otro. Revisamos primero estos lugares:',
            {
              list: [
                'los tubos debajo del fregadero y detrás del inodoro',
                'la tubería de gas y el enchufe detrás de la estufa',
                'la salida de aire de la secadora',
                'la parte de abajo de la puerta del balcón y de la del sótano',
              ],
            },
            'El hueco también puede estar en el apartamento del vecino o en un sótano compartido. En ese caso, puede tapar todo y seguir viendo ratones.',
          ],
        },
        {
          heading: 'Cómo tratamos los ratones',
          blocks: [
            'Empezamos por la cocina y seguimos los tubos. Ponemos trampas contra las paredes, cerca de los excrementos. Si hace falta cebo, es sólido y va en una estación cerrada con llave. Luego tapamos los huecos que podemos alcanzar: los pequeños con lana de acero y sellador, los grandes con metal o cemento.',
            'Antes de la visita, vacíe el gabinete del fregadero y el cajón de la estufa. Deje sus trampas donde están y díganos cuántos ratones atrapó. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html) aconseja volver a poner trampas 2 o 3 semanas después para atrapar a las crías.',
          ],
        },
        {
          heading: 'Cómo limpiar los excrementos',
          blocks: [
            'No barra ni aspire excrementos secos. Estos pasos siguen los consejos de los [CDC de Estados Unidos](https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html) y de la [Agencia de Salud Pública de Canadá](https://www.canada.ca/en/public-health/services/diseases/hantaviruses/prevention-hantavirus-infection.html).',
            {
              steps: [
                'Abra las ventanas y salga del cuarto durante 30 minutos.',
                'Póngase guantes de goma o de plástico, y una mascarilla N95 si el lugar es cerrado.',
                'Moje los excrementos con desinfectante, o con una mezcla recién hecha de una parte de cloro (eau de Javel) y nueve de agua. Espere 10 minutos. Nunca mezcle cloro con otro limpiador.',
                'Recoja todo con toallas de papel, tírelas en un basurero con tapa y desinfecte alrededor.',
                'Lave los guantes antes de quitárselos y después lávese las manos.',
              ],
            },
          ],
        },
        {
          heading: 'Precio y garantía',
          blocks: [
            `Desde ${price(apartment.mice)} por apartamento, con impuestos incluidos. El precio depende del tamaño del lugar, de cuántos ratones hay y de los huecos que hay que tapar. Si vuelven durante la garantía, normalmente de 30 a 90 días, regresamos sin costo. Vea la lista de [precios](prices).`,
          ],
        },
      ],
      faqs: [
        {
          question: 'Vi un solo ratón. ¿Hay más?',
          answer: 'Muchas veces sí. Limpie los excrementos que encuentre y mire en el mismo lugar al día siguiente. Si hay nuevos, queda por lo menos un ratón.',
        },
        {
          question: '¿Sirven los aparatos de ultrasonido?',
          answer: 'No. Los ratones se acostumbran rápido al sonido. La [Universidad de California](https://ipm.ucanr.edu/home-and-landscape/house-mouse/) dice que hay pocas pruebas de que echen a los ratones que ya están adentro. Tape los huecos.',
        },
        {
          question: '¿El cebo es peligroso para los niños y las mascotas?',
          answer: 'Sí, también es tóxico para ellos. Por eso Quebec exige cebo sólido en una estación que ni las personas ni las mascotas puedan abrir. Si tiene niños pequeños o animales, díganoslo y podemos trabajar con trampas.',
        },
        {
          question: '¿Los ratones transmiten enfermedades?',
          answer: 'Para la mayoría de la gente el riesgo es bajo. El hantavirus es raro, con [seis casos en Quebec](https://www.quebec.ca/en/health/health-issues/a-z/hantavirus-infection) desde 2005. Si le da fiebre, dolor de cabeza y dolores musculares entre 1 y 8 semanas después de limpiar excrementos, vea pronto a un médico y cuénteselo.',
        },
      ],
    },
    'pest/rats': {
      title: 'Exterminador de ratas en Montreal | SN Pest Control',
      description: `¿Una rata en la pared, el sótano o el patio? Por dónde entró, quién debe actuar y cómo cerramos el paso. Desde ${price(apartment.rats)}, impuestos incluidos. 514-582-4400.`,
      name: 'Ratas',
      cardText: 'Qué hacer si hay una rata adentro, de dónde viene y a quién llamar.',
      heading: 'Control de ratas en Montreal',
      summary: `Una rata dentro de la casa entró por una abertura: un desagüe roto, el espacio alrededor de un tubo o una grieta de 12 mm o más. Cierre la puerta de ese cuarto, tome una foto y llámenos al ${phone}. Buscamos por dónde entra, ponemos trampas y después cerramos el hueco.`,
      imageAlt: 'Rata noruega marrón caminando por un patio entre hojas secas y hierba alta',
      sections: [
        {
          heading: 'Qué hacer ahora mismo',
          blocks: [
            {
              steps: [
                'Cierre la puerta del cuarto y tape la rendija de abajo con una toalla. No deje entrar a niños ni a mascotas y no trate de atrapar la rata.',
                'Tome una foto de la rata, o de un excremento al lado de una moneda, y mándela [por WhatsApp](whatsapp).',
                'Busque huecos de 12 mm o más debajo de los fregaderos, alrededor del desagüe del piso, en los cimientos y debajo de las puertas.',
                'Cierre la basura, guarde el alimento de las mascotas en metal o vidrio y no eche restos de comida en el inodoro.',
                'Si alquila, avise hoy al dueño por escrito y guarde una copia.',
              ],
            },
          ],
        },
        {
          heading: 'Cómo distinguir una rata de un ratón',
          blocks: [
            'La rata de las casas de Montreal es la noruega, o rata de alcantarilla. Mire primero los excrementos.',
            {
              table: {
                caption: 'Diferencias entre rata y ratón',
                head: ['Qué mirar', 'Rata noruega', 'Ratón casero'],
                rows: [
                  ['Excrementos', '13 a 20 mm, como un hueso de aceituna', '3 a 6 mm, como un grano de arroz'],
                  ['Cuerpo sin la cola', 'Hasta 28 cm', '6 a 9,5 cm'],
                  ['Orejas', 'Pequeñas', 'Grandes'],
                  ['Hueco por el que pasa', 'Unos 12 mm', '6 mm'],
                ],
              },
            },
            'Las ratas también dejan manchas oscuras de grasa en los tubos y en la parte baja de las paredes. Si los excrementos son pequeños, busque [ratones](pest/mice).',
          ],
        },
        {
          heading: 'De dónde puede venir',
          blocks: [
            {
              list: [
                'En el sótano, cerca del desagüe o del inodoro: un tubo de alcantarilla roto o una conexión que ya no se usa.',
                'En el patio, debajo del cobertizo o del porche: una madriguera.',
                'En una pared o en el techo de un dúplex o tríplex: un espacio alrededor de los tubos, a veces en el apartamento del vecino.',
              ],
            },
            'Según la [Ciudad de Montreal](https://montreal.ca/en/topics/rodent-control), también salen a la superficie cuando se daña una alcantarilla o durante una excavación.',
          ],
        },
        {
          heading: 'Cómo tratamos las ratas',
          blocks: [
            'Una rata dentro de la casa es una emergencia. En el Gran Montreal, calcule que llegamos en 2 a 4 horas. Revisamos el sótano, los tubos, los desagües, las puertas y las paredes de afuera, y le damos el precio antes de empezar.',
            'Ponemos trampas de resorte a lo largo de las paredes. Si hace falta cebo, va en una estación cerrada con llave. Las ratas desconfían de los objetos nuevos, por eso una trampa puede pasar días vacía y a veces hace falta otra visita. Después cerramos las aberturas con metal, malla metálica o cemento. Si hay un tubo de alcantarilla roto, también se necesita un plomero.',
            'Antes de la visita, despeje la base de las paredes del sótano y el espacio debajo de los fregaderos, y deje a perros y gatos en un cuarto cerrado.',
          ],
        },
        {
          heading: 'Quién tiene que actuar',
          blocks: [
            {
              list: [
                'En una vivienda alquilada, el dueño. Avísele por escrito y, si no hace nada, llame al 311.',
                'En una casa propia, usted.',
                'En un parque o un callejón, la Ciudad. Llame al 311.',
              ],
            },
            'La guía [quién paga al exterminador](guide/who-pays-exterminator) explica cuándo le puede tocar pagar al inquilino.',
          ],
        },
        {
          heading: 'Precio y garantía',
          blocks: [
            `La inspección es gratis. El tratamiento cuesta desde ${price(apartment.rats)} por apartamento, con impuestos incluidos. Sube si es una casa, si hay muchas ratas o huecos en los cimientos. Si vuelven durante la garantía, normalmente de 30 a 90 días, regresamos sin costo. Vea los demás [precios](prices).`,
          ],
        },
      ],
      faqs: [
        {
          question: '¿Puede salir una rata por el inodoro?',
          answer: 'Sí. Las ratas nadan muy bien y pueden subir por la alcantarilla o por un tubo roto. Baje la tapa, cierre la puerta del baño y llámenos. Después hay que revisar la conexión a la alcantarilla, y eso le toca al dueño.',
        },
        {
          question: '¿Puedo comprar veneno para ratas?',
          answer: 'En Montreal, desde 2022 los residentes no pueden comprar ni usar productos que contengan [seis raticidas](https://montreal.ca/en/topics/using-pesticides), entre ellos la bromadiolona y el brodifacum. Además, el veneno no cierra el hueco por donde entraron, y Health Canada dice que nunca debe ser el único método.',
        },
        {
          question: '¿Cuánto se tarda en resolver el problema?',
          answer: 'Depende sobre todo de por dónde entran. Si hay un tubo roto, seguirán entrando hasta que se repare. Lo damos por resuelto después de una semana sin capturas ni señales nuevas.',
        },
        {
          question: '¿Qué enfermedades transmiten las ratas?',
          answer: 'Los roedores pueden transmitir leptospirosis, salmonelosis y fiebre por mordedura de rata, según los [CDC de Estados Unidos](https://www.cdc.gov/healthy-pets/rodent-control/index.html). Si lo muerde una rata, llame a Info-Santé al 811.',
        },
      ],
    },
    'pest/ants': {
      title: 'Exterminador de hormigas en Montreal | SN Pest Control',
      description: `¿Hormigas en la cocina? Siga la fila hasta el nido y no use aerosol. Tratamiento desde ${price(apartment.ants)} por apartamento, impuestos incluidos. Llame al 514-582-4400.`,
      name: 'Hormigas',
      cardText: 'Cómo encontrar el nido y saber si son hormigas carpinteras.',
      heading: 'Control de hormigas en casas y apartamentos de Montreal',
      summary: 'La fila de hormigas va del nido a algo que están comiendo. Sígala hasta la grieta por donde salen, guarde la comida y no rocíe nada, porque el insecticida puede dividir una colonia en varias. Si son grandes y negras, pueden ser hormigas carpinteras, que suelen anidar en madera húmeda.',
      imageAlt: 'Hormiga del pavimento de color marrón oscuro sobre una flor de diente de león',
      sections: [
        {
          heading: 'Qué hacer hoy',
          blocks: [
            {
              steps: [
                'Siga la fila antes de limpiarla. Tome una foto del punto exacto donde desaparecen las hormigas.',
                'Guarde el azúcar, la miel, el cereal y la comida seca de las mascotas en recipientes cerrados.',
                'No use aerosol. Mata a las hormigas que se ven, pero deja viva a la reina y estropea el cebo que pondríamos después.',
                'Limpie los mostradores, saque la basura y enjuague los envases del reciclaje.',
                '[Mándenos una foto](whatsapp) de una hormiga al lado de una moneda. El tamaño nos ayuda a saber qué especie es.',
              ],
            },
          ],
        },
        {
          heading: 'Hormiga del pavimento u hormiga carpintera',
          blocks: [
            'Son las dos hormigas más comunes aquí. La del pavimento molesta en la cocina. La carpintera muchas veces indica que hay madera húmeda en alguna parte.',
            {
              table: {
                caption: 'Cómo distinguirlas',
                head: ['Pista', 'Del pavimento', 'Carpintera'],
                rows: [
                  ['Tamaño', 'Pequeña', 'Obreras de 6 a 16 mm'],
                  ['Color', 'Marrón o negra', 'Negra, a veces con rojo o marrón'],
                  ['Nido', 'Debajo de losas y asfalto, cerca de los cimientos', 'Madera húmeda, paredes, ático, aislante'],
                  ['Qué deja', 'Montoncitos de arena en forma de cráter', 'Montoncitos de aserrín'],
                  ['Daños', 'Ninguno en la madera', 'Túneles en la madera'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Cómo saber si el nido está dentro de la casa',
          blocks: [
            'En enero las hormigas no vienen del patio. Si las ve en pleno invierno, la colonia está probablemente en una pared, en el ático o debajo de un piso con calefacción. Si salen muchas hormigas con alas dentro de la casa, el nido probablemente también está adentro.',
            'Una sola hormiga en primavera suele ser una exploradora que busca comida. Limpie el mostrador y vigile ese punto unos días.',
          ],
        },
        {
          heading: 'Cómo tratamos las hormigas',
          blocks: [
            'Primero identificamos la especie y después seguimos la fila hasta el nido, adentro y afuera. En el interior trabajamos sobre todo con cebo. Las obreras lo llevan al nido y lo comparten, por eso tiene que actuar despacio.',
            'Antes de la visita:',
            {
              list: [
                'Vacíe el gabinete del fregadero y despeje los zócalos por donde pasan.',
                'No rocíe nada en su camino. Las hormigas evitan un cebo puesto sobre insecticida.',
                'Anote en qué cuartos las ve y a qué hora.',
                'Díganos si hubo alguna fuga o daño por agua, aunque sea antiguo.',
              ],
            },
            'Después de la visita deje el cebo en su lugar aunque siga viendo hormigas. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/ants.html) recomienda dejarlo al menos dos semanas. Si aplicamos un pesticida, las personas y las mascotas salen, y le decimos a qué hora volver.',
          ],
        },
        {
          heading: 'Si vive en un apartamento',
          blocks: [
            'El nido puede estar debajo del balcón del vecino o en una pared compartida, y tratar solo su cocina quizá no alcance. Pregunte a los vecinos si también las ven. Avise al dueño por escrito, con una foto y la fecha. En Quebec, la regla general es que [el dueño paga al exterminador](guide/who-pays-exterminator).',
          ],
        },
        {
          heading: 'Precio y garantía',
          blocks: [
            `Tratar un apartamento cuesta desde ${price(apartment.ants)}, con impuestos incluidos. Depende de cuántas hormigas haya y de dónde esté el nido. Si vuelven durante la garantía, repetimos el tratamiento sin costo. La página de [precios](prices) incluye también casas y comercios.`,
          ],
        },
      ],
      faqs: [
        {
          question: '¿El bórax mata las hormigas?',
          answer: 'Puede matar algunas, pero es tóxico y no conviene preparar la mezcla en casa. Health Canada pide [no fabricar pesticidas caseros con ácido bórico](https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html), y el bórax puede producirlo. Compre un cebo registrado, ya medido y en una estación cerrada. Si alguien traga bórax, llame al centro de toxicología de Quebec (Centre antipoison) al 1 800 463-5060.',
        },
        {
          question: 'Ya rocié insecticida. ¿Qué hago ahora?',
          answer: 'Deje de rociar, anote dónde lo hizo y guarde el envase para decirnos el nombre del producto. Espere a que las hormigas vuelvan a marcar un camino claro. El cebo se pone donde nunca se haya rociado.',
        },
        {
          question: '¿Sirve echar agua hirviendo en el nido?',
          answer: 'Reduce la colonia por un tiempo, según Health Canada, y luego el nido puede recuperarse. Es solo para nidos de afuera. Un nido dentro de una pared necesita cebo o un tratamiento del propio nido.',
        },
        {
          question: '¿Las hormigas son peligrosas?',
          answer: 'Son sobre todo una molestia. Health Canada dice que la mayoría de las especies comunes no son agresivas, aunque algunas pueden picar.',
        },
      ],
    },
    prices: {
      title: 'Precios de un exterminador en Montreal, por plaga',
      description: 'Chinches, cucarachas, ratones, ratas y hormigas: nuestros precios iniciales, con impuestos incluidos, y lo que los hace subir. Cotización: 514-582-4400.',
      name: 'Precios',
      cardText: 'Lo que cuesta tratar cada plaga, con impuestos incluidos.',
      heading: 'Cuánto cuesta un exterminador en Montreal',
      summary: `Un tratamiento en un apartamento cuesta desde ${price(apartment.spiders)} o ${price(apartment.mice)} para la mayoría de las plagas, y desde ${price(apartment['bed-bugs'])} para las chinches de cama o las avispas. Los impuestos están incluidos. Le confirmamos el monto después de la inspección, antes de empezar.`,
      imageAlt: 'SN Pest Control, exterminador en LaSalle, Montreal',
      sections: [
        {
          heading: 'Precios iniciales por plaga',
          blocks: [
            {
              table: {
                caption: 'Precios iniciales, impuestos incluidos',
                head: ['Plaga', 'Apartamento o condominio', 'Casa', 'Comercio'],
                rows: PRICED_PESTS.map(([pest, name]) => [name, price(apartment[pest]), price(house[pest]), price(commercial[pest])]),
              },
            },
            `Para chinches de cama, una casa adosada (townhouse) cuesta desde ${price(townhouse['bed-bugs'])}. Si hace falta un segundo tratamiento, son ${price(SECOND_BED_BUG_TREATMENT)}.`,
            `Si su plaga no está en la tabla, llame al ${phone} o mande una foto [por WhatsApp](whatsapp) y le damos un precio.`,
          ],
        },
        {
          heading: 'Paquetes para más de una plaga',
          blocks: [
            {
              table: {
                caption: 'Precios de los paquetes, impuestos incluidos',
                head: ['Plagas', 'Residencial', 'Comercio'],
                rows: PRICED_PACKAGES.map(([id, name]) => [name, price(apartment[id]), price(commercial[id])]),
              },
            },
            `Con un servicio regular, cada visita cuesta menos: ${percent(FREQUENCY_DISCOUNTS.seasonal)} menos con una visita por estación del año y ${percent(FREQUENCY_DISCOUNTS.monthly)} menos con una visita al mes.`,
          ],
        },
        {
          heading: 'Qué hace subir el precio',
          blocks: [
            {
              list: [
                `Cuántos insectos o roedores hay. Nuestra calculadora suma alrededor de ${percent(SEVERITY_MULTIPLIERS.medium - 1)} si usted ve varios y ${percent(SEVERITY_MULTIPLIERS.high - 1)} si los ve todos los días. El precio de los paquetes no cambia.`,
                'El tamaño de la vivienda, sobre todo con las chinches de cama, porque hay que tratar cada cuarto donde duerme alguien.',
                'El acceso. Un avispero en un tercer piso toma más tiempo.',
                'Los huecos que hay que tapar. Cerrar el espacio alrededor de un tubo es rápido, pero unos cimientos agrietados son un trabajo aparte. Se lo decimos en la cotización.',
              ],
            },
          ],
        },
        {
          heading: 'Cómo pedir su precio',
          blocks: [
            'Llame o mande fotos y díganos en qué cuarto vio la plaga y desde cuándo. Atendemos en francés y en inglés.',
            'También puede usar la [calculadora de precios](quote), que está en inglés. Da un estimado según sus respuestas. El precio se confirma después de ver la vivienda, y el tratamiento empieza solo si usted lo acepta.',
          ],
        },
        {
          heading: 'Cómo comparar dos cotizaciones',
          blocks: [
            'Pregunte a cada empresa cuántas visitas cubre el precio, si incluye los impuestos, qué cubre la garantía y cuánto dura. Un precio bajo que cubre una sola visita puede salir más caro al final.',
            'Pida también el número de permiso de la empresa.',
          ],
        },
      ],
      faqs: [
        {
          question: '¿La inspección es gratis?',
          answer: 'Sí, la inspección y la cotización son gratis. Usted no está obligado a aceptar el precio.',
        },
        {
          question: '¿Cómo puedo pagar?',
          answer: 'En efectivo, con tarjeta de crédito, con tarjeta de débito o por transferencia electrónica. Se paga cuando termina el servicio.',
        },
        {
          question: '¿Tiene que pagar el dueño del apartamento?',
          answer: 'La mayoría de las veces, sí. Lea [quién paga al exterminador](guide/who-pays-exterminator) antes de pagar usted, y avise al dueño por escrito.',
        },
        {
          question: '¿Hay garantía?',
          answer: 'Sí. Dura normalmente de 30 a 90 días, según la plaga. Si el problema vuelve en ese tiempo, regresamos sin costo. Se aplica solo si usted siguió los pasos de preparación.',
        },
      ],
    },
    'guide/who-pays-exterminator': {
      title: '¿Quién paga al exterminador en Quebec, dueño o inquilino?',
      description: 'En Quebec suele pagar el dueño. Vea las excepciones, los plazos en Montreal, Laval y Longueuil, y una carta en francés para copiar y mandar hoy.',
      name: 'Quién paga',
      cardText: 'La regla en Quebec, las excepciones y una carta en francés para el dueño.',
      heading: 'Quién debe pagar al exterminador, el dueño o el inquilino',
      summary: 'En Quebec, por lo general paga el dueño (el arrendador), porque debe mantener la vivienda en condiciones de habitarse. Al inquilino le toca avisar en cuanto ve una plaga y preparar los cuartos. Si se demuestra que tuvo la culpa, por ejemplo porque tardó demasiado en avisar, puede tener que pagar la factura.',
      imageAlt: 'Ratón gris de orejas grandes y redondas comiendo semillas',
      sections: [
        {
          heading: 'La regla general',
          blocks: [
            'El dueño debe mantener la vivienda en buen estado durante todo el contrato. El [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/en/the-dwelling/unsanitary-conditions) (TAL), el tribunal de la vivienda, nombra las cucarachas, las chinches de cama, las hormigas, las ratas y los ratones como ejemplos de insalubridad.',
            'El inquilino mantiene la vivienda limpia, avisa de los problemas serios y deja entrar al exterminador. En 2023, en Savard c. Clerveau, unos inquilinos que no avisaron de las cucarachas en un plazo razonable tuvieron que devolver los $605 de la factura ([resúmenes del TAL](https://www.tal.gouv.qc.ca/en/summary-decisions-condition-dwelling)).',
            'Esta guía es información general y no reemplaza la asesoría legal. Éducaloi, una organización de información jurídica, tiene una [miniguía en español](https://educaloi.qc.ca/wp-content/uploads/mini-guide_droits-des-locataires-es.pdf) sobre los derechos del inquilino.',
          ],
        },
        {
          heading: 'Cómo avisar al dueño',
          blocks: [
            {
              steps: [
                'Tome fotos. Anote la fecha, el cuarto y lo que vio.',
                'Llame o mande un mensaje al dueño el mismo día.',
                'Mande después un aviso por escrito. En LaSalle, Lachine y el Plateau, la [Ciudad](https://montreal.ca/en/request-dwelling-inspection) pide correo certificado (courrier recommandé) y un plazo de 10 días hábiles.',
                'Guarde una copia, el recibo de Canada Post y las fotos. La Ciudad advierte que, sin prueba del aviso, el TAL podría rechazar su caso.',
                'No trate la plaga usted mismo. Lo pide la Ciudad.',
                'Si el dueño no hace nada, llame al 311. Puede acudir al TAL al mismo tiempo o después.',
              ],
            },
            'Si necesita ayuda con la carta, marque el 211 y le indicarán una organización.',
          ],
        },
        {
          heading: 'Una carta en francés para copiar',
          blocks: [
            'Está en francés para que el dueño pueda leerla. Dice que va por correo certificado, así que mándela de esa forma. Explica qué plaga hay, desde cuándo y en qué cuartos, que usted ya avisó y que adjunta fotos (inclúyalas). Pide que una empresa con permiso inspeccione y trate la vivienda en los 10 días hábiles después de recibir la carta. Usted se compromete a dar acceso con un aviso de 24 horas y a seguir las instrucciones de preparación. Si no se hace nada, podrá quejarse ante la Ciudad e ir al TAL sin otro aviso. "Sous toutes réserves" quiere decir que usted no renuncia a ningún derecho. Es una [mise en demeure](https://www.tal.gouv.qc.ca/en/the-dwelling/formal-notice) (aviso formal), y el TAL considera razonable un plazo de 10 días.',
            'Cambie lo que está entre corchetes, en este orden:',
            {
              list: [
                'Ciudad y fecha. Nombre y dirección del dueño.',
                'La plaga: souris (ratones), coquerelles (cucarachas), punaises de lit (chinches) o rats (ratas). Dirección y número de su apartamento.',
                'La fecha en que empezó, la plaga otra vez y los cuartos: cuisine (cocina), chambre (dormitorio), salle de bain (baño).',
                'La fecha en que avisó y cómo: téléphone (llamada) o texto (mensaje).',
                'Su nombre, dirección, teléfono, correo electrónico y firma.',
              ],
            },
            { letter: LANDLORD_LETTER.fr, writtenIn: 'fr' },
          ],
        },
        {
          heading: 'Plazos en Montreal, Laval y Longueuil',
          blocks: [
            {
              list: [
                'Montreal: 10 días hábiles en la mayoría de los distritos. En Rosemont-La Petite-Patrie y Ahuntsic-Cartierville se pide actuar lo antes posible. Quejas: 311.',
                'Laval: con chinches de cama, el inquilino avisa sin demora. El dueño avisa a la Ciudad por escrito y contrata una empresa certificada en 7 días como máximo. El tratamiento se hace de 7 a 10 días después de firmar el contrato ([reglamento L-12519](https://www.laval.ca/wp-content/uploads/2024/12/reglement-l-12519.pdf), en francés). Quejas: 311 o 450 978-8000.',
                'Longueuil: aviso por escrito si el dueño no responde, con 10 días de plazo ([folleto](https://extranet.santemonteregie.qc.ca/app/uploads/2024/02/depliant-trajectoire-logement-insalubre.pdf) en francés). Quejas: 311.',
              ],
            },
          ],
        },
        {
          heading: 'El día del tratamiento',
          blocks: [
            'Salvo una reparación urgente, el dueño avisa con 24 horas de anticipación, de palabra o por escrito, y el trabajo se hace entre las 7 a. m. y las 7 p. m. ([reglas del TAL](https://www.tal.gouv.qc.ca/en/the-dwelling/access-to-the-dwelling-and-visiting-rights)). Para las chinches de cama, en Montreal el exterminador inspecciona primero y avisa por escrito al menos 3 días antes del tratamiento ([reglamento 03-096](https://montreal.ca/en/reglements-municipaux/recherche/60d7656afd6531443f578d96), en francés). Mientras se aplica un pesticida, usted y sus mascotas deben estar fuera. Vuelva a la hora que le indiquen.',
          ],
        },
      ],
      faqs: [
        {
          question: '¿Puedo contratar a un exterminador y descontarlo del alquiler?',
          answer: 'Hable antes con el TAL. El inquilino puede pagar [reparaciones urgentes y necesarias](https://www.tal.gouv.qc.ca/en/the-dwelling/urgent-and-necessary-repairs) si el dueño, ya avisado, no actúa, y luego retener ese monto del alquiler si no se lo devuelve. Las plagas no están entre los ejemplos del TAL.',
        },
        {
          question: '¿Puedo irme o dejar de pagar el alquiler por las chinches?',
          answer: 'Es arriesgado. En 2019, en Chabot-Fournier c. Gagné, el Tribunal decidió que las chinches no hacían inhabitable la vivienda y que el dueño había actuado con diligencia. Los inquilinos que se fueron debían tres meses de alquiler. Es mejor pedir al TAL una rebaja del alquiler.',
        },
        {
          question: 'Mi contrato dice que yo pago si aparecen chinches. ¿Es válido?',
          answer: 'En 2022, en Royer c. Groupe immobilier Eddy Savoie inc., no tuvo efecto una cláusula que hacía pagar a la inquilina si aparecían chinches en los primeros 6 meses. La inquilina obtuvo además una rebaja del 15% durante cinco meses, porque el problema había durado demasiado.',
        },
      ],
    },
  },
};

export default translation;
