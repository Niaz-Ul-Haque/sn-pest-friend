import type { Area } from '../types';

const cdnNdg: Area = {
  updated: '2026-12-25',
  pests: ['cockroaches', 'mice', 'bed-bugs', 'rats', 'carpenter-ants'],
  nearby: ['westmount', 'outremont', 'sud-ouest', 'saint-laurent'],
  sources: [
    { label: 'Ville de Montréal, Côte-des-Neiges-Notre-Dame-de-Grâce', url: 'https://montreal.ca/apropos/cote-des-neiges-notre-dame-de-grace' },
    { label: 'Ville de Montréal, demander une inspection dans un logement', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement' },
    { label: 'Ville de Montréal, quartier Namur-Hippodrome', url: 'https://montreal.ca/articles/quartier-namur-hippodrome-un-projet-inclusif-et-resilient-34160' },
    { label: 'Tribunal administratif du logement, decisions on the condition of a dwelling', url: 'https://www.tal.gouv.qc.ca/en/summary-decisions-condition-dwelling' },
    { label: 'Santé publique de Montréal, punaises de lit', url: 'https://santepubliquemontreal.ca/conseils-et-prevention/conseils/punaises-de-lit' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Côte-des-Neiges et NDG, près de LaSalle',
      description: "Immeubles d'avant 1961, logements étudiants, maisons de Monkland : quoi faire pour des coquerelles, des punaises ou un rat. On vient de LaSalle, à 8 km.",
      heading: 'Exterminateur à Côte-des-Neiges et à Notre-Dame-de-Grâce',
      summary: "On vient de LaSalle, à environ 8 km du métro Villa-Maria. Dans un vieil immeuble locatif, les coquerelles et les souris suivent la tuyauterie, et on inspecte aussi le mur mitoyen. Si vous louez, avisez le propriétaire par écrit avant de payer quoi que ce soit.",
      facts: [
        { label: 'Distance', value: '8 km de Villa-Maria, 10 km du métro Côte-des-Neiges' },
        { label: 'Immeubles', value: "51 % des logements d'avant 1961 (recensement de 2016)" },
        { label: 'Si vous louez', value: 'Avis écrit au propriétaire, puis le 311' },
        { label: 'À surveiller', value: 'Coquerelles et souris autour des tuyaux' },
      ],
      sections: [
        {
          heading: "D'un étage à l'autre dans les immeubles d'avant 1961",
          blocks: [
            "En 2016, 51 % des logements de l'arrondissement dataient d'avant 1961 et 54 % étaient des appartements dans un immeuble de moins de cinq étages, selon le recensement. Dans un bâtiment de cet âge, les cuisines et les salles de bain sont souvent superposées, et les trous percés dans les planchers sont plus larges que les tuyaux. Une souris passe dans 6 mm. Les [coquerelles](pest/cockroaches) prennent le même chemin.",
            "On commence sous l'évier, derrière la cuisinière et autour du tuyau de la toilette. Si les traces continuent dans le mur mitoyen, on vous le dit, et le logement d'à côté doit être inspecté lui aussi.",
          ],
        },
        {
          heading: "Un premier bail près de l'université",
          blocks: [
            "Si vous emménagez près de l'Université de Montréal, de HEC, de Polytechnique ou du campus Loyola, examinez le lit et le divan usagés sur le trottoir, avant de les monter. Regardez les coutures, le dessous du sommier et les trous de vis. Des points noirs ou des mues brunes veulent dire que le meuble reste dehors. Le guide sur [le déménagement et les punaises](guide/moving-day) explique comment s'y prendre avec les boîtes.",
            "Lisez aussi votre bail. En mai 2022, le Tribunal administratif du logement a déclaré sans effet une clause qui faisait payer le locataire si des [punaises de lit](pest/bed-bugs) apparaissaient dans les six mois suivant son arrivée (Royer c. Groupe immobilier Eddy Savoie inc.).",
          ],
        },
        {
          heading: 'Les porches de Monkland et les fourmis charpentières',
          blocks: [
            "Autour de l'avenue Monkland, la Ville décrit des maisons de brique rouge avec de grands porches en bois. Un porche prend la pluie et la neige fondue, et les [fourmis charpentières](pest/carpenter-ants) nichent dans le bois humide. Vérifiez le bas des poteaux, le dessous des marches et la jonction du toit avec la brique. Un petit tas de sciure qui revient au même endroit est un bon indice. De grosses fourmis noires dans le salon en février en sont un autre, parce qu'à cette date le nid est probablement dans la maison. Après le traitement, il restera à changer le bois mouillé.",
          ],
        },
        {
          heading: 'Rats : ce qui va au 311 et ce qui nous revient',
          blocks: [
            "Les appels au 311 à propos des rats ont plus que triplé dans l'arrondissement de 2022 à 2024, selon [La Presse canadienne](https://globalnews.ca/news/11317813/rat-complaints-montreal-demand-action/) (août 2025). Ce chiffre comprend aussi des commentaires et des demandes d'information. Les [demandes d'intervention seules](guide/rats-in-numbers) sont passées de 27 à 56. La Ville précise que les rats peuvent sortir quand on creuse ou qu'un égout est endommagé.",
            "Le quartier Namur-Hippodrome doit recevoir de 18 500 à 20 000 logements dans les prochaines années, sur 95 hectares. Si vous habitez le Triangle ou Mountain Sights, faites vérifier votre drain de plancher et vos fissures de fondation avant l'arrivée des pelles.",
            "Un rat dans un parc ou une ruelle se signale au 311. Dans un restaurant de l'avenue Victoria, la plainte va à l'inspection des aliments de la Ville. Dans votre cuisine ou votre sous-sol, appelez-nous. La marche à suivre complète est dans [signaler des rats à Montréal](guide/report-rats).",
          ],
        },
        {
          heading: "Locataires : avisez d'abord le propriétaire par écrit",
          blocks: [
            "En 2016, 73 % des ménages de l'arrondissement louaient leur logement. La Ville propose cet ordre :",
            {
              steps: [
                'Avisez le propriétaire par texto, par courriel, en main propre contre signature, par courrier recommandé ou par huissier.',
                "Demandez-lui d'agir dans les 10 jours ouvrables et gardez une copie avec vos photos.",
                "S'il n'a rien fait, appelez le 311 et fournissez votre avis. Pour de l'aide avec la lettre, composez le 211.",
              ],
            },
            "Le prix d'un traitement dépend du travail à faire, et on vous le donne avant de commencer. Pour les punaises de lit, le nombre de pièces où on dort compte beaucoup.",
          ],
        },
      ],
      faqs: [
        {
          question: "Mon voisin de palier a des coquerelles. Dois-je faire quelque chose chez moi?",
          answer: "Oui, vérifiez. Posez un piège collant sous l'évier et un autre derrière le réfrigérateur, puis regardez-les au bout de quelques jours. Avisez le propriétaire même s'ils sont vides, parce qu'il doit faire inspecter l'immeuble au complet.",
        },
        {
          question: 'Mon propriétaire veut que je paie la moitié. Est-ce normal?',
          answer: "Pas par défaut. C'est au propriétaire de fournir un logement en bon état. Il peut vous réclamer la facture s'il prouve que vous avez causé le problème ou trop tardé à le signaler. Avant d'accepter, lisez [qui paie l'exterminateur](guide/who-pays-exterminator).",
        },
        {
          question: 'Pouvez-vous venir à NDG le jour même?',
          answer: "Pour une urgence, comme un rat dans le logement, comptez de 2 à 4 heures. On est ouverts 7 jours sur 7, et la ligne d'urgence répond 24 heures sur 24.",
        },
      ],
    },
    en: {
      title: 'Exterminator in Côte-des-Neiges and NDG, from LaSalle',
      description: 'Pre-1961 walk-ups, student apartments, Monkland houses: what to do about cockroaches, bed bugs or a rat, and who to call. We come from LaSalle, 8 km away.',
      heading: 'Exterminator in Côte-des-Neiges and Notre-Dame-de-Grâce',
      summary: 'We come from LaSalle, about 8 km from Villa-Maria metro. In an older rental building, cockroaches and mice follow the pipes, so we check the shared wall too. If you rent, notify your landlord in writing before you pay for anything.',
      facts: [
        { label: 'Distance', value: '8 km from Villa-Maria, 10 km from Côte-des-Neiges metro' },
        { label: 'Buildings', value: '51% of homes built before 1961 (2016 census)' },
        { label: 'If you rent', value: 'Written notice to the landlord, then 311' },
        { label: 'Watch for', value: 'Cockroaches and mice around pipes' },
      ],
      sections: [
        {
          heading: 'How pests change floors in a pre-1961 building',
          blocks: [
            'In the 2016 census, 51% of homes in the borough dated from before 1961 and 54% were apartments in buildings under five storeys. In buildings that old, kitchens and bathrooms are often stacked, and the holes cut through the floors are wider than the pipes. A mouse gets through 6 mm. [Cockroaches](pest/cockroaches) use the same route.',
            'We start under the sink, behind the stove and around the toilet pipe. If the signs continue into a shared wall we tell you, because the apartment on the other side needs an inspection as well.',
          ],
        },
        {
          heading: 'First lease near campus',
          blocks: [
            'If you are moving in near Université de Montréal, HEC, Polytechnique or Loyola, check any second-hand bed or couch while it is still on the sidewalk. Look along the seams, under the box spring and in the screw holes. If you see black dots or brown shed skins, leave the furniture outside. Our guide to [moving without bed bugs](guide/moving-day) covers the boxes.',
            'Read the lease too. In May 2022 the Tribunal administratif du logement set aside a clause that made the tenant pay if [bed bugs](pest/bed-bugs) turned up within six months of moving in (Royer c. Groupe immobilier Eddy Savoie inc.).',
          ],
        },
        {
          heading: 'Monkland porches and carpenter ants',
          blocks: [
            'The city describes the houses around Monkland Avenue as red brick with large wooden porches. A porch takes rain and melting snow year after year, and [carpenter ants](pest/carpenter-ants) nest in damp wood. Check the foot of each post, the underside of the steps and the line where the porch roof meets the brick. A small pile of sawdust that comes back in the same spot is a strong sign. So are big black ants in the living room in February, because by then the nest is probably inside the house. Once we have treated it, the wet wood still has to be replaced.',
          ],
        },
        {
          heading: 'Rats: when to call 311 and when to call us',
          blocks: [
            'Calls to 311 about rats more than tripled in the borough between 2022 and 2024, [The Canadian Press](https://globalnews.ca/news/11317813/rat-complaints-montreal-demand-action/) reported in August 2025. That number also includes comments and requests for information. [Service requests alone](guide/rats-in-numbers) went from 27 to 56. The city does say rats can surface during digging or when a sewer is damaged.',
            'The Namur-Hippodrome site is due to receive 18,500 to 20,000 homes over the coming years, on 95 hectares. If you live in the Triangle or Mountain Sights, have your floor drain and foundation cracks looked at before the excavators show up.',
            "Report a rat in a park or alley to 311. A rat in a Victoria Avenue restaurant is a matter for the city's food inspection division. For one in your kitchen or basement, call us. The full procedure is in [how to report rats in Montreal](guide/report-rats).",
          ],
        },
        {
          heading: 'If you rent, like 73% of households here, give written notice',
          blocks: [
            'Close to three households in four rented in 2016. For this borough, the city suggests the following order:',
            {
              steps: [
                'Notify the landlord by text, by email, in person with a signature, by registered mail or by bailiff.',
                'Ask for action within 10 working days, and keep a copy with your photos.',
                'If nothing happens, call 311 and provide your notice. For help writing it, dial 211.',
              ],
            },
            'What a treatment costs depends on the work needed, and you hear the price before we start. For bed bugs, the number of rooms people sleep in matters a lot.',
          ],
        },
      ],
      faqs: [
        {
          question: 'The apartment across the hall has cockroaches. Should I do anything in mine?',
          answer: 'Yes, check. Put one sticky trap under the sink and another behind the fridge, and look at them after a few days. Tell the landlord even if they are empty, because the whole building should be inspected.',
        },
        {
          question: 'My landlord wants me to pay half. Is that normal?',
          answer: 'Not by default. It is up to the landlord to provide a home in good condition. You can be billed if the landlord proves that you caused the problem or waited too long to report it. Before you agree, read [who pays the exterminator](guide/who-pays-exterminator).',
        },
        {
          question: 'Can you get to NDG the same day?',
          answer: 'In an emergency, such as a rat inside the apartment, expect 2 to 4 hours. We are open 7 days a week and the emergency line is answered 24 hours a day.',
        },
      ],
    },
  },
};

export default cdnNdg;
