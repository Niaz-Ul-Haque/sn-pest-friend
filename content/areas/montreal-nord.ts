import type { Area } from '../types';

const montrealNord: Area = {
  updated: '2026-12-25',
  pests: ['cockroaches', 'mice', 'bed-bugs', 'carpenter-ants', 'wasps'],
  nearby: ['ahuntsic', 'saint-leonard', 'east-end', 'laval'],
  sources: [
    { label: 'Ville de Montréal, Montréal-Nord', url: 'https://montreal.ca/apropos/montreal-nord' },
    { label: 'Ville de Montréal, demander une inspection dans un logement', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement' },
    { label: 'Ville de Montréal, signaler des insectes nuisibles', url: 'https://montreal.ca/signaler-la-presence-dinsectes-nuisibles' },
    { label: 'Tribunal administratif du logement, decisions on the condition of a dwelling', url: 'https://www.tal.gouv.qc.ca/en/summary-decisions-condition-dwelling' },
    { label: 'Gouvernement du Québec, obligations en gestion parasitaire', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Montréal-Nord : petits immeubles et maisons',
      description: 'Coquerelles dans un six-logements, fourmis dans une maison du boulevard Gouin, nid de guêpes dans la cour : quoi faire et qui appeler à Montréal-Nord.',
      heading: 'Un exterminateur pour Montréal-Nord',
      summary: "Commencez par nous envoyer une photo, parce qu'on part de LaSalle et que la route fait environ 26 km. Dans un petit immeuble des années 1960 ou 1970, on suit la plomberie pour trouver d'où viennent les coquerelles ou les souris. Un locataire avise d'abord son propriétaire, et un simple texto compte.",
      facts: [
        { label: 'Distance', value: 'Environ 26 km par la route' },
        { label: 'Bâtiment courant', value: 'Appartement de moins de 5 étages (62 % en 2016)' },
        { label: 'Délai à demander', value: '10 jours ouvrables, par écrit' },
        { label: 'Près de la rivière', value: 'Bois humide et fourmis charpentières' },
      ],
      sections: [
        {
          heading: 'Ce que vous pouvez nous envoyer avant la visite',
          blocks: [
            "Montréal-Nord est à l'autre bout de l'île pour nous. Avec ces renseignements, envoyés par WhatsApp, on sait quoi apporter :",
            {
              list: [
                "l'insecte ou la crotte en photo, à côté d'une pièce de monnaie;",
                "le nombre de logements dans l'immeuble, et votre étage;",
                'la pièce et le moment de la journée où vous les voyez;',
                'le nom de tout produit déjà vaporisé, parce que les coquerelles évitent le gel si on a pulvérisé autour.',
              ],
            },
            "Pour une urgence, comptez de 2 à 4 heures. L'inspection et la soumission sont gratuites. Le [calculateur](quote) vous donne une estimation avant notre visite.",
          ],
        },
        {
          heading: "Une coquerelle au deuxième vient parfois du rez-de-chaussée",
          blocks: [
            "Un peu plus de la moitié des logements d'ici (52 %) ont été construits de 1961 à 1980, selon le recensement de 2016. Dans un immeuble de cette époque, les éviers sont souvent alignés d'un étage à l'autre sur la même colonne. La [coquerelle](pest/cockroaches) monte ou descend le long de cette colonne, et le traitement d'une seule cuisine la laisse revenir par le plancher.",
            "Avant notre passage, videz l'armoire sous l'évier et tirez la cuisinière pour nettoyer la graisse sur les côtés. Rangez les aérosols. Si vous voulez commencer ce soir, suivez notre guide [pour se débarrasser des coquerelles](guide/get-rid-of-cockroaches).",
          ],
        },
        {
          heading: 'Propriétaires et locataires : deux décisions utiles',
          blocks: [
            "En 2018, le Tribunal administratif du logement a rappelé à un propriétaire qu'appeler un exterminateur ne suffit pas quand le problème revient sans cesse (Sugisaka c. Freundlich). Si vous avez un plex, faites inspecter tous les logements dès le premier signalement. Et quand un locataire refuse de préparer le sien, la Ville accepte que vous communiquiez avec elle.",
            "Le locataire a aussi intérêt à parler vite. En 2023, des locataires qui avaient trop tardé à signaler des coquerelles ont dû rembourser une facture d'extermination de 605 $ (Savard c. Clerveau). Écrivez dès la première [souris](pest/mice) ou la première coquerelle. Notre guide explique [qui doit payer](guide/who-pays-exterminator).",
          ],
        },
        {
          heading: 'Du boulevard Gouin au Quartier des fleurs',
          blocks: [
            "La rivière des Prairies longe tout l'arrondissement, et plus d'une vingtaine de maisons du 19e siècle bordent encore le boulevard Gouin. Dans une maison de cet âge, une fuite lente sous un toit ou une galerie suffit à attirer des [fourmis charpentières](pest/carpenter-ants), qui préfèrent le bois contenant 15 % d'eau ou plus. Si vous louez et que l'eau s'infiltre, vous pouvez appeler le 311 sans attendre les 10 jours, car c'est un cas prioritaire pour la Ville.",
            "Les rues du Quartier des fleurs, entre les boulevards Lacordaire et Sainte-Colette, comptent surtout des maisons unifamiliales. L'été, regardez sous les corniches et dans le cabanon pour les [nids de guêpes](pest/wasps). La Ville n'intervient pas sur un terrain privé. Un nid qui ne gêne personne peut rester là jusqu'en novembre ou décembre, quand il est vide, selon Santé Canada. S'il est à côté d'une porte, appelez-nous.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Combien de temps une garderie doit-elle fermer après un traitement?',
          answer: "Au moins 24 heures après l'application d'un pesticide à l'intérieur d'une garderie. Pour une école, c'est 12 heures, ou 24 heures avec une bonne aération pour certains insecticides, selon le [Code de gestion des pesticides](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201) (article 33). Ces délais ne visent pas l'appât à rongeurs placé en station par un exterminateur. Le traitement se fait en dehors des heures d'activité, et seuls certains produits y sont permis. Dites-nous dès l'appel qu'il s'agit d'une garderie.",
        },
        {
          question: "Est-ce qu'un texto au propriétaire vaut un avis écrit?",
          answer: "Oui, la Ville l'accepte pour Montréal-Nord, comme le courriel, la lettre remise contre signature, le courrier recommandé et l'huissier. Gardez une capture d'écran avec la date. Si l'affaire se rend au Tribunal administratif du logement, une lettre recommandée se prouve plus facilement.",
        },
        {
          question: "J'ai vu une grosse fourmi noire en janvier. Est-ce que je dois m'inquiéter?",
          answer: "En hiver, elle vient presque sûrement d'un nid dans le bâtiment. Notez où elle disparaît, cherchez une tache d'eau au plafond ou près d'une fenêtre et envoyez-nous une photo. Ne l'arrosez pas d'insecticide, car les autres changeraient de chemin.",
        },
      ],
    },
    en: {
      title: 'Exterminator in Montréal-Nord: small buildings and houses',
      description: 'Cockroaches in a sixplex, ants in a house on boulevard Gouin, a wasp nest in the yard: what to do first and who to call when you live in Montréal-Nord.',
      heading: 'An exterminator for Montréal-Nord',
      summary: 'Send us a photo first, because we leave from LaSalle and the drive is about 26 km. In a small building from the 1960s or 1970s, we follow the plumbing to find where the cockroaches or mice come from. Tenants should notify the landlord first, and a text message counts.',
      facts: [
        { label: 'Distance', value: 'About 26 km by road' },
        { label: 'Common building', value: 'Apartment under 5 storeys (62% in 2016)' },
        { label: 'Deadline to ask for', value: '10 working days, in writing' },
        { label: 'Near the river', value: 'Damp wood and carpenter ants' },
      ],
      sections: [
        {
          heading: 'What to send us before the visit',
          blocks: [
            'Montréal-Nord is at the other end of the island for us. Message us these details on WhatsApp and we know what to bring:',
            {
              list: [
                'a photo of the insect or dropping, next to a coin;',
                'how many apartments are in the building, and which floor you are on;',
                'the room, and the time of day you see them;',
                'the name of anything already sprayed, because cockroaches avoid gel bait with spray around it.',
              ],
            },
            'In an emergency, allow 2 to 4 hours. The inspection and quote are free, and the [calculator](quote) gives you an estimate before we come.',
          ],
        },
        {
          heading: 'A cockroach on the second floor may come from the first',
          blocks: [
            'A little over half the homes here (52%) went up between 1961 and 1980, according to the 2016 census. In a building from that period, the sinks often sit one above the other on the same pipe. A [cockroach](pest/cockroaches) travels up or down along it, and if only one kitchen is treated, it comes back through the floor.',
            'Before we come, empty the cupboard under the sink and pull out the stove to wipe the grease off its sides. Put the spray cans away. To get started tonight, follow our guide on [how to get rid of cockroaches](guide/get-rid-of-cockroaches).',
          ],
        },
        {
          heading: 'Landlords and tenants: two useful rulings',
          blocks: [
            'In 2018 the Tribunal administratif du logement told a landlord that calling an exterminator is not enough when the problem keeps coming back (Sugisaka c. Freundlich). If you own a plex, have every unit inspected at the first report. The city also lets landlords contact it when a tenant refuses to prepare.',
            'Tenants have a reason to speak up early as well. In 2023, tenants who had waited too long to report cockroaches had to repay a $605 extermination bill (Savard c. Clerveau). Write at the first [mouse](pest/mice) or the first cockroach. We go through [who has to pay](guide/who-pays-exterminator) in a separate guide.',
          ],
        },
        {
          heading: 'From boulevard Gouin to the Quartier des fleurs',
          blocks: [
            'The Rivière des Prairies runs the full length of the borough, and more than twenty 19th-century houses still stand along boulevard Gouin. In a house that old, a slow leak under a roof or a balcony is enough to draw [carpenter ants](pest/carpenter-ants), which prefer wood holding 15% moisture or more. If you rent and water is getting in, you can call 311 without waiting the 10 days, because the city treats leaks as a priority.',
            'The Quartier des fleurs, between Lacordaire and Sainte-Colette boulevards, is mostly single-family houses. In summer, look under the eaves and in the shed for [wasp nests](pest/wasps). The city does not step in on private land. Health Canada says a nest that bothers nobody can stay until November or December, when it is empty. If it is beside a door, call us.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How long does a daycare have to close after a treatment?',
          answer: 'At least 24 hours after a pesticide is applied inside a daycare. For a school it is 12 hours, or 24 hours with good airing for certain insecticides, under the [Pesticides Management Code](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%201) (section 33). These waits do not cover rodent bait placed in stations by an exterminator. The work is done outside activity hours, and only certain products are allowed. Tell us it is a daycare as soon as you call.',
        },
        {
          question: 'Does a text to my landlord count as written notice?',
          answer: 'Yes. For Montréal-Nord the city accepts it, along with email, a letter handed over and signed for, registered mail and a bailiff. Keep a screenshot that shows the date. If the case goes to the Tribunal administratif du logement, a registered letter is easier to prove.',
        },
        {
          question: 'I saw a big black ant in January. Should I worry?',
          answer: 'In winter it almost certainly comes from a nest inside the building. Note where it disappears, look for a water stain on the ceiling or by a window, and send us a photo. Do not spray it, or the others will change route.',
        },
      ],
    },
  },
};

export default montrealNord;
