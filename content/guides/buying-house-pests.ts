import type { Guide } from '../types';

const buyingHousePests: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'carpenter-ants',
  related: ['pest/carpenter-ants', 'guide/get-rid-of-carpenter-ants', 'guide/holes-in-wood', 'guide/mouse-or-rat-droppings', 'guide/condo-pests'],
  sources: [
    { label: 'Code civil du Québec, articles 1726 à 1739, à jour au 9 septembre 2026 (PDF, Éditeur officiel du Québec)', url: 'https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf' },
    { label: 'Éducaloi, le vice caché dans un immeuble', url: 'https://educaloi.qc.ca/capsules/le-vice-cache-dans-un-immeuble/' },
    { label: 'Éducaloi, étapes à suivre en cas de vice caché', url: 'https://educaloi.qc.ca/capsules/etapes-a-suivre-en-cas-de-vice-cache-dans-un-immeuble/' },
    { label: "Éducaloi, l'inspection préachat", url: 'https://educaloi.qc.ca/capsules/inspection-preachat/' },
    { label: "OACIQ, formulaire Déclarations du vendeur sur l'immeuble, version de juin 2022 (PDF)", url: 'https://oaciq.com/media/badfjazf/declarations-vendeur.pdf' },
    { label: 'Santé Canada, fourmis charpentières', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis-charpentieres.html' },
  ],
  text: {
    fr: {
      title: 'Vice caché : souris ou fourmis charpentières, que faire?',
      description: "Quoi regarder pendant la visite, ce que le vendeur doit déclarer, les limites de l'inspection et l'avis écrit à envoyer si vous trouvez des parasites.",
      cardText: "Quoi regarder à la visite, et quoi faire si vous trouvez des parasites après l'achat.",
      heading: 'Acheter une maison qui a des souris ou des fourmis charpentières',
      summary: "Cherchez les traces pendant la visite et lisez la section D6 des déclarations du vendeur. Si vous découvrez le problème après l'achat, prenez des photos et avisez le vendeur par écrit avant de faire des travaux. Un parasite n'est pas toujours un vice caché. Un avocat ou un notaire peut vous le dire.",
      sections: [
        {
          heading: 'Quoi regarder pendant la visite',
          blocks: [
            {
              table: {
                caption: "Les indices, d'une pièce à l'autre",
                head: ['Endroit', 'Indice', 'Ce que ça peut annoncer'],
                rows: [
                  ['Dehors', 'Branches qui touchent la maison, bois contre le mur, trous au pied des fondations', 'Passage de fourmis charpentières, entrée de rongeurs'],
                  ['Cuisine', "Crottes sous l'évier ou derrière la cuisinière, emballages rongés", '[Souris ou rats](guide/mouse-or-rat-droppings)'],
                  ['Sous-sol', 'Petits tas de sciure, bois humide ou mou', '[Fourmis charpentières](pest/carpenter-ants)'],
                  ['Poutres et planches', 'Petits trous ronds, poudre fine', '[Insecte du bois](guide/holes-in-wood), actif ou parti depuis longtemps'],
                  ['Cadres de fenêtre', "Fentes dans la boiserie, fourmis ailées à l'intérieur", 'Nid possible dans la maison'],
                  ['Chambres', "Petites taches noires sur les coutures d'un matelas", '[Punaises de lit](pest/bed-bugs)'],
                ],
              },
            },
            "Une maison lavée la veille montre peu de crottes. Attardez-vous aux trous, à la sciure et au bois humide, qui ne partent pas avec un coup de balai. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis-charpentieres.html) rappelle que les fourmis charpentières peuvent révéler un problème d'humidité ou de bois pourri.",
          ],
        },
        {
          heading: 'Ce que le vendeur doit déclarer',
          blocks: [
            "Quand un particulier vend une maison avec un courtier, il remplit un formulaire obligatoire, les [Déclarations du vendeur sur l'immeuble](https://oaciq.com/media/badfjazf/declarations-vendeur.pdf). La section D6 demande si, à sa connaissance, il y a déjà eu des insectes ou des animaux indésirables à l'intérieur. Les cases nomment les fourmis charpentières, les souris, les rats, les punaises de lit et les chauves-souris. On demande ensuite si un exterminateur est venu. (On a lu la version de juin 2022, celle que l'organisme des courtiers, l'OACIQ, avait en ligne en décembre 2026. Les condos ont leur propre formulaire.)",
            "Si une case est cochée, demandez la facture et le rapport. La garantie légale ne permet pas de faire réparer par le vendeur un problème qu'il a déclaré, prévient [Éducaloi](https://educaloi.qc.ca/capsules/immobilier-acheter-sans-garantie-legale/), alors négociez-le avant de signer. Sans courtier, posez les mêmes questions par écrit.",
          ],
        },
        {
          heading: "Ce que l'inspection préachat couvre",
          blocks: [
            "C'est un examen visuel. [CAA-Québec](https://www.caaquebec.com/fr/conseils/acheter-une-propriete/l-inspection-preachat-pourquoi-quand-et-comment) précise qu'on n'ouvre pas les murs et qu'on ne déplace pas les meubles. Un nid dans une cloison peut donc passer inaperçu. L'inspecteur doit quand même vous signaler ce qui lui paraît louche et ce qui mérite une vérification plus poussée.",
            "Lisez son contrat avant la visite. Selon [Éducaloi](https://educaloi.qc.ca/capsules/inspection-preachat/), il peut énumérer des éléments qui ne seront pas inspectés. Demandez si les traces d'insectes et de rongeurs en font partie. La loi ne vous oblige pas à faire inspecter, mais vous assumez alors les défauts qu'une inspection aurait révélés.",
          ],
        },
        {
          heading: 'Quand un parasite devient un vice caché',
          blocks: [
            "L'article 1726 du [Code civil](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf) vise un défaut qui rend la maison impropre à l'usage prévu, ou qui diminue tellement son utilité que vous ne l'auriez pas achetée, ou pas à ce prix. Pour que ce défaut soit caché, [Éducaloi](https://educaloi.qc.ca/capsules/le-vice-cache-dans-un-immeuble/) donne trois autres conditions :",
            {
              list: [
                "Un simple examen attentif ne permettait pas de le voir.",
                "Vous ne le connaissiez pas.",
                "Il existait déjà au moment de l'achat.",
              ],
            },
            "Aucun de ces textes ne nomme les souris ni les fourmis. La gravité des dommages et ce qu'on pouvait voir à la visite comptent donc beaucoup.",
            "Relisez aussi votre contrat. Un particulier peut vendre « sans aucune garantie légale, à vos risques et périls ». Selon Éducaloi, votre seul recours serait alors de démontrer qu'il a volontairement caché la vérité sur un point qui vous aurait fait renoncer à l'achat ou payer moins cher. Un vendeur professionnel, par exemple celui qui a construit la maison pour la vendre, ne peut pas exclure la garantie. Une vente sous contrôle de justice se fait sans elle (article 1731).",
            "Ce guide donne de l'information générale. Pour votre maison et votre contrat, consultez un avocat ou un notaire.",
          ],
        },
        {
          heading: "Vous trouvez des parasites après l'achat",
          blocks: [
            {
              steps: [
                "Photographiez tout avant de nettoyer, avec la date et l'endroit. Gardez un insecte et un peu de sciure dans un pot fermé.",
                "Avisez le vendeur par écrit. L'article 1739 demande de le faire dans un délai raisonnable après la découverte. Si le problème apparaît peu à peu, le délai part du jour où vous avez pu en soupçonner la gravité et l'étendue.",
                "Laissez-le venir constater et réparer. Si vous commencez les travaux avant, vous risquez de les payer.",
                "Des réparations urgentes sont possibles si le défaut est dangereux ou risque d'endommager gravement la maison. Avisez quand même le vendeur et gardez des photos qui montrent l'urgence.",
                "Consultez un avocat. Selon Éducaloi, vous avez trois ans à partir de la découverte pour poursuivre.",
              ],
            },
            "Pour l'avis, [Éducaloi](https://educaloi.qc.ca/capsules/etapes-a-suivre-en-cas-de-vice-cache-dans-un-immeuble/) écrit que de façon générale, un délai de six mois à un an est raisonnable. Sa page en anglais parle de six mois. Les deux précisent que tout dépend des circonstances, alors écrivez dans les jours qui suivent.",
          ],
        },
        {
          heading: "Quand le rapport d'un exterminateur est utile",
          blocks: [
            "Avant l'achat, il sert quand l'inspecteur a noté des crottes, de la sciure ou des trous sans pouvoir nommer l'animal. CAA-Québec suggère de prévoir de 7 à 10 jours pour l'inspection dans la promesse d'achat, donc appelez vite.",
            "Demandez un document daté qui nomme l'espèce, situe les traces sur des photos et sépare ce qui est actif de ce qui est ancien. Pour la solidité du bois, il faut un ingénieur ou un entrepreneur en structure. Le guide sur les [fourmis charpentières](guide/get-rid-of-carpenter-ants) explique pourquoi le bois humide doit être réparé en même temps.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Le vendeur dit qu\'il ne savait pas. Est-ce que ça change quelque chose?',
          answer: "Il reste responsable d'un vice caché même s'il l'ignorait, selon Éducaloi, sauf si la vente exclut la garantie. S'il le connaissait ou ne pouvait l'ignorer, l'article 1728 du Code civil l'oblige aussi à réparer le préjudice que vous avez subi. Gardez ses courriels et ses déclarations.",
        },
        {
          question: "Puis-je traiter les souris avant la réponse du vendeur?",
          answer: "Les pages qu'on a consultées parlent de réparations et ne disent rien de l'extermination. Envoyez l'avis le jour même, prenez vos photos, puis demandez à un avocat si vous pouvez commencer. Gardez la facture et le rapport du traitement.",
        },
        {
          question: "J'achète d'une succession. Que faut-il savoir?",
          answer: "S'il y a un courtier, le liquidateur remplit le même formulaire au meilleur de sa connaissance. S'il ne peut pas répondre à une question, il l'indique et dit pourquoi. Lisez aussi la clause de garantie. Éducaloi range le liquidateur parmi les vendeurs non professionnels, qui peuvent vendre à vos risques et périls. L'inspection compte alors encore plus.",
        },
        {
          question: "Combien coûte l'extermination dans une maison?",
          answer: "Ça dépend du parasite, de la taille de la maison, de l'accès aux nids et des trous à boucher. Le [calculateur](quote) donne une estimation, puis on confirme le prix après une inspection gratuite. La réparation du bois n'est pas comprise.",
        },
      ],
    },
    en: {
      title: 'Buying a house with mice or carpenter ants in Quebec',
      description: 'What to look at during the visit, what the seller has to declare, what an inspection misses, and the written notice to send if you find pests later.',
      cardText: 'What to look at during the visit, and what to do if you find pests after buying.',
      heading: 'Buying a house that has mice or carpenter ants',
      summary: "Look for traces during the visit and read section D6 of the seller's declarations. If you find the problem after buying, take photos and notify the seller in writing before any work is done. A pest is not automatically a hidden defect. A lawyer or notary can tell you whether yours is one.",
      sections: [
        {
          heading: 'What to look at during the visit',
          blocks: [
            {
              table: {
                caption: 'The clues, room by room',
                head: ['Place', 'Clue', 'What it may mean'],
                rows: [
                  ['Outside', 'Branches touching the house, wood against the wall, holes at the foot of the foundation', 'A route for carpenter ants, a way in for rodents'],
                  ['Kitchen', 'Droppings under the sink or behind the stove, gnawed packaging', '[Mice or rats](guide/mouse-or-rat-droppings)'],
                  ['Basement', 'Small piles of sawdust, damp or soft wood', '[Carpenter ants](pest/carpenter-ants)'],
                  ['Beams and boards', 'Small round holes, fine powder', '[Wood insects](guide/holes-in-wood), active or long gone'],
                  ['Window frames', 'Slits in the woodwork, winged ants indoors', 'Possibly a nest in the house'],
                  ['Bedrooms', 'Small black spots on the seams of a mattress', '[Bed bugs](pest/bed-bugs)'],
                ],
              },
            },
            'A house that was cleaned the day before shows few droppings. Spend your time on holes, sawdust and damp wood, which a broom does not remove. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/carpenter-ants.html) points out that carpenter ants can signal a moisture problem or decaying wood.',
          ],
        },
        {
          heading: 'What the seller has to declare',
          blocks: [
            "When a private owner sells a house through a broker, they fill in a mandatory form, the [Declarations by the seller](https://oaciq.com/media/badfjazf/declarations-vendeur.pdf) (in French). Section D6 asks whether, to their knowledge, there have ever been insects or unwanted animals inside. The boxes name carpenter ants, mice, rats, bed bugs and bats. The form then asks whether an exterminator came. (We read the June 2022 version, the one that the brokers' regulator, the OACIQ, had online in December 2026. Condos have their own form.)",
            'If a box is ticked, ask for the invoice and the report. The legal warranty cannot be used to make the seller repair a problem they declared, warns [Éducaloi](https://educaloi.qc.ca/en/capsules/buying-without-a-legal-warranty/), so negotiate it before you sign. If there is no broker, ask the same questions in writing.',
          ],
        },
        {
          heading: 'What a pre-purchase inspection covers',
          blocks: [
            'It is a visual check. [CAA-Quebec](https://www.caaquebec.com/en/advices/buying-a-property/prepurchase-inspection-why-when-and-how) says no walls are opened and no furniture is moved, so a nest inside a partition can go unnoticed. The inspector still has to point out anything questionable and anything that needs a closer look.',
            'Read the contract before the inspection. According to [Éducaloi](https://educaloi.qc.ca/en/capsules/pre-purchase-inspections/), it may list things that will not be inspected. Ask whether signs of insects and rodents are among them. The law does not force you to have an inspection, but without one you take on the defects it would have revealed.',
          ],
        },
        {
          heading: 'When a pest becomes a hidden defect',
          blocks: [
            'Article 1726 of the [Civil Code](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf) (French text) covers a defect that makes the house unfit for its intended use, or so much less useful that you would not have bought it, or not at that price. For the defect to be hidden, [Éducaloi](https://educaloi.qc.ca/en/capsules/hidden-defects-in-homes/) gives three more requirements:',
            {
              list: [
                'A simple but careful inspection could not reveal it.',
                'You did not know about it.',
                'It already existed when you bought.',
              ],
            },
            'None of these texts names mice or ants, so a lot depends on how serious the damage is and what could be seen during the visit.',
            'Read your contract again too. A private owner can sell "without legal warranty", at your own risk. According to Éducaloi, your only option would then be to show that the seller hid the truth about something so important that, had you known, you would not have bought the house, or not at that price. A professional seller, such as one who built the house to sell it, cannot exclude the warranty. A sale under judicial authority comes without it (article 1731).',
            'This guide is general information. For your own house and contract, see a lawyer or a notary.',
          ],
        },
        {
          heading: 'You find pests after buying',
          blocks: [
            {
              steps: [
                'Photograph everything before you clean, with the date and place. Keep an insect and a bit of sawdust in a closed jar.',
                'Notify the seller in writing. Article 1739 asks you to do it within a reasonable time after the discovery. If the problem shows up gradually, the clock starts on the day you could suspect how serious and extensive it was.',
                'Let the seller come to see it and repair it. If you start the work first, you may end up paying for it.',
                'Urgent repairs are possible if the defect is dangerous or could seriously damage the house. Notify the seller anyway and keep photos that show the urgency.',
                'See a lawyer. According to Éducaloi, you have three years from the discovery to sue.',
              ],
            },
            "For the notice, [Éducaloi](https://educaloi.qc.ca/en/capsules/hidden-defects-in-homes-what-can-you-do/) gives six months as a general rule. Its French page says six months to a year. Both add that it depends on the circumstances, so write within days.",
          ],
        },
        {
          heading: "When an exterminator's report helps",
          blocks: [
            'Before you buy, it helps when the inspector has noted droppings, sawdust or holes without being able to name the animal. CAA-Quebec suggests allowing 7 to 10 days for the inspection in the promise to purchase, so call quickly.',
            'Ask for a dated document that names the species, shows the traces in photos and separates what is active from what is old. For the strength of the wood, you need an engineer or a structural contractor. The guide on [carpenter ants](guide/get-rid-of-carpenter-ants) explains why damp wood has to be repaired at the same time.',
          ],
        },
      ],
      faqs: [
        {
          question: 'The seller says they did not know. Does that change anything?',
          answer: 'They are still responsible for a hidden defect they were unaware of, according to Éducaloi, unless the sale excludes the warranty. If they knew, or could not have been unaware of it, article 1728 of the Civil Code also makes them compensate you for the harm you suffered. Keep their emails and declarations.',
        },
        {
          question: 'Can I treat the mice before the seller answers?',
          answer: 'The pages we read talk about repairs and say nothing about extermination. Send the notice the same day, take your photos, then ask a lawyer whether you can start. Keep the invoice and the treatment report.',
        },
        {
          question: 'I am buying from an estate. What should I know?',
          answer: 'If there is a broker, the liquidator fills in the same form to the best of their knowledge. If they cannot answer a question, they say so and explain why. Read the warranty clause too. Éducaloi lists liquidators among non-professional sellers, who can sell at your own risk. The inspection then matters even more.',
        },
        {
          question: 'How much does extermination cost in a house?',
          answer: 'It depends on the pest, the size of the house, how easy the nests are to reach and the gaps that need sealing. The [calculator](quote) gives an estimate, and we confirm the price after a free inspection. Wood repairs are not included.',
        },
      ],
    },
  },
};

export default buyingHousePests;
