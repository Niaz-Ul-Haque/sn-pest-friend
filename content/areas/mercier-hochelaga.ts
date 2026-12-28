import type { Area } from '../types';

const mercierHochelaga: Area = {
  updated: '2026-12-25',
  pests: ['bed-bugs', 'cockroaches', 'mice', 'rats', 'pavement-ants', 'carpenter-ants'],
  nearby: ['rosemont', 'anjou', 'downtown'],
  sources: [
    { label: "Ville de Montréal, profil du district d'Hochelaga, recensement de 2021 (PDF)", url: 'https://ville.montreal.qc.ca/pls/portal/url/item/3905C0D298BDD040E0630A930132D040' },
    { label: 'Ville de Montréal, demander une inspection dans un logement (Mercier et Hochelaga-Maisonneuve)', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement?arrondissement=MHM' },
    { label: 'Ville de Montréal, ménages et logements de Mercier et Hochelaga-Maisonneuve en 2021', url: 'https://donnees.montreal.ca/dataset/8e35e633-cec1-44c2-9a88-8aca9f41e3fd/resource/3746ecc2-5144-4c8e-9167-eaad3e85d1fb/download/mercier-hochelaga-maisonneuve.html' },
    { label: 'Ville de Montréal, collecte des ordures ménagères', url: 'https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-ordures-menageres' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Mercier et Hochelaga-Maisonneuve', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/14_evaluation_patrimoine_mercier.pdf' },
    { label: "Ville de Montréal, travaux dans l'arrondissement en 2026", url: 'https://montreal.ca/articles/travaux-dans-larrondissement-de-mercier-hochelaga-maisonneuve-cette-annee-115279' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Hochelaga-Maisonneuve et Mercier',
      description: "Punaises après un déménagement dans Hochelaga, souris l'hiver dans un trois étages, fourmis dans un bungalow de Mercier : quoi faire. 514 582-4400.",
      heading: 'Exterminateur dans Hochelaga, Maisonneuve et Mercier',
      summary: "Si vous louez, écrivez au propriétaire par courriel ce soir et gardez une copie, car la Ville vous la demandera. Le texto ne fait pas partie des moyens qu'elle nomme pour votre arrondissement. Pour faire inspecter un logement, un bungalow ou un commerce, appelez au 514 582-4400. L'inspection est gratuite.",
      facts: [
        { label: 'Distance', value: 'De LaSalle, environ 17 km au Marché Maisonneuve et 23 km au métro Honoré-Beaugrand' },
        { label: 'Avis au propriétaire', value: 'Courriel, main propre, courrier recommandé ou huissier' },
        { label: 'Délai à lui donner', value: '10 jours ouvrables' },
        { label: "Ordures l'hiver", value: 'Aux 2 semaines, du 1er novembre 2026 au 30 avril 2027' },
      ],
      sections: [
        {
          heading: 'Emménager dans Hochelaga',
          blocks: [
            "En 2021, 57,4 % des résidents du district d'Hochelaga avaient changé d'adresse depuis cinq ans, contre 45,5 % dans toute la ville. Chaque déménagement fait voyager des matelas et des divans, et des [punaises de lit](pest/bed-bugs) peuvent suivre. Si vous cherchez un logement ou venez d'arriver :",
            {
              list: [
                "À la visite, éclairez les plinthes de la chambre et le fond de la garde-robe. Photographiez les groupes de points noirs, car ce sont peut-être des traces de punaises.",
                "Demandez par courriel s'il y a déjà eu des punaises dans l'immeuble. La réponse sera écrite.",
                "Laissez les divans gratuits sur le trottoir. Pour celui que vous avez déjà, voyez [les punaises dans un divan](guide/bed-bugs-in-couch).",
              ],
            },
            "Le prix d'un traitement de [punaises de lit](pest/bed-bugs) dépend surtout du nombre de pièces. Il peut en falloir un deuxième, alors demandez-nous s'il est compris.",
          ],
        },
        {
          heading: "Courriel ou lettre : l'avis au propriétaire",
          blocks: [
            "La Ville accepte le texto dans d'autres arrondissements, comme Rosemont. Pour le vôtre, sa liste s'arrête au courriel, à la remise en main propre, au courrier recommandé et à l'huissier. Si vous pensez aller au Tribunal administratif du logement, envoyez aussi l'avis par courrier recommandé, que la Ville décrit comme une preuve essentielle.",
            {
              steps: [
                "Envoyez un courriel avec la date, la pièce, ce que vous avez vu et deux photos. Demandez une intervention d'ici 10 jours ouvrables.",
                "Si vous remettez une lettre en personne, faites-la signer ou amenez un témoin.",
                "Après 10 jours ouvrables sans réponse, appelez le 311 ou passez au bureau Accès Montréal avec la copie de l'avis.",
              ],
            },
            "En 2021, 14,4 % des logements du quartier Hochelaga avaient besoin de réparations majeures, contre 9,2 % dans l'arrondissement. Si c'est le cas du vôtre, nommez aussi le tuyau qui coule ou le mur ouvert. Les [coquerelles](pest/cockroaches) boivent à l'un et se cachent dans l'autre.",
          ],
        },
        {
          heading: "L'hiver dans un trois étages",
          blocks: [
            "Autour du parc Dézéry se trouvent certains des plus vieux bâtiments d'Hochelaga. À Maisonneuve, on trouve d'anciennes habitations ouvrières de trois étages. Une [souris](pest/mice) peut grimper dans les murs le long des tuyaux, alors le troisième n'est pas à l'abri.",
            "Du 1er novembre 2026 au 30 avril 2027, les ordures sont ramassées aux deux semaines dans tout l'arrondissement. Évitez de garder un sac sur la galerie d'en arrière en attendant. Mettez-le dans une poubelle rigide à couvercle, et la nourriture dans le bac brun, ramassé pour tous les types d'immeubles.",
            "Avant de poser des trappes, demandez aux deux autres étages ce qu'ils entendent et à quelle heure. On saura où commencer.",
          ],
        },
        {
          heading: 'Mercier : la porte de côté, la dalle et le vieux village',
          blocks: [
            "Entre les rues Honoré-Beaugrand et Cirier, les bungalows carrés du début des années 1950 n'ont pas de porte en façade. Vérifiez donc d'abord le seuil de l'entrée de côté. Du sable fin qui revient le long de la dalle ou de l'abri d'auto peut venir de [fourmis de pavé](pest/pavement-ants). Dehors, vous pouvez les laisser tranquilles.",
            "Dans l'ancien village de Longue-Pointe, près de la rue Lepailleur, il reste des maisons en carré de bois, couvertes de planches ou de bardeaux. De grosses fourmis noires en plein hiver y méritent un appel, car ce sont peut-être des [fourmis charpentières](pest/carpenter-ants) installées dans le mur.",
            "La Ville prévoit de réhabiliter l'égout de la rue Sherbrooke Est, côté sud, entre Lepailleur et Honoré-Beaugrand en 2027 (page du 9 décembre 2026). Elle [écrit aussi](https://montreal.ca/sujets/rats-et-rongeurs) que des rats peuvent sortir quand un égout est endommagé ou qu'on creuse. Si vous êtes sur ce tronçon, assurez-vous que le drain de plancher a encore sa grille.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Il y a des crottes de souris dans mon commerce de la rue Ontario Est. Par quoi commencer?',
          answer: "Jetez les aliments touchés, notez l'heure et l'endroit, puis appelez-nous. Déplacez ensuite les caisses pour dégager le bas des murs. Un client qui voit une souris peut le signaler à l'inspection des aliments de la Ville. Le guide [insectes et rongeurs au restaurant](guide/restaurant-pests) détaille ce que les inspecteurs vérifient, et la page [pour les épiceries](business/groceries) explique nos visites.",
        },
        {
          question: "J'ai vu un rat rue Notre-Dame Est, du côté du port. Qui s'en occupe?",
          answer: "Sur le trottoir, dans une ruelle ou dans un parc, c'est le 311. Donnez l'intersection la plus proche. Sur le terrain d'une entreprise ou d'un immeuble, c'est au propriétaire d'engager un exterminateur et de faire les réparations nécessaires. On traite les [rats](pest/rats), et l'inspection et la soumission sont gratuites.",
        },
        {
          question: "J'achète un bungalow à Tétraultville. Qu'est-ce que je regarde avant de signer?",
          answer: "Demandez au vendeur d'éloigner les meubles des murs du sous-sol avant votre visite. Cherchez des crottes sur le dessus de la fondation, du sable près des fissures et du bois mou sous les fenêtres. Demandez les factures d'exterminateur. Le guide [acheter une maison](guide/buying-house-pests) dit ce que le vendeur doit déclarer.",
        },
      ],
    },
    en: {
      title: 'Exterminator in Hochelaga-Maisonneuve and Mercier',
      description: 'Bed bugs after a move in Hochelaga, mice in a three-storey walk-up in winter, ants in a Mercier bungalow: what to do first. Call 514 582-4400.',
      heading: 'Exterminator for Hochelaga, Maisonneuve and Mercier',
      summary: 'If you rent, email your landlord tonight and keep a copy, because the city will ask for it. Texting is not among the methods it lists for your borough. To have an apartment, bungalow or shop inspected, call 514 582-4400. The inspection is free.',
      facts: [
        { label: 'Distance', value: 'From LaSalle, about 17 km to the Maisonneuve Market and 23 km to Honoré-Beaugrand metro' },
        { label: 'Notice to landlord', value: 'Email, by hand, registered mail or bailiff' },
        { label: 'Time to give them', value: '10 business days' },
        { label: 'Winter garbage', value: 'Every 2 weeks, November 1, 2026 to April 30, 2027' },
      ],
      sections: [
        {
          heading: 'Moving to Hochelaga',
          blocks: [
            'In 2021, 57.4% of people in the Hochelaga district had changed address in the previous five years, compared with 45.5% across the city. Every move puts mattresses and couches on the road, and [bed bugs](pest/bed-bugs) can ride along. If you are apartment hunting or have just moved in:',
            {
              list: [
                'At the viewing, shine a light along the bedroom baseboards and into the back of the closet. Photograph any clusters of black dots, which may be bed bug droppings.',
                'Ask by email whether the building has ever had bed bugs. That way the answer is in writing.',
                'Leave free couches on the sidewalk. For the one you already own, see [bed bugs in a couch](guide/bed-bugs-in-couch).',
              ],
            },
            'The price of a [bed bug](pest/bed-bugs) treatment depends mostly on how many rooms there are. A second treatment may be needed, so ask us if it is included.',
          ],
        },
        {
          heading: 'Email or letter: telling your landlord',
          blocks: [
            'The city takes text messages in some other boroughs, Rosemont for one. For yours, the list stops at email, delivery by hand, registered mail and a bailiff. If you may end up at the rental board (TAL), send the notice by registered mail as well, which the city describes as essential proof.',
            {
              steps: [
                'Send an email with the date, the room, what you saw and two photos. Ask for action within 10 business days.',
                'If you hand over a letter in person, get it signed or bring a witness.',
                'After 10 business days with no answer, call 311 or go to the Accès Montréal office with your copy of the notice.',
              ],
            },
            'In 2021, 14.4% of homes in Hochelaga needed major repairs, compared with 9.2% across the borough. If yours does, mention the leaking pipe or the open wall too. [Cockroaches](pest/cockroaches) drink from one and hide in the other.',
          ],
        },
        {
          heading: 'Winter in a three-storey walk-up',
          blocks: [
            "Some of Hochelaga's oldest buildings stand around Parc Dézéry. Maisonneuve has old workers' housing three storeys high. A [mouse](pest/mice) can climb the pipes inside the walls, so the top floor is not out of reach.",
            'From November 1, 2026 to April 30, 2027, garbage is picked up every two weeks across the borough. Try not to leave a bag on the back balcony in the meantime. Use a hard garbage can with a lid, and put food in the brown bin, which the city picks up from every type of building.',
            'Before you set traps, ask the other two floors what they hear and at what time. It tells us where to begin.',
          ],
        },
        {
          heading: 'Mercier: side doors, slabs and the old village',
          blocks: [
            'Between Honoré-Beaugrand and Cirier, the square bungalows of the early 1950s have no door on the front. So check the sill of the side entrance first. Fine sand that keeps coming back along the slab or carport may come from [pavement ants](pest/pavement-ants). Outdoors, you can leave them alone.',
            'In the old village of Longue-Pointe, near rue Lepailleur, some houses are still squared timber under boards or shingles. Big black ants there in the middle of winter are worth a call, since they may be [carpenter ants](pest/carpenter-ants) living in the wall.',
            'The city plans to rehabilitate the sewer under Sherbrooke East, south side, between Lepailleur and Honoré-Beaugrand in 2027 (page dated December 9, 2026). The city [also says](https://montreal.ca/en/topics/rodent-control) that rats may surface when a sewer is damaged or during digging. If you live on that stretch, make sure your floor drain still has its grate.',
          ],
        },
      ],
      faqs: [
        {
          question: 'There are mouse droppings in my shop on Ontario East. Where do I start?',
          answer: "Throw out any food they touched, write down the time and place, and call us. Then move the crates so the bottom of the walls is clear. A customer who sees a mouse can report it to the city's food inspectors. Our guide to [pests in restaurants](guide/restaurant-pests) covers what inspectors check, and the [grocery store](business/groceries) page explains our visits.",
        },
        {
          question: 'I saw a rat on Notre-Dame East, on the port side. Who handles it?',
          answer: 'On the sidewalk, in a lane or in a park, call 311 and give the nearest intersection. On the grounds of a business or building, the owner has to hire an exterminator and make the necessary repairs. We treat [rats](pest/rats), and the inspection and quote are free.',
        },
        {
          question: 'I am buying a bungalow in Tétraultville. What should I look at before I sign?',
          answer: 'Ask the seller to pull the furniture away from the basement walls before you visit. Look for droppings on top of the foundation, sand near cracks and soft wood under the windows. Ask for any exterminator invoices. Our guide on [buying a house](guide/buying-house-pests) says what the seller has to declare.',
        },
      ],
    },
  },
};

export default mercierHochelaga;
