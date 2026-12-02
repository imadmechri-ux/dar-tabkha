import type { RecipeDetail } from './types';

export const RECIPES_WORLD: Record<string, RecipeDetail> = {
  'soupe-oignon-gratinee': {
    intro: 'La soupe à l’oignon gratinée est un classique français : des oignons longuement caramélisés, un bouillon parfumé au thym, et une tranche de pain gratinée au gruyère.',
    equipment: ['Une casserole à fond épais', 'Un bol allant au four ou à la gratinée', 'Une cuillère en bois'],
    prepMinutes: 10, cookMinutes: 40,
    steps: [
      { title: 'Émincer les oignons', text: 'Épluchez l’oignon et émincez-le finement en rondelles.', minutes: 4 },
      { title: 'Caraméliser', text: 'Faites fondre le beurre (10 g) à feu doux et ajoutez l’oignon. Laissez-le cuire 20 minutes en remuant, jusqu’à ce qu’il soit brun doré.', minutes: 20 },
      { title: 'Mouiller', text: 'Versez le bouillon (350 ml) et le thym. Laissez mijoter 15 minutes, puis salez et poivrez.', minutes: 15 },
      { title: 'Préparer les bols', text: 'Versez la soupe dans un bol allant au four. Posez une tranche de pain (40 g) grillée à la surface.', minutes: 2 },
      { title: 'Gratiner', text: 'Parsemez de gruyère râpé (30 g) et passez sous le gril 3 à 5 minutes, jusqu’à ce que le fromage soit doré et bulleux.', minutes: 5 },
    ],
    tips: ['La couleur de la soupe vient de la caramélisation : ne la pressez pas, la patience fait le goût.', 'Un peu de vin blanc sec déglacé avant le bouillon est une option classique.', 'Surveillez la gratinée : le fromage brûle vite.'],
    serve: 'Dans son bol, bien chaud, avec une salade verte.',
    storage: 'Se garde 2 jours au frais. Réchauffez avant de gratiner.',
  },

  'quiche-epinards-chevre': {
    intro: 'Une quiche aux épinards et au chèvre frais, avec une pâte brisée maison. Elle se sert tiède ou froide, et se prépare à l’avance.',
    equipment: ['Un moule à tarte', 'Un saladier', 'Un rouleau', 'Une poêle'],
    prepMinutes: 25, cookMinutes: 30,
    steps: [
      { title: 'Préparer la pâte', text: 'Mélangez la farine (60 g), le beurre froid coupé en dés et une pincée de sel, jusqu’à obtenir du sable. Ajoutez une cuillère d’eau froide et formez une boule. Réfrigérez 15 minutes.', minutes: 15 },
      { title: 'Foncer le moule', text: 'Étalez la pâte au rouleau, garnissez le moule, piquez le fond à la fourchette.', minutes: 5 },
      { title: 'Cuire les épinards', text: 'Faites tomber les épinards (120 g) à la poêle, 2 minutes. Égouttez bien et hachez-les.', minutes: 4 },
      { title: 'Préparer la garniture', text: 'Battez les œufs (2) avec la crème (80 ml), une pincée de sel et de poivre. Ajoutez les épinards.', minutes: 3 },
      { title: 'Garnir et cuire', text: 'Versez la garniture dans la pâte, émiettez le chèvre (50 g) dessus. Enfournez à 180 °C pendant 30 minutes, jusqu’à ce que le centre soit juste ferme.', minutes: 30 },
    ],
    tips: ['Bien égoutter les épinards évite une quiche détrempée.', 'Une pâte froide reste feuilletée : ne la travaillez pas trop.', 'Laissez reposer 10 minutes avant de découper.'],
    serve: 'Tiède ou froide, avec une salade de mâche.',
    storage: 'Se garde 3 jours au frais. Se réchauffe au four doux.',
  },

  'poulet-moutarde-thym': {
    intro: 'Un poulet doré, nappé d’une sauce crémeuse à la moutarde de Dijon, aux champignons et au thym. Un plat français simple, réconfortant et rapide.',
    equipment: ['Une sauteuse avec couvercle', 'Un couteau', 'Une cuillère en bois'],
    prepMinutes: 10, cookMinutes: 25,
    steps: [
      { title: 'Dorer le poulet', text: 'Coupez le poulet (150 g) en morceaux. Salez, poivrez, et dorez-le dans l’huile à feu moyen-vif, 4 minutes par face. Réservez.', minutes: 10 },
      { title: 'Faire revenir', text: 'Dans la même sauteuse, faites revenir l’oignon émincé et les champignons tranchés 5 minutes, puis l’ail écrasé 1 minute.', minutes: 6 },
      { title: 'Créer la sauce', text: 'Ajoutez la crème (80 ml), la moutarde (une cuillère à café) et le thym. Remuez à feu doux.', minutes: 2 },
      { title: 'Mijoter', text: 'Remettez le poulet et son jus. Couvrez et laissez mijoter 8 à 10 minutes, jusqu’à ce que le poulet soit cuit à cœur.', minutes: 10 },
      { title: 'Servir', text: 'Rectifiez le sel, parsemez de thym frais si vous en avez, et servez avec la sauce.', minutes: 1 },
    ],
    tips: ['La crème ne doit jamais bouillir fort, sinon elle tranche.', 'Une moutarde à l’ancienne donne un goût plus rustique.', 'Un peu de bouillon de volaille éclaircit la sauce si elle épaissit trop.'],
    serve: 'Avec des pommes de terre vapeur ou du riz.',
    storage: 'Se garde 2 jours au frais. Réchauffez à feu doux, sans bouillir.',
  },

  ratatouille: {
    intro: 'La ratatouille est un plat provençal de légumes d’été mijotés, qui gagne en goût en reposant. Chaque légume est cuit à part, puis réuni dans la même cocotte.',
    equipment: ['Une grande cocotte', 'Une poêle', 'Un couteau'],
    prepMinutes: 20, cookMinutes: 30,
    steps: [
      { title: 'Couper les légumes', text: 'Coupez l’aubergine, la courgette et le poivron en dés de 2 cm. Émincez l’oignon et hachez l’ail.', minutes: 8 },
      { title: 'Faire dorer', text: 'Faites dorer l’aubergine dans une cuillère d’huile, 5 minutes à feu moyen. Ajoutez la courgette 3 minutes. Réservez.', minutes: 8 },
      { title: 'Préparer la base', text: 'Dans la cocotte, faites revenir l’oignon et le poivron 5 minutes, puis l’ail 1 minute.', minutes: 6 },
      { title: 'Ajouter la tomate', text: 'Ajoutez la tomate en dés et le thym. Laissez réduire 5 minutes.', minutes: 5 },
      { title: 'Réunir et mijoter', text: 'Remettez les légumes dorés, salez, couvrez et mijotez 20 minutes à feu doux.', minutes: 20 },
    ],
    tips: ['Cuire chaque légume séparément garde leur texture et évite l’eau.', 'La ratatouille est encore meilleure le lendemain, tiède.', 'Un filet d’huile d’olive crue en fin de cuisson relève le goût.'],
    serve: 'Chaude ou tiède, en accompagnement, ou en plat unique avec du pain.',
    storage: 'Se garde 4 jours au frais. Se congèle très bien.',
  },

  'croque-monsieur-dinde': {
    intro: 'Le croque-monsieur est le sandwich grillé français par excellence. Cette version utilise du blanc de dinde, pour rester adaptée au halal.',
    equipment: ['Une poêle', 'Un couteau', 'Un four ou un grille-pain (facultatif)'],
    prepMinutes: 5, cookMinutes: 8,
    steps: [
      { title: 'Préparer les tranches', text: 'Étalez la moutarde (une cuillère à café) sur une face de chaque tranche de pain.', minutes: 1 },
      { title: 'Garnir', text: 'Posez la dinde (60 g) et le gruyère râpé (30 g) sur une tranche, refermez avec la seconde.', minutes: 2 },
      { title: 'Dorer', text: 'Faites fondre le beurre (5 g) dans la poêle et dorez le sandwich 3 minutes par face, à feu moyen, en appuyant légèrement.', minutes: 6 },
      { title: 'Gratiner', text: 'Si vous en avez, passez le sandwich 2 minutes au four pour faire fondre le fromage.', minutes: 2 },
    ],
    tips: ['Le pain de mie se tient mieux que le pain frais.', 'Ajoutez un peu de gruyère sur le dessus pour un croque « madame » plus gourmand.', 'Coupez en deux en diagonale pour le servir.'],
    serve: 'Chaud, avec une salade verte.',
    storage: 'Se mange immédiatement.',
  },

  'riz-saute-oeuf': {
    intro: 'Le riz sauté aux œufs est un plat chinois de restes : le riz froid est saisi avec des œufs brouillés et de la sauce soja. Il se prépare en quelques minutes.',
    equipment: ['Un wok ou une grande poêle', 'Une spatule', 'Un bol'],
    prepMinutes: 5, cookMinutes: 10,
    steps: [
      { title: 'Préparer le riz', text: 'Utilisez du riz cuit la veille, refroidi (80 g). Émiettez-le avec les doigts pour séparer les grains.', minutes: 2 },
      { title: 'Brouiller les œufs', text: 'Battez les œufs (2). Dans le wok chaud avec un filet d’huile, faites-les brouiller en petits morceaux. Réservez.', minutes: 3 },
      { title: 'Sauter l’oignon', text: 'Ajoutez l’huile et l’oignon émincé finement. Faites-le revenir 1 minute.', minutes: 2 },
      { title: 'Sauter le riz', text: 'Ajoutez le riz et sautez à feu vif 3 minutes, en le remuant pour bien le chauffer.', minutes: 3 },
      { title: 'Assembler', text: 'Remettez les œufs, ajoutez la sauce soja et mélangez 1 minute. Servez aussitôt.', minutes: 1 },
    ],
    tips: ['Le riz frais est trop humide : il colle. Le riz de la veille reste sec.', 'Feu très vif et wok bien chaud : c’est ce qui donne le goût « wok ».', 'Ajoutez des petits pois ou de la carotte râpée pour la couleur.'],
    serve: 'Chaud, seul ou avec un plat de viande ou de légumes.',
    storage: 'Se garde 1 jour au frais. Se réchauffe à la poêle.',
  },

  'nouilles-sautees-poulet': {
    intro: 'Des nouilles aux œufs sautées avec du poulet et des légumes, au gingembre et à la sauce soja. C’est un plat de rue chinois, rapide et nourrissant.',
    equipment: ['Un wok ou une grande poêle', 'Une grande casserole', 'Une passoire'],
    prepMinutes: 10, cookMinutes: 10,
    steps: [
      { title: 'Cuire les nouilles', text: 'Faites cuire les nouilles aux œufs (90 g) 3 à 4 minutes dans l’eau bouillante. Égouttez et rincez à l’eau froide.', minutes: 5 },
      { title: 'Saisir le poulet', text: 'Coupez le poulet (120 g) en fines lamelles. Saisissez-les dans le wok chaud avec une cuillère d’huile, 3 minutes. Réservez.', minutes: 4 },
      { title: 'Sauter les légumes', text: 'Faites sauter la carotte et le poivron en fines lanières 2 minutes, avec le gingembre râpé et l’ail écrasé.', minutes: 3 },
      { title: 'Assembler', text: 'Remettez le poulet, ajoutez les nouilles et la sauce soja. Sautez à feu vif 2 minutes, jusqu’à ce que les nouilles soient bien enrobées.', minutes: 3 },
    ],
    tips: ['Rincer les nouilles à l’eau froide évite qu’elles collent.', 'Le gingembre râpé donne plus de parfum que le gingembre haché.', 'Ajoutez un filet d’huile de sésame en fin de cuisson si vous en avez.'],
    serve: 'Chaud, dans le wok ou dans des bols.',
    storage: 'Se garde 2 jours au frais. Réchauffez à la poêle avec un peu d’eau.',
  },

  'boeuf-brocoli-soja': {
    intro: 'Un sauté de bœuf aux brocolis, à la sauce soja et au gingembre. Le bœuf reste tendre grâce à une cuisson très rapide à feu vif.',
    equipment: ['Un wok ou une grande poêle', 'Une casserole pour le riz', 'Un couteau bien aiguisé'],
    prepMinutes: 15, cookMinutes: 15,
    steps: [
      { title: 'Cuire le riz', text: 'Rincez le riz (60 g) et cuisez-le à l’eau bouillante salée, 12 minutes, puis couvrez et laissez reposer.', minutes: 15 },
      { title: 'Couper la viande', text: 'Coupez le bœuf (120 g) en fines lanières, à contre-fil. Mélangez-le avec une cuillère de sauce soja.', minutes: 4 },
      { title: 'Saisir', text: 'Dans le wok très chaud, saisissez le bœuf 1 à 2 minutes, jusqu’à ce qu’il soit doré. Réservez.', minutes: 2 },
      { title: 'Sauter le brocoli', text: 'Dans le même wok, sautez le brocoli en petits bouquets 3 minutes, avec le gingembre et l’ail. Ajoutez un peu d’eau et couvrez 1 minute.', minutes: 4 },
      { title: 'Assembler', text: 'Remettez le bœuf, ajoutez la sauce soja restante et mélangez 1 minute. Servez avec le riz.', minutes: 1 },
    ],
    tips: ['Couper le bœuf à contre-fil le rend plus tendre.', 'Le brocoli doit rester croquant : ne le faites pas trop cuire.', 'Ne salez pas trop : la sauce soja est déjà salée.'],
    serve: 'Avec du riz blanc, des graines de sésame si vous en avez.',
    storage: 'Se garde 1 jour au frais. Le brocoli perd de sa fermeté au réchauffage.',
  },

  'tofu-saute-legumes': {
    intro: 'Un sauté de tofu croustillant avec du brocoli et de la carotte, au gingembre et à la sauce soja. Un plat végétal complet, servi sur du riz.',
    equipment: ['Une poêle ou un wok', 'Une casserole pour le riz', 'Un couteau'],
    prepMinutes: 10, cookMinutes: 15,
    steps: [
      { title: 'Cuire le riz', text: 'Cuisez le riz (60 g) à l’eau bouillante salée, puis couvrez et laissez reposer.', minutes: 15 },
      { title: 'Dorer le tofu', text: 'Coupez le tofu (150 g) en cubes, épongez-le. Dorez-le dans l’huile chaude 5 minutes, en le retournant, jusqu’à ce qu’il soit croustillant. Réservez.', minutes: 6 },
      { title: 'Sauter les légumes', text: 'Dans le wok, sautez le brocoli et la carotte en fines rondelles 3 minutes, avec le gingembre et l’ail.', minutes: 4 },
      { title: 'Assembler', text: 'Remettez le tofu, ajoutez la sauce soja et mélangez 1 minute.', minutes: 1 },
    ],
    tips: ['Épongez bien le tofu : il dore mieux et reste croustillant.', 'Le tofu ferme convient mieux au sauté que le tofu soyeux.', 'Ajoutez des graines de sésame grillées pour le croquant.'],
    serve: 'Sur du riz blanc, avec un filet de sauce soja.',
    storage: 'Se garde 2 jours au frais. Réchauffez à la poêle.',
  },

  'pad-thai': {
    intro: 'Le pad thaï est le plat national de Thaïlande : des nouilles de riz sautées avec des crevettes, un œuf, des cacahuètes, et un équilibre sucré-salé-acide au citron vert.',
    equipment: ['Un wok ou une grande poêle', 'Un bol pour tremper les nouilles', 'Un petit bol pour la sauce'],
    prepMinutes: 20, cookMinutes: 10,
    steps: [
      { title: 'Tremper les nouilles', text: 'Faites tremper les nouilles de riz (90 g) dans l’eau tiède 20 minutes, jusqu’à ce qu’elles soient souples mais encore fermes. Égouttez.', minutes: 20 },
      { title: 'Préparer la sauce', text: 'Dans un petit bol, mélangez la sauce de poisson (une cuillère à soupe), le miel (une cuillère à soupe) et le jus du demi-citron vert.', minutes: 2 },
      { title: 'Saisir les crevettes', text: 'Dans le wok chaud avec l’huile, faites sauter les crevettes (120 g) et l’ail 2 minutes. Poussez-les sur un côté.', minutes: 2 },
      { title: 'Brouiller l’œuf', text: 'Cassez l’œuf dans le wok et brouillez-le doucement avec les crevettes.', minutes: 1 },
      { title: 'Assembler', text: 'Ajoutez les nouilles et la sauce. Sautez 2 minutes à feu vif, puis servez avec les cacahuètes concassées (15 g) et des quartiers de citron vert.', minutes: 3 },
    ],
    tips: ['Les nouilles de riz cuisent vite : ne les faites pas bouillir, elles deviendraient molles.', 'Goûtez la sauce avant de l’ajouter : l’équilibre sucré-salé se règle à votre goût.', 'Servez le citron vert à part pour que chacun ajuste l’acidité.'],
    serve: 'Dans un plat, avec des cacahuètes, du citron vert et du piment.',
    storage: 'Se mange immédiatement. Les nouilles durcissent en refroidissant.',
  },

  'curry-vert-poulet': {
    intro: 'Le curry vert thaïlandais est un plat parfumé et très relevé, avec une pâte de curry vert et du lait de coco. Le poulet et l’aubergine absorbent bien la sauce.',
    equipment: ['Une casserole ou un wok', 'Une cuillère', 'Un couteau'],
    prepMinutes: 15, cookMinutes: 20,
    steps: [
      { title: 'Faire revenir la pâte', text: 'Versez environ un tiers du lait de coco (50 ml) dans une casserole. Faites-le chauffer et ajoutez la pâte de curry vert (une cuillère à soupe). Faites-la revenir 2 minutes pour libérer les arômes.', minutes: 3 },
      { title: 'Cuire le poulet', text: 'Ajoutez le poulet coupé en morceaux (150 g) et faites-le dorer 3 minutes. Versez le reste du lait de coco.', minutes: 4 },
      { title: 'Mijoter', text: 'Ajoutez l’aubergine en dés et laissez mijoter 12 minutes, à feu doux, jusqu’à ce que le poulet soit cuit.', minutes: 12 },
      { title: 'Finir', text: 'Hors du feu, ajoutez le jus du quart de citron vert et les feuilles de basilic déchirées.', minutes: 1 },
    ],
    tips: ['Faire revenir la pâte dans un peu de lait de coco libère ses arômes.', 'Le piment vert est un des piments les plus forts : ajustez la quantité de pâte.', 'Servez avec du riz jasmin pour absorber la sauce.'],
    serve: 'Avec du riz jasmin, et du basilic thaï si vous en avez.',
    storage: 'Se garde 2 jours au frais. Réchauffez à feu doux sans faire bouillir.',
  },

  'tom-yum-crevettes': {
    intro: 'Le tom yum est une soupe thaïlandaise aigre-piquante, parfumée à la citronnelle, au gingembre et au citron vert. Elle se prépare en vingt minutes.',
    equipment: ['Une casserole', 'Une louche', 'Un couteau'],
    prepMinutes: 10, cookMinutes: 15,
    steps: [
      { title: 'Infuser', text: 'Dans la casserole, portez le bouillon (400 ml) à ébullition avec la citronnelle écrasée et le gingembre en tranches. Laissez frémir 5 minutes.', minutes: 6 },
      { title: 'Cuire les légumes', text: 'Ajoutez les champignons tranchés, la tomate en quartiers et le piment émincé. Laissez cuire 4 minutes.', minutes: 4 },
      { title: 'Ajouter les crevettes', text: 'Ajoutez les crevettes (120 g) et cuisez 2 à 3 minutes, jusqu’à ce qu’elles deviennent roses.', minutes: 3 },
      { title: 'Assaisonner', text: 'Hors du feu, ajoutez la sauce de poisson, le jus du demi-citron vert et la coriandre ciselée. Goûtez : la soupe doit être à la fois acide, salée et piquante.', minutes: 1 },
    ],
    tips: ['Ne faites pas bouillir le citron vert : il perdrait son parfum.', 'Retirez la citronnelle avant de servir si vous ne voulez pas la mâcher.', 'Vous pouvez ajouter du lait de coco pour une version « tom yum crémeux ».'],
    serve: 'Très chaude, avec du riz à côté.',
    storage: 'Se mange le jour même. Réchauffez sans faire bouillir fort.',
  },

  'tom-kha-gai': {
    intro: 'Le tom kha gai est une soupe thaïlandaise au lait de coco, au poulet et aux champignons, parfumée à la citronnelle et au citron vert. Douce et acidulée, elle est très réconfortante.',
    equipment: ['Une casserole', 'Une louche', 'Un couteau'],
    prepMinutes: 10, cookMinutes: 15,
    steps: [
      { title: 'Infuser le lait de coco', text: 'Dans la casserole, faites chauffer le lait de coco (200 ml) avec la citronnelle écrasée et le gingembre en tranches. Laissez infuser 5 minutes à feu doux.', minutes: 6 },
      { title: 'Cuire le poulet', text: 'Ajoutez le poulet coupé en fines lamelles (100 g) et les champignons tranchés. Cuisez 8 minutes à feu doux.', minutes: 8 },
      { title: 'Assaisonner', text: 'Hors du feu, ajoutez la sauce de poisson, le jus du demi-citron vert et la coriandre ciselée.', minutes: 1 },
      { title: 'Servir', text: 'Versez dans les bols et servez aussitôt.', minutes: 1 },
    ],
    tips: ['Le lait de coco ne doit pas bouillir fort, sinon il tranche.', 'Pour une version plus relevée, ajoutez un peu de piment.', 'Retirez la citronnelle et le gingembre avant de servir.'],
    serve: 'Bien chaude, avec du riz jasmin.',
    storage: 'Se garde 2 jours au frais. Réchauffez à feu doux.',
  },
};
