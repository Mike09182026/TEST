window.LANG_PAGES = window.LANG_PAGES || {};
window.LANG_PAGES.fr = {};

window.LANG_PAGES.fr.index = {
  title: "CB Tec | JBA256G3 v1.0 — Vos fichiers privés méritent votre propre serrure",
  main: `
    <section class="hero">
      <div class="container">
        <span class="badge">100 % pur natif (&lt; 1 MB, lancement instantané) | Chiffrement indépendant 256-bit &times; KDF 32 MiB | Zéro Electron et zéro bibliothèque crypto tierce</span>
        <h1>Vos fichiers privés méritent<br><span>votre propre serrure, pas une serrure publique</span></h1>
        <p class="lead">Un <strong>système de chiffrement hors ligne 100 % pur natif</strong> (édition complète portable : <strong>291 KB</strong> sous Windows, <strong>866 KB</strong> macOS Universal, <strong>101 KB</strong> sous Linux) articulé autour d'une <strong>KDF bi-phase résistante en mémoire de 32 MiB</strong>, de justificatifs numériques personnalisés et du verrouillage sur l'appareil local. Testez gratuitement toutes les fonctionnalités avec <strong>JBA256G3 Trial v1.0</strong> (le déchiffrement est gratuit à vie), ou intégrez <strong>JBA256G3 v1.0</strong> et notre SDK natif directement dans vos flux d'entreprise.</p>
        <div class="cta-row">
          <a href="download.html" class="btn btn-primary">Télécharger JBA256G3 Trial v1.0 (Win / macOS / Linux)</a>
          <a href="enterprise.html" class="btn btn-outline">Évaluation Entreprise &amp; SDK</a>
        </div>
        <div class="hierarchy-bar">
          <strong>CB Tec</strong> (Moteur de chiffrement indépendant) &rarr; <strong>JBA256G3 v1.0</strong> (Édition complète illimitée &amp; SDK Entreprise) &rarr; <strong>JBA256G3 Trial v1.0</strong> (Essai gratuit 500 MB) + <strong>JBA256G3-Verify</strong> (Vérificateur d'authenticité) | Produit autonome : <strong>Avalon ColdKey</strong>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">Pourquoi bâtir notre propre moteur de zéro ?</h2>
        <p class="section-desc">Les standards publics gouvernementaux jouent le rôle du portail d'entrée d'une résidence : nous ne remettons pas en cause la solidité de ce portail, mais il subit des attaques à l'échelle mondiale chaque jour (parfois depuis plus de 20 ans). À l'intérieur de votre propre foyer, vous méritez une serrure privée distincte, moderne, à forte diversité et 100 % native. Quiconque cible vos données devra franchir le portail public, puis se heurter à votre propre serrure.</p>
        <div class="grid-3">
          <div class="card">
            <span class="card-num">01 / Dissociez votre serrure privée du portail public</span>
            <h3>Inédit, distinct et exempt des CVE open source partagées</h3>
            <p>La majorité des logiciels commerciaux et outils cloud reposent sur la même poignée de bibliothèques cryptographiques open source. Une seule faille dans la chaîne logicielle expose des millions d'utilisateurs d'un coup. Notre architecture 100 % native à forte diversité offre à vos fichiers une ligne de défense indépendante.</p>
          </div>
          <div class="card">
            <span class="card-num">02 / Transit réseau vs stockage sur disque</span>
            <h3>Les standards post-quantiques de transit ne sont pas conçus pour le stockage de masse</h3>
            <p>Les standards post-quantiques sur réseaux euclidiens (NIST FIPS 203/204/205) sont pensés pour les négociations réseau et les signatures numériques. Leurs clés de plusieurs kilo-octets ne sont pas adaptées au chiffrement en masse de milliers de fichiers statiques et dossiers de projets sur votre disque dur, NAS ou clé USB.</p>
          </div>
          <div class="card">
            <span class="card-num">03 / Ultraléger et jamais otage de vos fichiers</span>
            <h3>Lancement instantané sous 1 MB et vérifiable indépendamment</h3>
            <p>Zéro Electron, zéro Chromium, zéro OpenSSL. Notre exécutable natif de moins de 1 MB fonctionne strictement hors ligne, sans télémétrie ni porte dérobée. Même après 30 jours ou 10 chiffrements d'essai, <strong>le déchiffrement reste gratuit à vie</strong> — accompagné d'un auto-contrôle au démarrage en quelques millisecondes et de l'outil autonome <code>JBA256G3-Verify</code>.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">04 / Justificatifs numériques pensés pour l'humain</span>
            <h3>Fini les mots de passe illisibles à mémoriser</h3>
            <p>Les outils classiques obligent les utilisateurs à retenir des suites absurdes de symboles. Nous levons cette contrainte : choisissez n'importe quelle photo, vidéo familiale ou document connu de vous seul comme <strong>justificatif numérique</strong> — et <strong>la robustesse du chiffrement reste maximale quel que soit le fichier choisi</strong>.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">05 / Verrouillage local sur l'appareil en un clic</span>
            <h3>Verrouillé sur votre ordinateur — comme un iPhone</h3>
            <p>Tout comme un iPhone lie les données directement à son matériel, l'activation du verrouillage local associe strictement les fichiers chiffrés à cet ordinateur précis. Déplacez le fichier sur une autre machine et il devient impossible à déchiffrer — sans qu'aucun paramètre de liaison interne ne soit divulgué.</p>
          </div>
        </div>
        <div class="quote-box">
          « Vous ne laisseriez pas votre logement grand ouvert en comptant uniquement sur le portail de l'immeuble. Vos actifs numériques privés méritent une serrure hors ligne, sans cloud et intuitive, contrôlée exclusivement par vous. »
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">Comment se compare-t-il aux outils du quotidien ?</h2>
        <p class="section-desc">Aucun jargon cryptographique requis — comparez les différences concrètes en un coup d'œil.</p>

        <div class="table-wrap" style="margin-bottom: 36px;">
          <table>
            <thead>
              <tr>
                <th>Ce qui compte le plus pour vous</th>
                <th class="center">Archives protégées<br>(ZIP / 7z)</th>
                <th class="center">Disques cloud<br>(Stockage en ligne)</th>
                <th class="center">Outils bureau classiques</th>
                <th class="center col-highlight">CB Tec / JBA256G3 v1.0</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Mes fichiers quittent-ils un jour mon ordinateur ?</td>
                <td class="center">&#x2705; Non</td>
                <td class="center">&#x274C; Envoyés dans le cloud</td>
                <td class="center">&#x2705; Non</td>
                <td class="center col-highlight">&#x2705; 100 % hors ligne (air-gapped)</td>
              </tr>
              <tr>
                <td>Empreinte logicielle et vitesse de lancement</td>
                <td class="center">&#x2705; Léger</td>
                <td class="center">&#x26A0;&#xFE0F; Exige réseau et synchro</td>
                <td class="center">&#x26A0;&#xFE0F; Souvent plusieurs dizaines à 100+ MB</td>
                <td class="center col-highlight">&#x2705; Natif &lt; 1 MB, lancement en quelques ms</td>
              </tr>
              <tr>
                <td>Les noms de fichiers sont-ils masqués dans les dossiers verrouillés ?</td>
                <td class="center">&#x274C; Noms souvent visibles</td>
                <td class="center">&#x26A0;&#xFE0F; Le fournisseur voit l'arborescence</td>
                <td class="center">&#x26A0;&#xFE0F; Archivage manuel souvent requis</td>
                <td class="center col-highlight">&#x2705; Tous les noms et sous-dossiers masqués</td>
              </tr>
              <tr>
                <td>Risque de suppression accidentelle ou d'écrasement ?</td>
                <td class="center">&#x26A0;&#xFE0F; Écrasement facile</td>
                <td class="center">&#x26A0;&#xFE0F; Dépend des règles de synchro</td>
                <td class="center">&#x26A0;&#xFE0F; Certains écrasent ou bloquent</td>
                <td class="center col-highlight">&#x2705; Conserve les originaux par défaut ; enregistre les doublons en <code>(1)</code></td>
              </tr>
              <tr>
                <td>Puis-je utiliser une photo ou un fichier personnel comme justificatif numérique ?</td>
                <td class="center">&#x274C; Mot de passe seul</td>
                <td class="center">&#x274C; Non</td>
                <td class="center">&#x274C; Rare et laisse souvent des traces</td>
                <td class="center col-highlight">&#x2705; Tout fichier devient un justificatif 256-bit sans aucun indice d'en-tête</td>
              </tr>
              <tr>
                <td>Puis-je verrouiller des fichiers strictement sur cet ordinateur ?</td>
                <td class="center">&#x274C; Non</td>
                <td class="center">&#x274C; Non</td>
                <td class="center">&#x274C; Rarement pris en charge</td>
                <td class="center col-highlight">&#x2705; Verrouillage matériel en un clic ; indéchiffrable sur une autre machine</td>
              </tr>
              <tr>
                <td>En cas d'altération de 1 bit, produit-il du texte en clair corrompu ?</td>
                <td class="center">&#x26A0;&#xFE0F; Peut produire des fichiers partiellement corrompus</td>
                <td class="center">&#x26A0;&#xFE0F; Variable selon l'éditeur</td>
                <td class="center">&#x26A0;&#xFE0F; Beaucoup déchiffrent avant de vérifier</td>
                <td class="center col-highlight">&#x2705; Vérifie le sceau complet d'abord ; 0 octet écrit en cas d'altération</td>
              </tr>
              <tr>
                <td>Puis-je encore déchiffrer mes anciens fichiers après la fin de l'essai ?</td>
                <td class="center">&#x2705; Oui</td>
                <td class="center">&#x274C; Risque de blocage sans abonnement</td>
                <td class="center">&#x26A0;&#xFE0F; Renouvellement parfois imposé</td>
                <td class="center col-highlight">&#x2705; Déchiffrement gratuit à vie — vos données ne sont jamais prises en otage</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2" style="margin-bottom: 36px;">
          <div class="card">
            <span class="card-num">COUCHE TRANSIT RÉSEAU</span>
            <h3>Cryptographie standard sur réseaux euclidiens (NIST FIPS 203 / 204 / 205)</h3>
            <p>Voyez-la comme un fourgon blindé qui protège les négociations Internet en direct et les signatures numériques. Ses clés de plusieurs kilo-octets sont conçues pour les protocoles de transit, pas pour chiffrer de volumineuses archives statiques sur disque dur.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">COUCHE DISQUE LOCAL &amp; ARCHIVES</span>
            <h3>CB Tec / JBA256G3 v1.0 (Chiffrement hors ligne 256-bit pur natif)</h3>
            <p>Voyez-le comme un coffre-fort en titane dissimulé chez vous : binaire natif inférieur à <span class="mono">1 MB</span>, surcoût fixe minimal <span class="mono">&lt; 150 octets</span>, KDF résistante en mémoire de <span class="mono">32 MiB</span> (~<span class="mono">33,3 MiB</span> de RAM maximale), scellant un dossier de 100 MB en environ <span class="mono">1,3 seconde</span>.</p>
          </div>
        </div>

        <div class="grid-3">
          <div class="card">
            <span class="card-num">ÉTAPE 1</span>
            <h3>Glissez des fichiers ou un dossier</h3>
            <p>Déposez jusqu'à 5 fichiers individuels ou un dossier de projet complet. Les fichiers cachés, liens symboliques et fichiers système à risque sont automatiquement ignorés — et vous pouvez <strong>double-cliquer sur tout fichier <code>.JBS</code> pour le déchiffrer directement</strong>.</p>
          </div>
          <div class="card">
            <span class="card-num">ÉTAPE 2</span>
            <h3>Choisissez votre protection librement</h3>
            <p>Une fois connecté, configurez la protection selon vos préférences : définissez une clé dédiée au fichier, sélectionnez une photo, vidéo ou document comme justificatif numérique, ou activez le verrouillage local sur l'appareil en un clic.</p>
          </div>
          <div class="card">
            <span class="card-num">ÉTAPE 3</span>
            <h3>Scellement inviolable, zéro écrasement</h3>
            <p>Les fichiers individuels ne détruisent l'original qu'après validation du sceau ; les dossiers conservent les répertoires d'origine par défaut avec suppression confirmée en option. Les doublons lors de la restauration sont automatiquement enregistrés sous <code>DossierProjet (1)</code> afin de ne jamais écraser vos fichiers existants.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">Synthèse en 30 secondes pour la direction et les achats</h2>
        <p class="section-desc">Sans avoir besoin d'examiner du code source — voici les quatre coûts opérationnels que CB Tec élimine dès le premier jour.</p>
        <div class="grid-4" style="margin-bottom: 24px;">
          <div class="card">
            <span class="card-num">CONTRÔLE PI &amp; DÉPARTS</span>
            <h3>Transferts et livraisons fournisseurs sécurisés</h3>
            <p>Verrouillez plans techniques, poids de modèles IA ou grilles tarifaires avec des justificatifs numériques ou le verrouillage sur l'appareil : les fichiers sortis du matériel de l'entreprise ne peuvent tout simplement pas être déchiffrés.</p>
          </div>
          <div class="card">
            <span class="card-num">ZÉRO URGENCE CVE</span>
            <h3>Sortez du cycle infernal des correctifs open source</h3>
            <p>Aucune dépendance OpenSSL, BoringSSL ou Electron : vos équipes d'ingénierie ne sacrifieront plus leurs week-ends à recompiler en urgence à chaque nouvelle CVE tierce.</p>
          </div>
          <div class="card">
            <span class="card-num">ZÉRO ABONNEMENT CLOUD</span>
            <h3>Fonctionnement air-gapped, données sur site</h3>
            <p>Aucuns frais de coffre cloud par utilisateur et zéro exposition aux fuites d'entiercement de clés tiers. Prêt à l'emploi pour les usines hors ligne et les réseaux d'entreprise isolés.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">ISOLATION PRIVÉE &amp; AUTHENTICITÉ</span>
            <h3>Domaines dédiés et justificatifs anti-contrefaçon</h3>
            <p>Cœur SDK natif de moins de 135 KB — avec domaines de chiffrement privés dédiés par entreprise et justificatifs infalsifiables de vérification d'origine prêts pour un déploiement rapide.</p>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="enterprise.html" class="btn btn-primary">Explorer l'évaluation Entreprise, les scénarios et l'intégration &rarr;</a>
          <a href="contact.html" class="btn btn-outline">Nous contacter directement</a>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.g3 = {
  title: "Moteur phare JBA256G3 v1.0 | CB Tec",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">ÉDITION COMPLÈTE PHARE JBA256G3 v1.0 &middot; MOTEUR 100 % PUR NATIF</span>
        <h1><span>JBA256G3 v1.0</span> : un chiffrement indépendant 2<sup>256</sup> dans un moteur natif de moins de 1 MB</h1>
        <p class="lead">L'édition complète illimitée de CB Tec, conçue pour les charges de travail personnelles et professionnelles exigeantes. Zéro Electron, zéro bibliothèque cryptographique tierce : elle associe une entropie de qualité bruit blanc, des justificatifs numériques personnalisés, le verrouillage en un clic sur l'appareil et une défense anti-force brute de 32 MiB pour traiter sans effort des contrats de quelques kilo-octets comme des modèles IA de plusieurs gigaoctets.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-3" style="margin-bottom: 24px;">
          <div class="card card-accent">
            <span class="card-num">ATOUT 01 | ESPACE DE CLÉ 2^256 &times; ENTROPIE BRUIT BLANC</span>
            <h3>Chiffrement haute robustesse à sortie de type bruit blanc</h3>
            <p>Espace de clé indépendant 256-bit (2<sup>256</sup>). Même lors de tests extrêmes sur des fichiers dégénérés composés uniquement de zéros ou de uns, le texte chiffré atteint une entropie de Shannon quasi idéale de <span class="mono">7,9998+ bits/octet</span> sans aucune fuite structurelle.</p>
          </div>
          <div class="card">
            <span class="card-num">ATOUT 02 | LANCEMENT PUR NATIF SOUS 1 MB</span>
            <h3>Zéro Electron &middot; Zéro crypto externe &middot; 100 % hors ligne</h3>
            <p>Appelle directement les interfaces natives du système sans surcharge d'exécution : fichier unique portable Windows <span class="mono">291 KB</span> (édition 7 langues <span class="mono">339 KB</span>), macOS Universal <span class="mono">866 KB</span>, Linux <span class="mono">101 KB</span> — lancement en quelques millisecondes et zéro module réseau.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">ATOUT 03 | PROTECTION PENSÉE POUR L'HUMAIN</span>
            <h3>Justificatifs numériques personnalisés &times; Verrouillage local</h3>
            <p>Abandonnez les mots de passe complexes impossibles à retenir. Utilisez toute photo, vidéo familiale ou document comme justificatif numérique à pleine entropie sans compromettre la sécurité — ou verrouillez vos fichiers strictement sur une seule machine en un clic.</p>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom: 28px;">
          <div class="card">
            <span class="card-num">ATOUT 04 | ANTI-FORCE BRUTE &amp; VÉRIFIÉ</span>
            <h3>KDF résistante en mémoire 32 MiB et tests de sécurité internes</h3>
            <p>La KDF bi-phase de 32 MiB résistante aux canaux auxiliaires (~<span class="mono">146,3 ms</span> par dérivation) multiplie par <strong>2,3&times;</strong> le coût d'une attaque par force brute hors ligne par rapport aux conceptions classiques de 16 MiB — validée par nos suites internes de tests de canaux auxiliaires, d'effet avalanche et de fuzzing.</p>
          </div>
          <div class="card">
            <span class="card-num">ATOUT 05 | RAM CONSTANTE &amp; RESTAURATION SÛRE</span>
            <h3>Taille de fichier illimitée et protection <code>(1)</code> anti-écrasement</h3>
            <p>La mémoire maximale reste constante à <span class="mono">~33,3 MiB</span> de 1 MiB à plusieurs dizaines de Go (surcoût <span class="mono">&lt; 150 octets</span>), avec chiffrement reprenable et restauration par double-clic sur <code>.JBS</code>. Les dossiers conservent les originaux par défaut et enregistrent automatiquement les doublons sous <code>(1)</code>.</p>
          </div>
          <div class="card">
            <span class="card-num">ATOUT 06 | DOUBLE VERROUILLAGE ANTI-ALTÉRATION</span>
            <h3>Auto-contrôle du binaire &times; Sceau cryptographique intégral</h3>
            <p>Chaque démarrage effectue un contrôle d'intégrité en quelques millisecondes : la modification d'un seul bit de l'exécutable bloque immédiatement toute opération. Les fichiers chiffrés vérifient l'intégralité de leur sceau avant d'écrire le moindre octet de texte en clair.</p>
          </div>
        </div>

        <div class="quote-box">
          Remarque importante : CB Tec applique strictement le principe zéro porte dérobée et zéro entiercement cloud — nous ne détenons aucune clé maître de récupération. Conservez toujours des sauvegardes hors ligne de vos clés et justificatifs numériques ; si le verrouillage local est activé, déchiffrez vos fichiers avant de remplacer le matériel informatique.
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top: 24px;">
          <a href="download.html" class="btn btn-primary">Essayer JBA256G3 Trial v1.0 gratuitement &rarr;</a>
          <a href="guide.html" class="btn btn-outline">Lire le guide utilisateur illustré</a>
          <a href="technology.html" class="btn btn-outline">Consulter l'architecture technique et les benchmarks</a>
          <a href="contact.html?topic=enterprise" class="btn btn-outline">Se renseigner sur l'édition complète et le SDK Entreprise</a>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.avalon = {
  title: "Avalon ColdKey | Coffre hors ligne pour phrases de récupération et clés privées Web3 | CB Tec",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">AVALON COLDKEY | GAMME AUTONOME CB TEC</span>
        <h1><span>Avalon ColdKey</span> : sauvegarde à froid hors ligne pour phrases de récupération et clés privées Web3</h1>
        <p class="lead"><strong>Avalon ColdKey</strong> est le produit autonome de sauvegarde à froid hors ligne de CB Tec, spécialement conçu pour protéger les phrases de récupération (12 / 24 mots) des portefeuilles matériels de cryptomonnaies et les longues clés privées impossibles à mémoriser — permettant à la fois une conservation air-gapped et une transmission sécurisée des actifs.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-3" style="margin-bottom: 28px;">
          <div class="card card-accent">
            <span class="card-num">PROTECTION DES CLÉS PRIVÉES &amp; TRANSMISSION SÛRE</span>
            <h3>Éliminez l'exposition papier/acier et sécurisez la transmission</h3>
            <p>Au-delà de son adresse publique, chaque portefeuille repose sur une longue clé privée ou une phrase de 24 mots que personne ne peut retenir — exposant les supports papier ou métalliques au moindre regard ou cliché photographique. Avalon ColdKey scelle l'intégralité de votre phrase de récupération grâce à des justificatifs numériques ou au verrouillage matériel ; <strong>lorsque vous devez transférer ou léguer l'accès à un bénéficiaire désigné, il suffit de lui remettre la capsule scellée afin qu'il la déverrouille selon vos instructions</strong>.</p>
          </div>
          <div class="card">
            <span class="card-num">JUSTIFICATIFS NUMÉRIQUES &times; VERROUILLAGE MATÉRIEL</span>
            <h3>Photos, vidéos ou verrouillage matériel — zéro indice d'en-tête</h3>
            <p>Propulsé par notre KDF résistante en mémoire de 32 MiB, nos justificatifs numériques personnalisés et le verrouillage local : sélectionnez une photo ou une vidéo personnelle comme justificatif numérique 256-bit sans aucun indice dans l'en-tête du fichier, afin qu'une clé USB de sauvegarde volée ne révèle rien.</p>
          </div>
          <div class="card">
            <span class="card-num">ZÉRO TÉLÉMÉTRIE &middot; VÉRITABLE AIR-GAP</span>
            <h3>Créez et restaurez câble réseau débranché</h3>
            <p>Aucun module réseau, aucun fichier temporaire en clair sur disque et effacement immédiat de la RAM après usage — conçu pour fonctionner proprement sur des ordinateurs dédiés strictement isolés, sans faire confiance à aucun cloud tiers.</p>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="roadmap.html" class="btn btn-primary">Voir la feuille de route Avalon ColdKey &rarr;</a>
          <a href="contact.html?topic=enterprise" class="btn btn-outline">Demandes institutionnelles de sauvegarde à froid</a>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.technology = {
  title: "Architecture & Benchmarks | CB Tec & JBA256G3 v1.0",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">DOSSIER D'INGÉNIERIE ASSAINI OPSEC POUR ARCHITECTES ET RSSI</span>
        <h1>Comment est-il conçu ? <span>Vérifiez les chiffres mesurés</span></h1>
        <p class="lead">Rédigé à l'intention des évaluateurs techniques. Afin de protéger notre propriété intellectuelle, la sélection interne des constantes, les paramètres d'ordonnancement et les mécanismes anti-altération à l'exécution ne sont pas publiés ; nous expliquons plutôt notre architecture de sécurité à travers des principes cryptographiques éprouvés, accompagnés des benchmarks natifs reproductibles de <code>JBA256G3 v1.0</code>, des vérifications Clang ASan + UBSan et de nos tests de sécurité internes.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <h2 class="section-title">Six piliers de sécurité fondamentaux (100 % pur natif, zéro crypto externe)</h2>
        <p class="section-desc">Non-RSA, non-AES et totalement dépourvu de S-Boxes à tables de consultation. Zéro Electron, Chromium, BoringSSL, OpenSSL, AES, SHA ou Argon2 — avec détection automatique de 7 langues dans un unique binaire pur natif de moins de 1 MB.</p>
        <div class="grid-2">
          <div class="card">
            <span class="card-num">PILIER 01 | CONCEPTION MULTI-PRIMITIVES À SÉPARATION DE DOMAINES</span>
            <h3>Isolation orthogonale stricte entre primitives clés</h3>
            <p>Suivant les principes de séparation de domaines de Bellare &amp; Rogaway et l'approche NUMS, notre noyau de chiffrement par flot symétrique, notre noyau de hachage/MAC 256-bit et notre KDF résistante en mémoire opèrent dans des domaines de constantes mathématiquement indépendants et orthogonaux pour empêcher toute corrélation inter-primitives. Les nonces proviennent directement du CSPRNG natif du système d'exploitation.</p>
          </div>
          <div class="card">
            <span class="card-num">PILIER 02 | DIFFUSION ARX &times; CHAOS HAUTE DIMENSION</span>
            <h3>Zéro S-Box tabulée, exécution en temps constant</h3>
            <p>Élimine les tables de consultation S-Box vulnérables aux attaques temporelles sur le cache au profit d'un repliement non linéaire sur entiers larges, d'une arithmétique modulaire à nombres premiers dynamiques et d'un brassage chaotique ARX — sans branchements ni accès mémoire dépendants du secret (ratios temporels mesurés proches de <span class="mono">1,00&times;</span>).</p>
          </div>
          <div class="card">
            <span class="card-num">PILIER 03 | COUCHE NON LINÉAIRE MODULAIRE DYNAMIQUE</span>
            <h3>Sélection par masque binaire contre les chemins linéaires et différentiels</h3>
            <p>Introduit une couche non linéaire modulaire dynamique à grands nombres premiers lors de la génération de sous-clés et de l'absorption du hachage, remplaçant les branchements conditionnels par une sélection par masque binaire en temps constant afin de briser les pistes différentielles et approximations linéaires sans fuite temporelle.</p>
          </div>
          <div class="card">
            <span class="card-num">PILIER 04 | KDF BI-PHASE ANTI-TMTO DE 32 MiB</span>
            <h3>Mur mémoire conçu pour bloquer le cassage GPU / ASIC</h3>
            <p>KDF bi-phase 100 % pure JBA résistante aux canaux auxiliaires et dure en mémoire (<span class="mono">32 MiB</span> de mémoire de travail), associable à des justificatifs numériques personnalisés, des clés dédiées ou le verrouillage sur l'appareil. La latence médiane sur un cœur Apple Silicon est d'environ <span class="mono">~146,3 ms</span> (<span class="mono">~33,3 MiB</span> de RAM maximale) — relevant le seuil de cassage hors ligne de <strong>2,3&times;</strong> face aux conceptions classiques de 16 MiB.</p>
          </div>
          <div class="card">
            <span class="card-num">PILIER 05 | ENCRYPT-THEN-MAC (EtM) STRICT</span>
            <h3>Vérification intégrale préalable — zéro octet écrit en cas d'altération</h3>
            <p>Architecture Encrypt-then-MAC combinant clé maître 256-bit, nonce CSPRNG OS 128-bit et sceau intégral 256-bit. La vérification en deux passes avec verrouillage de fichier déjoue les conditions de course TOCTOU : la moindre altération de 1 bit interrompt le déchiffrement avec <strong>0 octet de texte en clair écrit sur le disque</strong>.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">PILIER 06 | JUSTIFICATIFS NUMÉRIQUES &amp; AUTO-CONTRÔLE AU DÉMARRAGE</span>
            <h3>Encapsulation sans indice, garde anti-traversée de chemin et auto-vérification</h3>
            <p>N'importe quel fichier physique se transforme en justificatif numérique 256-bit à pleine entropie tout en produisant une encapsulation uniforme masquant les métadonnées dans tous les modes. Les conteneurs de dossiers en flux continu n'écrivent aucun fichier temporaire en clair sur SSD, bloquent la traversée de répertoires et l'évasion par liens symboliques, renomment automatiquement les doublons en <code>(1)</code> et vérifient l'intégrité du binaire en quelques millisecondes au lancement.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">Analyse structurelle : deux faiblesses négligées des conceptions symétriques classiques</h2>
        <p class="section-desc">À l'ère post-quantique et de la cryptanalyse assistée par IA de fin 2026 et au-delà, les couches symétriques et de hachage font face à deux vulnérabilités structurelles au-delà de la cryptographie à clé publique et des réseaux structurés.</p>
        <div class="grid-2" style="margin-bottom: 36px;">
          <div class="card card-accent">
            <span class="card-num">DIFFÉRENCE 01 | CIBLE MOUVANTE VS TABLES STATIQUES MONDIALES</span>
            <h3>Tables de constantes mondiales figées vs domaines de constantes privés d'entreprise</h3>
            <p style="margin-bottom: 10px;"><strong>Risque d'homogénéité des standards classiques :</strong> des milliards d'appareils dans le monde partagent exactement les mêmes constantes de tour statiques fixées il y a des décennies — créant une cible mondiale unique si de futurs précalculs ou raccourcis analytiques apparaissent.</p>
            <p><strong>L'avantage cible mouvante de CB Tec :</strong> les primitives clés occupent des domaines de constantes mathématiquement <strong>indépendants et orthogonaux</strong>, et notre SDK Entreprise compile des <strong>domaines de constantes privés dédiés par organisation</strong> associés à des nonces uniques de 128 bits par fichier — offrant <strong>un domaine privé par entreprise, un flux de clé indépendant par fichier</strong>.</p>
          </div>
          <div class="card">
            <span class="card-num">DIFFÉRENCE 02 | RÉSOUDRE LE GOULOT DES MOTS DE PASSE FAIBLES</span>
            <h3>Saturation complète de l'entropie 2<sup>256</sup> + agilité future 512-bit</h3>
            <p style="margin-bottom: 10px;"><strong>La réalité du maillon faible :</strong> la sécurité réelle est bornée par <code>min(entropie d'entrée totale, espace de clé du noyau)</code>. Les mots de passe mémorisés par un humain ne fournissent généralement que <strong>2<sup>30</sup>–2<sup>50</sup></strong> bits d'entropie, sous-exploitant un noyau 256-bit.</p>
            <p><strong>Saturation complète et crypto-agilité :</strong> les justificatifs numériques basés sur un fichier physique injectent un <strong>condensat 256-bit à pleine entropie</strong> (multiplié par le coût de la KDF bi-phase de 32 MiB), saturant intégralement l'espace de clé classique <strong>2<sup>256</sup></strong> (2<sup>128</sup> face à l'algorithme quantique de Grover). Comme nous maîtrisons 100 % du noyau, les déploiements à exigences extrêmes peuvent aussi s'étendre proprement vers un <strong>état et des sorties de hachage 512-bit</strong>.</p>
          </div>
        </div>

        <h3 style="margin-bottom: 14px;">Comparaison des capacités techniques face à cinq architectures majeures</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Dimension technique</th>
                <th class="center">HSM Entreprise / Cloud KMS</th>
                <th class="center">Standards PQC réseau<br>(ML-KEM / ML-DSA)</th>
                <th class="center">Chiffrement disque OS<br>(BitLocker / FileVault)</th>
                <th class="center">Outils open source<br>(7-Zip / VeraCrypt)</th>
                <th class="center col-highlight">CB Tec / JBA256G3 v1.0</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Fonctionnement hors ligne air-gapped</td>
                <td class="center">&#x274C; Dépend du réseau / baie</td>
                <td class="center">&#x26A0;&#xFE0F; Protocoles de transit / signature</td>
                <td class="center">&#x2705; Local</td>
                <td class="center">&#x2705; Local</td>
                <td class="center col-highlight">&#x2705; 100 % hors ligne, zéro module réseau</td>
              </tr>
              <tr>
                <td>Protège les fichiers session ouverte (anti-infostealer)</td>
                <td class="center">&#x26A0;&#xFE0F; Dépend des ACL du poste</td>
                <td class="center">&#x274C; Ne verrouille pas les fichiers locaux</td>
                <td class="center">&#x274C; En clair une fois l'OS déverrouillé</td>
                <td class="center">&#x26A0;&#xFE0F; Dépend de l'état de montage</td>
                <td class="center col-highlight">&#x2705; Isolation par fichier + justificatif numérique + verrouillage appareil</td>
              </tr>
              <tr>
                <td>Résilience face aux CVE des bibliothèques open source</td>
                <td class="center">&#x26A0;&#xFE0F; Correctifs firmware éditeur</td>
                <td class="center">&#x26A0;&#xFE0F; Repose souvent sur OpenSSL / liboqs</td>
                <td class="center">&#x26A0;&#xFE0F; Implémentation OS unique</td>
                <td class="center">&#x26A0;&#xFE0F; Paquets standards publics</td>
                <td class="center col-highlight">&#x2705; Zéro bibliothèque crypto tierce</td>
              </tr>
              <tr>
                <td>Crypto-diversité (non-réseau euclidien, non-clé publique)</td>
                <td class="center">&#x274C; Standards homogènes</td>
                <td class="center">&#x26A0;&#xFE0F; Évolution sur réseaux structurés</td>
                <td class="center">&#x274C; Standard AES unique</td>
                <td class="center">&#x274C; Standard public unique</td>
                <td class="center col-highlight">&#x2705; Diversité 256-bit purement symétrique hors réseaux euclidiens</td>
              </tr>
              <tr>
                <td>Justificatifs numériques sur fichier physique (zéro indice d'en-tête)</td>
                <td class="center">&#x274C; Aucun</td>
                <td class="center">&#x274C; Aucun</td>
                <td class="center">&#x274C; TPM / PIN uniquement</td>
                <td class="center">&#x26A0;&#xFE0F; Ergonomie complexe</td>
                <td class="center col-highlight">&#x2705; Tout fichier devient un justificatif 256-bit</td>
              </tr>
              <tr>
                <td>Protection anti-altération par vérification préalable (EtM)</td>
                <td class="center">&#x2705; Oui (selon implémentation)</td>
                <td class="center">&#x2705; Oui</td>
                <td class="center">&#x26A0;&#xFE0F; Niveau secteur</td>
                <td class="center">&#x274C; 7-Zip peut produire des fichiers corrompus</td>
                <td class="center col-highlight">&#x2705; Sceau EtM en deux passes ; 0 octet en cas d'altération</td>
              </tr>
              <tr>
                <td>Rôle aux côtés des standards internationaux</td>
                <td class="center">Colonne vertébrale clés &amp; signatures</td>
                <td class="center">Transit réseau &amp; PKI</td>
                <td class="center">Couche disque de base de l'OS</td>
                <td class="center">Utilitaire local basique</td>
                <td class="center col-highlight"><strong>Coffre statique complémentaire double couche</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">Benchmarks mesurés et tests de sécurité internes</h2>
        <p class="section-desc">Mesurés sur des binaires pur natifs de <code>JBA256G3 v1.0</code> et <code>JBA256G3 Trial v1.0</code>. Les équipes d'ingénierie d'entreprise peuvent reproduire chaque indicateur lors de leur évaluation PoC.</p>

        <h3 style="margin-bottom: 14px;">Benchmark 1 | Vitesse, empreinte binaire et profil mémoire (0 o – 1 GiB)</h3>
        <div class="table-wrap" style="margin-bottom: 36px;">
          <table>
            <thead>
              <tr><th>Indicateur testé</th><th class="center">Valeur mesurée</th><th>Portée technique</th></tr>
            </thead>
            <tbody>
              <tr><td>Taille de l'édition complète pur native (Win / Linux .deb / macOS, 7 langues)</td><td class="center mono">339 KB / 116 KB / 919 KB</td><td>Détection automatique intégrée de 7 langues (EN/ZH/JA/ES/FR/DE/RU), lancement instantané &lt; 1 MB, zéro DLL externe (Trial Win : 356.5 KB)</td></tr>
              <tr><td>Débit du noyau de flux pur</td><td class="center mono">~208 MiB/s</td><td>Exécution logicielle pure sur un cœur, sans instructions cryptographiques matérielles dédiées</td></tr>
              <tr><td>Chiffrement d'un conteneur de dossier de 100 MiB (20 fichiers &times; 5 MiB)</td><td class="center mono">1,284 s (77,9 MiB/s)</td><td>Aucun fichier temporaire en clair écrit sur SSD ; flux continu en direct + sceau intégral</td></tr>
              <tr><td>Déchiffrement d'un conteneur de dossier de 100 MiB (vérification en deux passes)</td><td class="center mono">1,982 s (50,5 MiB/s)</td><td>La passe 1 vérifie l'intégralité du sceau avant de créer la moindre arborescence de sortie</td></tr>
              <tr><td>Chiffrement bout-en-bout fichier unique 100 MiB (KDF + sceau + broyage 3 passes)</td><td class="center mono">2,041 s (49,0 MiB/s)</td><td>Inclut le broyage sécurisé par écrasement en 3 passes du fichier original en clair</td></tr>
              <tr><td>Déchiffrement bout-en-bout fichier unique 100 MiB (deux passes anti-TOCTOU)</td><td class="center mono">2,012 s (49,7 MiB/s)</td><td>Inclut une double vérification intégrale bloquant les substitutions par condition de course</td></tr>
              <tr><td>Traitement bout-en-bout d'un gros fichier de 1 GiB</td><td class="center mono">21,79 s (~47 MiB/s)</td><td>Progression par étapes (Analyse &rarr; Chiffrement &rarr; Nettoyage) + reprise pour grandes archives médias/génomiques</td></tr>
              <tr><td>Pic mémoire (RSS) de 1 MiB à 1 GiB</td><td class="center mono">~33,3 MiB (Constant)</td><td>Empreinte mémoire constante (pic KDF) — jamais de saturation RAM sur les fichiers volumineux</td></tr>
              <tr><td>Surcoût d'encapsulation par fichier chiffré</td><td class="center mono">Fixe minimal (&lt; 150 octets)</td><td>En-tête d'authentification et sceau fixes que le fichier pèse 1 KB ou 10 GB</td></tr>
              <tr><td>Latence de la KDF bi-phase anti-TMTO de 32 MiB</td><td class="center mono">~146,3 ms (Apple Silicon)</td><td>Barrière de cassage hors ligne 2,3&times; supérieure aux KDF 16 MiB classiques tout en restant fluide</td></tr>
            </tbody>
          </table>
        </div>

        <h3 style="margin-bottom: 14px;">Benchmark 2 | Aléa statistique, effet avalanche et vérifications de canaux auxiliaires</h3>
        <div class="table-wrap" style="margin-bottom: 36px;">
          <table>
            <thead>
              <tr><th>Test de vérification</th><th>Résultat mesuré</th><th class="center">Verdict</th></tr>
            </thead>
            <tbody>
              <tr><td>Ordonnancement de clé en temps constant (2 000 essais lisses vs semi-premiers)</td><td class="mono">1,000&times; – 1,046&times; (idéal : 1,00&times;)</td><td class="center"><span class="pill-pass">RÉUSSI</span></td></tr>
              <tr><td>Test de charge sur entrées dégénérées extrêmes (tout à 0 / tout à 1)</td><td>Entropie de Shannon <span class="mono">7,9998+ bits/octet</span> (qualité bruit blanc), test du Chi-deux validé, 0 fuite</td><td class="center"><span class="pill-pass">RÉUSSI</span></td></tr>
              <tr><td>Effet avalanche et distance de domaine (inversion d'un seul paramètre)</td><td>Distance de Hamming <span class="mono">126 – 139 / 256 bits</span> (idéal : 128 bits)</td><td class="center"><span class="pill-pass">RÉUSSI</span></td></tr>
              <tr><td>Test de non-chevauchement d'IV liés (<code>iv + delta</code> vs <code>counter = delta</code>)</td><td><span class="mono">100 / 100 paires</span> de flux de clés totalement indépendants</td><td class="center"><span class="pill-pass">RÉUSSI</span></td></tr>
              <tr><td>Activité des bits de sortie du hachage</td><td><span class="mono">256 / 256 bits</span> actifs, zéro bit inactif, effacement immédiat du contexte</td><td class="center"><span class="pill-pass">RÉUSSI</span></td></tr>
            </tbody>
          </table>
        </div>

        <h3 style="margin-bottom: 14px;">Benchmark 3 | Sûreté mémoire, tests de sécurité internes et anti-altération natif</h3>
        <div class="table-wrap" style="margin-bottom: 32px;">
          <table>
            <thead>
              <tr><th>Suite de tests</th><th>Périmètre de vérification</th><th class="center">Résultat</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Régression mathématique et démarrage à froid Clang ASan + UBSan</td>
                <td>Chemins en temps constant, effet avalanche KDF, séparation NULL vs vecteur nul, limite 0 octet, ordre d'initialisation à froid, mise à zéro complète de la mémoire</td>
                <td class="center"><span class="pill-pass">TOUT RÉUSSI (0 erreur)</span></td>
              </tr>
              <tr>
                <td>Tests de sécurité internes et fuzzing</td>
                <td>Vérification de la couche modulaire et des temps d'exécution en temps constant, contrôles de la KDF bi-phase 32 MiB, tests d'inversion de bits sur l'en-tête d'authentification, dizaines de milliers de cas de fuzzing malformés/reprise (rapport complet disponible sous NDA pour les entreprises)</td>
                <td class="center"><span class="pill-pass">NOYAU VALIDÉ</span></td>
              </tr>
              <tr>
                <td>Suite fonctionnelle conteneur de dossier et édition Trial</td>
                <td>Dossiers imbriqués Unicode, filtrage des fichiers cachés/à risque, conservation ou suppression confirmée, anti-écrasement automatique <code>(1)</code> sur doublon, limite de 500 MB, passage en mode déchiffrement seul après 10 exécutions / 30 jours (vérifié en conteneur Linux)</td>
                <td class="center"><span class="pill-pass">RÉUSSI</span></td>
              </tr>
              <tr>
                <td>Test d'altération 1 bit pur natif sur 3 plateformes</td>
                <td>Modification binaire intentionnelle de 1 bit sur les exécutables compilés Windows / macOS / Linux</td>
                <td class="center"><span class="pill-pass">Blocage instantané au démarrage</span></td>
              </tr>
              <tr>
                <td>Audit de pureté binaire multiplateforme</td>
                <td>Zéro avertissement de compilation ; zéro Electron / Chromium / BoringSSL / OpenSSL / AES / SHA / Argon2 ; macOS Universal, Windows x64 (zéro DLL externe), Linux x64 (GTK3 + TUI), Android (SAF pur, zéro permission dangereuse)</td>
                <td class="center"><span class="pill-pass">TOUT RÉUSSI</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <h3>Besoin de la documentation technique complète ?</h3>
          <p>Les trois premiers résumés publics et guides utilisateur seront publiés avec les téléchargements officiels ; le rapport complet de tests de sécurité internes est mis à disposition des équipes d'entreprise sous accord de confidentialité (NDA) :</p>
          <div class="grid-2" style="margin-top: 14px;">
            <button class="btn btn-outline" onclick="showToast('Le résumé public est en cours de finalisation — contactez-nous via la page Contact pour un accès anticipé')">Comparaison architecturale : CB Tec vs chiffrements symétriques classiques (Résumé)</button>
            <button class="btn btn-outline" onclick="showToast('Le résumé public est en cours de finalisation — contactez-nous via la page Contact pour un accès anticipé')">Positionnement complémentaire : CB Tec et réseaux euclidiens post-quantiques (Résumé)</button>
            <a href="guide.html" class="btn btn-outline">Guide utilisateur illustré JBA256G3 v1.0 / Trial v1.0 &rarr;</a>
            <a href="contact.html?topic=enterprise" class="btn btn-primary">Demander le rapport complet de tests de sécurité internes (NDA Entreprise) &rarr;</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.demo = {
  title: "Démo interactive | CB Tec & JBA256G3",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">AUCUN TÉLÉCHARGEMENT REQUIS &middot; 100 % EXÉCUTÉ DANS VOTRE NAVIGATEUR</span>
        <h1>Prenez 30 secondes pour <span>l'essayer en direct</span></h1>
        <p class="lead">Tout sur cette page est simulé localement dans votre navigateur (rien n'est envoyé en ligne). Découvrez le scellement par justificatif numérique, le blocage sur altération de 1 bit, la restauration sans écrasement et l'empreinte mémoire constante.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container" style="display: flex; flex-direction: column; gap: 36px;">
        <div class="card card-accent demo-box">
          <span class="card-num">DÉMO 01 | SCELLEMENT, DÉTECTION D'ALTÉRATION &amp; RESTAURATION SÛRE</span>
          <h3>Cliquez pour voir comment les fichiers se verrouillent, détectent toute altération et évitent l'écrasement</h3>
          <div class="grid-2">
            <div style="display:flex; flex-direction:column; gap:14px;">
              <div>
                <strong style="font-size:13px;">1. Choisissez une cible d'exemple :</strong>
                <div class="pill-group" id="target-group" style="margin-top:6px;">
                  <button class="pill-opt active" onclick="setTarget(this, 'Contrat_Confidentiel.pdf')">Contrat_Confidentiel.pdf</button>
                  <button class="pill-opt" onclick="setTarget(this, 'Dossier_Projet/')">Dossier_Projet/</button>
                </div>
              </div>
              <div>
                <strong style="font-size:13px;">2. Choisissez votre mode de protection :</strong>
                <div class="pill-group" id="mode-group" style="margin-top:6px;">
                  <button class="pill-opt active" onclick="setMode(this, 'Justificatif numérique personnalisé (Photo / Vidéo / Fichier)')">Utiliser une photo / un fichier comme justificatif</button>
                  <button class="pill-opt" onclick="setMode(this, 'Verrouillage local sur cet appareil en un clic')">Verrouiller sur cet ordinateur</button>
                  <button class="pill-opt" onclick="setMode(this, 'Clé dédiée par fichier')">Définir une clé dédiée au fichier</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:4px;">
                <button class="btn btn-primary btn-sm" onclick="runEncryptSim()">&#9654; Simuler le chiffrement</button>
                <button class="btn btn-outline btn-sm" onclick="runTamperSim()">&#9888;&#xFE0F; Altérer 1 bit</button>
                <button class="btn btn-outline btn-sm" onclick="runDecryptSim()">Simuler une restauration sur doublon</button>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div id="sim-status" class="sim-alert">Prêt — cliquez sur « Simuler le chiffrement » à gauche pour commencer</div>
              <div id="sim-log" class="sim-output">En attente d'action...<br>Profil du conteneur : surcoût fixe minimal (&lt; 150 octets) + encapsulation uniforme sans indice + sceau intégral 256-bit</div>
            </div>
          </div>
        </div>

        <div class="card demo-box">
          <span class="card-num">DÉMO 02 | LA RAM EXPLOSE-T-ELLE SUR LES GROS FICHIERS ?</span>
          <h3>Déplacez le curseur pour comparer l'usage mémoire à grande échelle</h3>
          <p>Taille simulée du fichier : <strong id="size-label" style="color:var(--accent);">100 MB</strong></p>
          <input type="range" id="size-slider" min="10" max="20480" value="100" step="10" oninput="updateScaleSim(this.value)">
          <div class="grid-2" style="margin-top:8px;">
            <div>
              <div style="display:flex; justify-content:space-between; font-size:13px;">
                <span><strong>RAM max. CB Tec / JBA256G3</strong> (KDF 32 MiB, flux constant)</span>
                <span class="mono" id="cb-mem">~33,3 Mio</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:10%; background:var(--accent);"></div></div>
              <p style="margin-top:6px; font-size:12px;">Durée estimée : <strong id="cb-time">~2.0 s</strong> (reprenable)</p>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:13px;">
                <span><strong>Outil classique sans flux continu</strong> (croît avec la taille)</span>
                <span class="mono" id="trad-mem" style="color:var(--warn);">~140 Mio</span>
              </div>
              <div class="bar-track"><div class="bar-fill" id="trad-bar" style="width:20%; background:var(--warn);"></div></div>
              <p style="margin-top:6px; font-size:12px;">Risque de plantage par manque de mémoire : <strong id="trad-risk">Faible</strong></p>
            </div>
          </div>
        </div>

        <div class="card demo-box">
          <span class="card-num">DÉMO 03 | QUELLE CONFIGURATION VOUS CONVIENT LE MIEUX ?</span>
          <h3>Choisissez le scénario le plus proche du vôtre</h3>
          <p>Cliquez sur l'une des options ci-dessous :</p>
          <div class="pill-group">
            <button class="pill-opt" onclick="showRec('personal')">Protéger mes photos, contrats ou dossiers personnels entièrement hors ligne</button>
            <button class="pill-opt" onclick="showRec('laptop')">Voyager souvent avec un ordinateur portable et craindre le vol du disque</button>
            <button class="pill-opt" onclick="showRec('web3')">Créer une sauvegarde à froid hors ligne pour mes phrases de récupération ou clés privées Web3</button>
            <button class="pill-opt" onclick="showRec('b2b')">Intégrer dans un logiciel d'entreprise, protéger des modèles IA ou déployer des justificatifs privés</button>
          </div>
          <div id="rec-box" class="sim-alert" style="display:none;"></div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.download = {
  title: "Télécharger & Vérifier | JBA256G3 Trial v1.0 & JBA256G3-Verify",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">PUR NATIF SOUS 1 MB &amp; VÉRIFICATION D'AUTHENTICITÉ INDÉPENDANTE</span>
        <h1>Téléchargez <span>JBA256G3 Trial v1.0</span> et vérifiez son authenticité vous-même</h1>
        <p class="lead">Téléchargez la version d'essai 100 % pure native à gauche pour tester immédiatement chaque mode de protection ; utilisez l'outil autonome <code>JBA256G3-Verify</code> et les empreintes officielles SHA-256 à droite pour confirmer une authenticité à 100 % — même sur un ordinateur isolé sans accès réseau.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-2">
          <div class="card card-accent">
            <span class="card-num">GAUCHE | APPLICATION D'ESSAI GRATUITE (100 % PURE NATIVE)</span>
            <h3>JBA256G3 Trial v1.0 (Win / macOS / Linux)</h3>
            <p>Tous les modes de protection (clé dédiée au fichier / justificatif numérique / verrouillage local sur l'appareil) et le chiffrement complet de conteneurs de dossiers sont débloqués. Conserve les dossiers d'origine par défaut avec suppression confirmée en option, prend en charge la restauration par double-clic sur <code>.JBS</code> et enregistre automatiquement les doublons sous <code>(1)</code>. Règles d'essai transparentes :</p>
            <ul class="clean-list">
              <li>Nombre total de chiffrements : <strong>10 exécutions</strong></li>
              <li>Limite par fichier / dossier : <strong>500 MB</strong></li>
              <li>Durée d'évaluation : <strong>30 jours</strong></li>
              <li><strong>Le déchiffrement est gratuit et illimité à vie</strong> — nous ne prenons jamais vos données en otage</li>
            </ul>
            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 22px;">
              <button class="btn btn-primary" onclick="showToast('Version d’essai portable Windows bientôt en ligne : JBA256G3_Trial_v1.0.exe')">
                &darr; JBA256G3_Trial_v1.0.exe (Windows 10/11 — fichier unique portable)
              </button>
              <button class="btn btn-outline" onclick="showToast('Version d’essai macOS Universal bientôt en ligne : JBA256G3_Trial_v1.0.dmg')">
                &darr; JBA256G3_Trial_v1.0.dmg (macOS Intel / Apple Silicon)
              </button>
              <button class="btn btn-outline" onclick="showToast('Version d’essai Linux bientôt en ligne : JBA256G3_Trial_v1.0_amd64.deb / x86_64')">
                &darr; JBA256G3_Trial_v1.0_amd64.deb / Binaire Linux x86_64
              </button>
              <a href="guide.html" class="btn btn-outline">Lire le guide utilisateur illustré étape par étape &rarr;</a>
            </div>
          </div>

          <div class="card">
            <span class="card-num">DROITE | VÉRIFICATEUR OFFICIEL D'AUTHENTICITÉ (SHA-256 STANDARD)</span>
            <h3>Vérificateur autonome : JBA256G3-Verify</h3>
            <p><code>JBA256G3</code> exécute un auto-contrôle pur JBA-256 à chaque lancement ; l'outil autonome <strong>JBA256G3-Verify</strong> s'appuie sur le <strong>SHA-256</strong> standard natif de votre système d'exploitation (sans aucun code propriétaire JBA) afin que vous puissiez vérifier indépendamment tout binaire téléchargé en un clic.</p>
            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 22px;">
              <button class="btn btn-outline" onclick="showToast('Vérificateur Windows bientôt en ligne : JBA256G3-Verify.exe')">
                JBA256G3-Verify.exe (Windows x64 — fichier unique portable)
              </button>
              <button class="btn btn-outline" onclick="showToast('Vérificateur macOS bientôt en ligne : JBA256G3-Verify_macOS.dmg')">
                JBA256G3-Verify_macOS.dmg (macOS Universal)
              </button>
              <button class="btn btn-outline" onclick="showToast('Vérificateur Linux bientôt en ligne : JBA256G3-Verify_linux_x86_64')">
                JBA256G3-Verify_linux_x86_64 (Binaire Linux x64)
              </button>
              <button class="btn btn-outline" onclick="showToast('Le manifeste officiel SHA-256 sera publié simultanément avec les versions officielles')">
                SHA256SUMS_JBA256G3_Trial_v1.0.txt / JBA256G3_v1.0.txt
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="verify-vt" style="padding-top: 0;">
      <div class="container">
        <div class="card card-accent">
          <span class="card-num">VÉRIFICATION INDÉPENDANTE | VIRUSTOTAL &amp; SHA-256 OFFICIEL</span>
          <h3>Vérifiez l'empreinte et l'analyse indépendante du code avant exécution (Essai Windows)</h3>
          <p style="margin-bottom: 14px;">Ne nous croyez pas sur parole — voici l'empreinte officielle SHA-256 et le rapport public VirusTotal de notre exécutable empaqueté <code>JBA256G3_Trial_v1.0.exe</code> (les empreintes et rapports pour <code>JBA256G3-Verify</code>, macOS et Linux seront ajoutés au fur et à mesure de la publication de chaque version) :</p>
          <div class="vt-meta-pills">
            <span class="vt-pill">JBA256G3_Trial_v1.0.exe</span>
            <span class="vt-pill">Windows x64 pur natif — fichier unique</span>
            <span class="vt-pill">356.50 KB</span>
            <span class="vt-pill ok">&#x2713; VirusTotal Code Insights : zéro réseau &middot; non malveillant</span>
          </div>
          <div class="vt-hash-box">
            <div>
              <span class="vt-hash-label">Empreinte officielle SHA-256</span>
              <span class="vt-hash-code">99ec1972de2af79215e4768cbe7a882b678d577a4a301051689674b3c1a836c5</span>
            </div>
            <button class="btn btn-outline btn-sm" onclick="copyText('99ec1972de2af79215e4768cbe7a882b678d577a4a301051689674b3c1a836c5', 'Empreinte officielle SHA-256 copiée pour JBA256G3_Trial_v1.0.exe')">Copier le SHA-256</button>
          </div>
          <div class="vt-insights-box">
            <strong style="font-size: 13.5px; color: var(--accent);">VirusTotal Code Insights — Verdict de l'analyse binaire indépendante :</strong>
            <p class="vt-insights-quote">&ldquo;The analyzed executable is a legitimate offline desktop file and folder encryption utility ('JBA256G3 Pure Native Storage Shield' by CBTec)... without exhibiting malicious behavior, network communication, or unauthorized background encryption.&rdquo;</p>
            <p style="font-size: 13px; margin: 0;">L'analyse binaire statique tierce confirme indépendamment un <strong>utilitaire légitime de chiffrement hors ligne de fichiers et de dossiers</strong>, présentant <strong>zéro comportement malveillant, zéro communication réseau et zéro chiffrement non autorisé en arrière-plan</strong>.</p>
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:12px;">
            <a href="https://www.virustotal.com/gui/file/99ec1972de2af79215e4768cbe7a882b678d577a4a301051689674b3c1a836c5" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Voir le rapport VirusTotal en direct &#8599;</a>
            <span style="font-size: 12.5px; color: var(--text-muted);">Remarque : les binaires pur natifs non signés combinant chiffrement et broyage sécurisé peuvent occasionnellement déclencher des faux positifs heuristiques isolés ; vérifiez le SHA-256 ci-dessus et consultez Code Insights tandis que nous poursuivons les soumissions de mise en liste blanche auprès des éditeurs.</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="smartscreen-guide" style="padding-top: 0;">
      <div class="container">
        <div class="card">
          <span class="card-num">GUIDE DE PREMIER LANCEMENT | AVIS SYSTÈME BINAIRE NON SIGNÉ</span>
          <h3>Pourquoi Windows affiche-t-il un écran bleu au premier lancement — et comment continuer en toute sécurité ?</h3>
          <p style="margin-bottom: 18px;">En tant qu'équipe de R&amp;D indépendante, nous n'avons pas encore acquis de certificat commercial coûteux de signature de code (objectif en cours sur notre page <a href="donate.html" style="color:var(--accent); font-weight:700;">Soutenir la R&amp;D</a>). Windows SmartScreen affiche par défaut un écran bleu pour tout nouvel exécutable non signé — <strong>cela signale une version indépendante non signée, et non une alerte virale</strong>.</p>
          <div class="ss-grid">
            <div class="ss-window" aria-label="Schéma des étapes de l'écran bleu Windows SmartScreen">
              <div class="ss-title">Windows a protégé votre ordinateur</div>
              <div class="ss-body">Microsoft Defender SmartScreen a empêché le démarrage d'une application non reconnue. L'exécution de cette application peut mettre votre ordinateur en danger.</div>
              <div class="ss-step-wrap">
                <span class="ss-badge">1</span>
                <span class="ss-more-link">Informations complémentaires</span>
              </div>
              <div class="ss-meta">
                <div><strong>Application :</strong> JBA256G3_Trial_v1.0.exe</div>
                <div><strong>Éditeur :</strong> Éditeur inconnu (compilation indépendante non signée)</div>
              </div>
              <div class="ss-actions">
                <span class="ss-step-wrap">
                  <span class="ss-badge">2</span>
                  <span class="ss-btn-run">Exécuter quand même</span>
                </span>
                <span class="ss-btn-cancel">Ne pas exécuter</span>
              </div>
            </div>
            <div>
              <ul class="guide-legend" style="margin-bottom: 14px;">
                <li><span class="guide-num">0</span><div><strong>Vérifiez d'abord, ne faites jamais confiance aveuglément :</strong> Comparez l'empreinte <code>SHA-256</code> officielle ci-dessus et consultez le rapport VirusTotal <code>Code Insights</code> pour confirmer l'intégrité du binaire.</div></li>
                <li><span class="guide-num">1</span><div><strong>Cliquez sur « Informations complémentaires » à gauche :</strong> Affiche le nom du fichier, la ligne de l'éditeur et le bouton de lancement ci-dessous.</div></li>
                <li><span class="guide-num">2</span><div><strong>Cliquez sur « Exécuter quand même » pour lancer :</strong> Requis une seule fois — les lancements suivants s'ouvrent immédiatement sans réafficher cet écran.</div></li>
              </ul>
              <div class="guide-callout tip"><strong>Remarque macOS (pour les prochaines versions <code>.dmg</code>) :</strong> Si macOS indique un « développeur non identifié », faites un clic droit sur l'application et choisissez <strong>Ouvrir</strong>, ou autorisez-la dans <strong>Réglages Système &rarr; Confidentialité et sécurité &rarr; Ouvrir quand même</strong>.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.api = {
  title: "SDK natif & Intégration API | CB Tec & JBA256G3 v1.0",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">SDK NATIF ENTREPRISE &amp; INTÉGRATION BIBLIOTHÈQUE STATIQUE / DYNAMIQUE</span>
        <h1>Intégrez <span>JBA256G3 v1.0</span> directement dans vos propres produits</h1>
        <p class="lead">L'ensemble de notre noyau natif de chiffrement tient dans moins de <code>135 KB</code>, sans Electron, sans OpenSSL et sans aucune dépendance cryptographique tierce — livré sous forme de bibliothèques natives multiplateformes propres et d'outils CLI pour livrer rapidement sans subir des cycles interminables de correctifs CVE.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-3" style="margin-bottom: 36px;">
          <div class="card">
            <span class="card-num">NOYAU MINIMAL MULTIPLATEFORME</span>
            <h3>Intégration statique et dynamique simplifiée</h3>
            <p>Compatible macOS, Windows x64 (zéro DLL externe), Linux x64, Android NDK et iOS. Empreinte du noyau inférieure à <span class="mono">135 KB</span>, avec un pic mémoire constant de <span class="mono">~33,3 MiB</span> (pic KDF de 32 MiB, traitement continu constant).</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">GROS FICHIERS &middot; VÉRIFICATION AVANT ÉCRITURE</span>
            <h3>Conteneurs en flux continu et tâches reprenables</h3>
            <p>Prend en charge aussi bien des fichiers de configuration minuscules que des modèles IA et sauvegardes de plusieurs gigaoctets avec un surcoût fixe <span class="mono">&lt; 150 octets</span>. La vérification intégrale du sceau en deux passes n'écrit 0 octet si un seul bit est altéré.</p>
          </div>
          <div class="card">
            <span class="card-num">DOMAINES PRIVÉS &amp; JUSTIFICATIFS ANTI-CONTREFAÇON</span>
            <h3>Compilations dédiées et vérification d'origine</h3>
            <p>Compilez des domaines de chiffrement privés dédiés par entreprise ainsi que des justificatifs infalsifiables de vérification d'origine — garantissant une isolation stricte des textes chiffrés entre organisations sans exposer le code source.</p>
          </div>
        </div>

        <div class="card" style="margin-bottom: 24px;">
          <span class="card-num">PROTECTION DE LA PI &middot; AUCUN CODE SOURCE NI SIGNATURE DE FONCTION PUBLICS</span>
          <h3>Comment se déroule l'intégration entreprise en 3 étapes simples</h3>
          <p style="margin-bottom: 18px;">Pour protéger notre propriété intellectuelle, les en-têtes SDK et extraits de code source ne sont pas publiés en ligne. Voici le parcours le plus rapide pour vos équipes d'ingénierie :</p>
          <div class="grid-3">
            <div class="card" style="box-shadow:none; background:#f8fafc;">
              <span class="card-num">ÉTAPE 01</span>
              <h3>Cadrage du périmètre et des plateformes</h3>
              <p>Indiquez-nous vos plateformes cibles (Windows / macOS / Linux / Android / iOS), vos besoins en flux fichier unique ou dossier, et si vous souhaitez des justificatifs privés de vérification d'origine.</p>
            </div>
            <div class="card" style="box-shadow:none; background:#f8fafc;">
              <span class="card-num">ÉTAPE 02</span>
              <h3>NDA et kit d'évaluation PoC concret</h3>
              <p>Sous accord de confidentialité (NDA) mutuel, recevez les spécifications d'interface complètes, notre rapport intégral de tests de sécurité internes et un kit d'évaluation du SDK natif pour vos benchmarks internes.</p>
            </div>
            <div class="card" style="box-shadow:none; background:#f8fafc;">
              <span class="card-num">ÉTAPE 03</span>
              <h3>Livraison dédiée en domaine privé</h3>
              <p>Une fois vos benchmarks et tests de recette validés, nous compilons une version à domaine privé exclusivement dédiée à votre entreprise, prête pour une mise en production immédiate.</p>
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:22px;">
            <a href="contact.html?topic=enterprise" class="btn btn-primary">Demander les spécifications NDA et le PoC SDK &rarr;</a>
            <a href="technology.html" class="btn btn-outline">Consulter les benchmarks publics et les six piliers</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.advisories = {
  title: "Avis de sécurité | CB Tec",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">AVIS DE SÉCURITÉ</span>
        <h1><span>Avis de sécurité</span> : que se passe-t-il réellement sur le terrain ?</h1>
        <p class="lead">Nous suivons régulièrement les bulletins publics de la CISA et du NIST ainsi que les incidents réels liés à la force brute et aux failles de bibliothèques — pour les traduire en français clair et vous aider à protéger vos fichiers locaux.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-2">
          <div class="card card-accent">
            <span class="card-num">ALERTE CISA | COLLECTER AUJOURD'HUI, DÉCHIFFRER DEMAIN</span>
            <h3>Les attaquants ne font pas que rançonner — ils exfiltrent vos sauvegardes</h3>
            <p>La CISA avertit régulièrement que les acteurs malveillants dérobent dès aujourd'hui des sauvegardes non chiffrées ou faiblement verrouillées afin de les casser ultérieurement à mesure que la puissance de calcul progresse.</p>
            <ul class="clean-list">
              <li><strong>La réponse de CB Tec</strong> : scellez hors ligne des dossiers entiers avec le chiffrement 256-bit <code>JBA256G3</code> — masquant chaque nom de fichier et sous-dossier sans aucune exposition au cloud.</li>
            </ul>
          </div>

          <div class="card">
            <span class="card-num">RECOMMANDATION NIST | MODERNISER DÈS MAINTENANT LES DONNÉES LONGUE DURÉE</span>
            <h3>Les données sensibles conservées des années ne peuvent pas attendre demain</h3>
            <p>Le NIST continue d'exhorter les secteurs public et privé à accélérer la sortie de la cryptographie héritée, en particulier pour les archives R&amp;D, juridiques, médicales et financières à longue durée de conservation.</p>
            <ul class="clean-list">
              <li><strong>La réponse de CB Tec</strong> : laissez les standards NIST sur réseaux euclidiens (FIPS 203/204/205) protéger le transit réseau pendant que CB Tec protège vos disques locaux et sauvegardes à froid avec des clés 256-bit et des justificatifs numériques à pleine entropie.</li>
            </ul>
          </div>

          <div class="card">
            <span class="card-num">ÉVOLUTION DU CALCUL | LE CASSAGE GPU ACCÉLÈRE SANS CESSE</span>
            <h3>Un simple mot de passe mémorisé ne suffit plus</h3>
            <p>Les fermes multi-GPU de cassage hors ligne testent les mots de passe faibles à des vitesses vertigineuses : les archives ZIP classiques et les outils à hachage léger peuvent céder en quelques minutes.</p>
            <ul class="clean-list">
              <li><strong>La réponse de CB Tec</strong> : un <strong>mur mémoire KDF bi-phase de 32 MiB</strong> (2,3&times; plus exigeant que les conceptions classiques de 16 MiB) combinable avec des justificatifs numériques personnalisés, des clés dédiées ou le verrouillage sur l'appareil.</li>
            </ul>
          </div>

          <div class="card">
            <span class="card-num">CHAÎNE LOGICIELLE | LE RISQUE DE MONOCULTURE D'UNE SEULE BIBLIOTHÈQUE</span>
            <h3>Une seule CVE cryptographique open source touche des millions d'applications</h3>
            <p>Les paquets cryptographiques open source largement partagés et les enveloppes lourdes basées sur navigateur subissent des CVE critiques récurrentes, enfermant les équipes IT dans des cycles incessants de correctifs d'urgence.</p>
            <ul class="clean-list">
              <li><strong>La réponse de CB Tec</strong> : un noyau 100 % pur natif conçu de zéro de moins de 1 MB — zéro Electron, zéro Chromium et zéro dépendance OpenSSL/BoringSSL.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">Derniers avis officiels du gouvernement américain (NIST / NSA / CISA)</h2>
        <p class="section-desc">Ne nous croyez pas sur parole — vérifiez directement les bulletins publics originaux ci-dessous, classés du plus récent au plus ancien.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Agence / ID</th>
                <th>Date</th>
                <th>Titre et résumé de l'avis</th>
                <th class="center">Source officielle</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>NIST</strong><br><span class="mono">Transition Update</span></td>
                <td>2026-12-30</td>
                <td><strong>Accelerated Cryptographic Algorithm Transition Timeline</strong><br>Le NIST a nettement avancé les échéances d'abandon des algorithmes à clé publique hérités : les courbes elliptiques inférieures à 384 bits (dont les très répandues P-256 et Ed25519) sont dépréciées immédiatement et interdites pour toute nouvelle protection après le 31 décembre 2027, tandis que RSA et P-384/P-521 voient leur dépréciation avancée après le 31 décembre 2028.</td>
                <td class="center"><a href="https://www.nist.gov/pqc" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Voir NIST &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>ODNI / ONCD / NSA / CISA / NIST</strong><br><span class="mono">USG Joint Statement</span></td>
                <td>2026-12-30</td>
                <td><strong>USG Follow-Up Joint Statement on Post-Quantum Cryptography</strong><br>Cinq agences américaines de renseignement et de cybersécurité ont publié un suivi coordonné appelant à une remédiation immédiate pour DSA, les groupes Diffie-Hellman obsolètes et la cryptographie à couplages, tout en donnant la priorité à la migration P-256/Ed25519 et à la crypto-agilité.</td>
                <td class="center"><a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Voir NSA &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>CISA</strong><br><span class="mono">CISA Alert</span></td>
                <td>2026-12-15<br><span class="mono" style="font-size:11px; color:var(--text-muted);">Initial : 11/30</span></td>
                <td><strong>Defending Against Malicious Use of Agentic Offensive Frameworks</strong><br>La CISA alerte sur l'usage par des attaquants de cadres offensifs agentiques pilotés par l'IA (AOF), réduisant à quelques minutes le délai entre la divulgation d'une faille, l'intrusion automatisée et le vol de données — rendant le chiffrement préalable des fichiers locaux indispensable en ultime ligne de défense.</td>
                <td class="center"><a href="https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Voir CISA &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>ONCD / NSA / CISA</strong><br><span class="mono">Joint Statement</span></td>
                <td>2026-12-02</td>
                <td><strong>Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities</strong><br>À la suite des avancées rapides de l'IA de pointe en cryptanalyse et en sécurité, l'ONCD, la NSA et la CISA ont exhorté les organisations à traiter la modernisation cryptographique comme une priorité immédiate plutôt qu'un chantier pluriannuel lointain.</td>
                <td class="center"><a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Voir NSA &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>CISA KEV</strong><br><span class="mono">CVE-2026-123158</span></td>
                <td>2026-11-09<br><span class="mono" style="font-size:11px; color:var(--text-muted);">Pic KEV déc.</span></td>
                <td><strong>OpenSSH Authentication Bypass ("SSHole") &amp; Late-2026 KEV Surge</strong><br>La CISA a inscrit au catalogue KEV un contournement d'authentification OpenSSH activement exploité, suivi en décembre d'une forte vague de failles exploitées visant des composants Cisco, F5, VMware et Microsoft — illustrant l'exposition liée aux chaînes logicielles homogènes.</td>
                <td class="center"><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Voir KEV &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>CISA</strong><br><span class="mono">AA26-293A</span></td>
                <td>2026-10-20</td>
                <td><strong>#StopRansomware: SafePay Ransomware</strong><br>Avis international conjoint signalant que SafePay a touché plus de 600 organisations dans le monde — exploitant des identifiants VPN exposés, désactivant les clichés instantanés, réinitialisant les sauvegardes NAS et pratiquant la double extorsion.</td>
                <td class="center"><a href="https://www.cisa.gov/stopransomware" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Voir CISA &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>NIST</strong><br><span class="mono">NISTIR 8547</span></td>
                <td>2026-10</td>
                <td><strong>Transition to Post-Quantum Cryptography Standards</strong><br>Feuille de route fondatrice du NIST détaillant l'abandon progressif de RSA, ECDSA et des algorithmes à clé publique associés (encore accéléré par la suite le 30 décembre 2026).</td>
                <td class="center"><a href="https://www.nist.gov/pqc" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Voir NIST &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>CISA</strong><br><span class="mono">AA26-222A</span></td>
                <td>2026-08-10</td>
                <td><strong>#StopRansomware: Gunra Ransomware</strong><br>Avis sur un rançongiciel à double extorsion ciblant les infrastructures critiques ; la CISA y souligne explicitement la nécessité de conserver des sauvegardes indépendantes, immuables et hors ligne.</td>
                <td class="center"><a href="https://www.cisa.gov/stopransomware" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Voir CISA &#8599;</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.roadmap = {
  title: "Feuille de route & Produits à venir | CB Tec",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">CE QUE NOUS CONSTRUISONS ENSUITE</span>
        <h1><span>Feuille de route</span> et aperçu des produits à venir</h1>
        <p class="lead">Notre moteur de chiffrement natif étant désormais finalisé, notre équipe étend son offre vers des usages hors ligne dédiés. Voici les produits et capacités d'entreprise actuellement en développement actif — publiés progressivement après validation complète par nos tests de sécurité internes.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-2">
          <div class="card card-accent">
            <span class="card-num">ÉVOLUTION PHARE | MULTILINGUE &amp; MOBILE</span>
            <h3>JBA256G3 (Extensions multilingues et mobiles)</h3>
            <p>Déploiement de notre moteur phare de chiffrement de fichiers et dossiers en 7 langues auto-détectées et sur applications mobiles natives (Android SAF pur sans aucune permission dangereuse et iOS natif) pour une portabilité <code>.JBS</code> hors ligne fluide. <a href="g3.html" style="color:var(--accent); font-weight:700;">Découvrir JBA256G3 &rarr;</a></p>
          </div>
          <div class="card card-accent">
            <span class="card-num">PRODUIT AUTONOME | SAUVEGARDE À FROID WEB3</span>
            <h3>Avalon ColdKey (Sauvegarde hors ligne de phrases de récupération et clés privées)</h3>
            <p>Coffre air-gapped spécialement conçu pour les phrases de récupération Web3 et les clés privées critiques, combinant justificatifs numériques et verrouillage matériel pour la conservation longue durée comme la transmission sécurisée. <a href="avalon.html" style="color:var(--accent); font-weight:700;">Découvrir Avalon ColdKey &rarr;</a></p>
          </div>
          <div class="card">
            <span class="card-num">EN PLANIFICATION | ARCHIVE HORS LIGNE CENTRALISÉE</span>
            <h3>CB Tec Vault (Coffre-fort hors ligne longue durée)</h3>
            <p>Un coffre d'archivage hors ligne dédié aux particuliers et aux équipes qui gèrent durablement pièces d'identité, archives comptables et actifs hautement sensibles au sein d'un espace organisé.</p>
          </div>
          <div class="card">
            <span class="card-num">FEUILLE DE ROUTE ENTREPRISE | AUTHENTIFICATION ANTI-CONTREFAÇON</span>
            <h3>Justificatifs anti-contrefaçon d'entreprise et vérification d'origine</h3>
            <p>Au-delà des empreintes publiques qui vérifient seulement si un fichier a changé : des justificatifs privés d'entreprise prouvant à 100 % qu'un fichier provient du serveur dédié de votre organisation et ne peut être falsifié de l'extérieur. <a href="enterprise.html" style="color:var(--accent); font-weight:700;">Voir les solutions Entreprise &rarr;</a></p>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.enterprise = {
  title: "Solutions Entreprise & Évaluation commerciale | CB Tec",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">ADOPTION ENTREPRISE, SDK NATIF B2B &amp; JUSTIFICATIFS ANTI-CONTREFAÇON</span>
        <h1><span>Évaluation Entreprise</span> pour la direction, l'IT et les achats</h1>
        <p class="lead">Au cœur de la vague mondiale de modernisation cryptographique 2026–2027 (<strong>NIST FIPS 203/204/205</strong>, <strong>échéance NSA CNSA 2.0 de janvier 2027</strong>, <strong>UE DORA / NIS2</strong> et <strong>recommandations CIRG sur la crypto-diversité</strong>), CB Tec complète — sans jamais imposer de remplacer — vos pare-feux, votre chiffrement de disque ou votre infrastructure cloud, en comblant le dernier kilomètre des gros fichiers hors ligne, de l'isolation post-connexion et de la vérification d'origine anti-contrefaçon en moins de 1 MB.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <h2 class="section-title">Quatre problèmes opérationnels résolus immédiatement par CB Tec</h2>
        <p class="section-desc">De nombreuses organisations estiment que BitLocker ou FileVault suffit — pourtant le chiffrement complet du disque ne protège que lorsque le portable est éteint. <strong>Une fois la session ouverte, les logiciels voleurs d'informations (infostealers), envois accidentels ou copies USB accèdent aux fichiers entièrement en clair.</strong></p>
        <div class="grid-4" style="margin-bottom: 36px;">
          <div class="card">
            <span class="card-num">VALEUR 01 | COMBLE L'ANGLE MORT DU DISQUE CHIFFRÉ</span>
            <h3>Isolation fichier par fichier même session ouverte</h3>
            <p>Gardez schémas techniques, grilles tarifaires et poids IA individuellement scellés même sur des postes actifs. Avec les justificatifs numériques et le verrouillage local, les fichiers copiés hors site sont indéchiffrables.</p>
          </div>
          <div class="card">
            <span class="card-num">VALEUR 02 | ZÉRO CORRECTIF D'URGENCE CVE</span>
            <h3>Supprimez la maintenance des bibliothèques crypto open source</h3>
            <p>Aucune dépendance OpenSSL, BoringSSL, liboqs ou Electron — préservant votre feuille de route technique des alertes d'urgence récurrentes liées aux bibliothèques tierces.</p>
          </div>
          <div class="card">
            <span class="card-num">VALEUR 03 | ZÉRO FRAIS CLOUD &middot; AIR-GAPPED</span>
            <h3>Pensé pour les sites hors ligne et livraisons internationales</h3>
            <p>Aucun abonnement cloud VDR par siège et zéro risque lié à l'entiercement de clés. Détecte automatiquement 7 langues (EN/ZH/JA/ES/FR/DE/RU) et fonctionne à l'identique câble réseau débranché.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">VALEUR 04 | DOMAINES PRIVÉS &amp; AUTHENTICITÉ</span>
            <h3>Un domaine privé par entreprise + preuve d'origine</h3>
            <p>Noyau SDK natif inférieur à 135 KB — offrant une isolation cryptographique privée dédiée à chaque entreprise et des <strong>justificatifs infalsifiables de vérification d'origine</strong> prouvant que les fichiers proviennent strictement de votre hôte autorisé.</p>
          </div>
        </div>

        <h2 class="section-title">Six scénarios sectoriels : comment les équipes déploient CB Tec</h2>
        <p class="section-desc">De la propriété intellectuelle R&amp;D, des transferts M&amp;A et des jeux de données génomiques de plusieurs gigaoctets jusqu'à l'archivage financier double couche, aux sites air-gapped et à la conservation à froid Web3.</p>
        <div class="grid-2" style="margin-bottom: 36px;">
          <div class="card">
            <span class="card-num">SCÉNARIO 01 | HIGH-TECH, SEMI-CONDUCTEURS, IA &amp; JEU VIDÉO</span>
            <h3>Protégez poids de modèles, plans industriels et ressources de jeu</h3>
            <p>Défendez les poids de modèles IA (<code>.safetensors</code> / <code>.gguf</code>), conceptions de puces et actifs de jeu non publiés contre les infostealers post-connexion et l'exposition des noms d'archives. Masquez des arborescences entières ou intégrez notre SDK natif à domaine privé de <code>&lt; 135 KB</code> directement dans vos outils internes.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">SCÉNARIO 02 | JURIDIQUE, AUDIT, M&amp;A &amp; CONSEIL</span>
            <h3>Remplacez les VDR cloud par un déchiffrement gratuit côté destinataire</h3>
            <p>Les opérations M&amp;A sensibles et dossiers contentieux interdisent souvent l'hébergement sur des data rooms cloud tierces. Les cabinets scellent des dossiers complets avec <code>JBA256G3 v1.0</code>, tandis que <strong>les clients externes ne paient rien et n'installent rien</strong> : ils téléchargent simplement <code>JBA256G3 Trial v1.0</code> (<span class="mono">356.5 KB</span>, 7 langues) pour un <strong>déchiffrement gratuit et illimité à vie</strong> par double-clic avec anti-écrasement automatique <code>(1)</code>.</p>
          </div>
          <div class="card">
            <span class="card-num">SCÉNARIO 03 | SANTÉ, BIOTECH &amp; GÉNOMIQUE</span>
            <h3>Transferts hors ligne multi-gigaoctets à longue conservation</h3>
            <p>Le séquençage génomique (FASTQ), l'imagerie médicale (DICOM) et les archives d'essais cliniques atteignent 10 à 500 GB avec des <strong>horizons de confidentialité de 30 à 50 ans</strong>, souvent transportés hors ligne là où aucun Cloud KMS n'est accessible. <code>JBA256G3 v1.0</code> fonctionne nativement sur Win / macOS / Linux / Android avec une RAM constante de <span class="mono">~33,3 MiB</span>, une progression par étapes et des transferts reprenables.</p>
          </div>
          <div class="card">
            <span class="card-num">SCÉNARIO 04 | BANQUE, FINANCE &amp; ASSURANCE</span>
            <h3>Crypto-diversité double couche en complément de la conformité</h3>
            <p>Complète les HSM FIPS 140-3, PKI hybrides (ECDSA + ML-DSA) et Cloud KMS existants : enveloppez modèles critiques, dossiers de direction/juridiques, archives d'audit hors ligne et documents certifiés d'origine dans une seconde couche indépendante JBA-256 — en restant conforme tout en <strong>réduisant sensiblement le risque de concentration sur un algorithme unique</strong>.</p>
          </div>
          <div class="card">
            <span class="card-num">SCÉNARIO 05 | GOUVERNEMENT, INFRASTRUCTURES &amp; SITES AIR-GAPPED</span>
            <h3>Protection secondaire pour supports isolés et portables de terrain</h3>
            <p>Aux côtés des standards nationaux de conformité et des réseaux isolés, CB Tec apporte zéro module réseau, une empreinte sous 1 MB, 7 langues, un verrouillage au démarrage dès 1 bit altéré et une vérification SHA-256 hors ligne pour les ordinateurs de terrain, supports amovibles et livraisons fournisseurs.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">SCÉNARIO 06 | CONSERVATION WEB3 &amp; PATRIMOINES NUMÉRIQUES</span>
            <h3>Avalon ColdKey : mettez fin à l'exposition en clair sur papier ou acier</h3>
            <p>Un seul regard ou une photo compromet définitivement une phrase de récupération gravée sur papier ou métal. Le produit autonome <a href="avalon.html" style="color:var(--accent); font-weight:700;">Avalon ColdKey</a> offre un clavier virtuel aléatoire BIP-39 anti-enregistreur de frappe hors ligne, une capsule froide inviolable, un parcours de transmission sécurisé et un entraînement gratuit via <code>Avalon ColdKey Trial</code> avec phrases de test publiques intégrées.</p>
          </div>
        </div>

        <h2 class="section-title">Comparatif achats : CB Tec face à cinq grandes catégories d'entreprise</h2>
        <p class="section-desc">Comparez la façon dont CB Tec complète votre pile de sécurité existante en comblant le vide du chiffrement fichier hors ligne à coût de déploiement minimal.</p>
        <div class="table-wrap" style="margin-bottom: 36px;">
          <table>
            <thead>
              <tr>
                <th>Critère d'évaluation</th>
                <th class="center">HSM Entreprise / Cloud KMS<br>(Thales / AWS / Azure)</th>
                <th class="center">Standards PQC réseau<br>(NIST ML-KEM / ML-DSA)</th>
                <th class="center">Chiffrement disque OS<br>(BitLocker / FileVault)</th>
                <th class="center">Outils open source<br>(VeraCrypt / 7-Zip)</th>
                <th class="center">DRM Cloud / VDR<br>(Purview / Box / VDR)</th>
                <th class="center col-highlight">CB Tec / JBA256G3 v1.0</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Périmètre principal</td>
                <td class="center">Entiercement serveur, signature API</td>
                <td class="center">Négociations réseau, PKI</td>
                <td class="center">Vol de disque poste éteint</td>
                <td class="center">Images disque / archives locales</td>
                <td class="center">Droits d'accès fichiers cloud</td>
                <td class="center col-highlight">Fichiers statiques multiplateformes, dossiers &amp; sauvegardes à froid</td>
              </tr>
              <tr>
                <td>Disponibilité air-gapped</td>
                <td class="center">&#x274C; Exige réseau / datacenter</td>
                <td class="center">&#x26A0;&#xFE0F; Transit / signature uniquement</td>
                <td class="center">&#x2705; Local</td>
                <td class="center">&#x2705; Local</td>
                <td class="center">&#x274C; Exige authentification en ligne</td>
                <td class="center col-highlight">&#x2705; 100 % pur hors ligne, zéro module réseau</td>
              </tr>
              <tr>
                <td>Coût de déploiement et empreinte</td>
                <td class="center">Élevé (matériel / redevances)</td>
                <td class="center">Refonte PKI / TLS / firmware</td>
                <td class="center">Intégré à l'OS</td>
                <td class="center">Moyen (dizaines de MB / pilotes)</td>
                <td class="center">Élevé (abonnements par utilisateur)</td>
                <td class="center col-highlight">Ultraléger (339 KB portable / SDK &lt; 135 KB)</td>
              </tr>
              <tr>
                <td>Protège les fichiers session ouverte (infostealers / fuites)</td>
                <td class="center">&#x26A0;&#xFE0F; Dépend des ACL du poste</td>
                <td class="center">&#x274C; Transit uniquement</td>
                <td class="center">&#x274C; En clair une fois connecté</td>
                <td class="center">&#x2705; Tant que démonté</td>
                <td class="center">&#x26A0;&#xFE0F; Dépend du compte cloud</td>
                <td class="center col-highlight">&#x2705; Isolation fichier + justificatif numérique + verrouillage appareil</td>
              </tr>
              <tr>
                <td>Exposition aux CVE des bibliothèques open source</td>
                <td class="center">&#x26A0;&#xFE0F; Correctifs firmware éditeur</td>
                <td class="center">&#x26A0;&#xFE0F; Repose souvent sur OpenSSL / liboqs</td>
                <td class="center">&#x26A0;&#xFE0F; Pile OS unique</td>
                <td class="center">&#x26A0;&#xFE0F; Paquets standards publics</td>
                <td class="center">&#x26A0;&#xFE0F; Pile du fournisseur cloud</td>
                <td class="center col-highlight">&#x2705; Zéro bibliothèque crypto tierce</td>
              </tr>
              <tr>
                <td>Crypto-diversité (mathématiques non homogènes)</td>
                <td class="center">&#x274C; Standards homogènes</td>
                <td class="center">&#x26A0;&#xFE0F; Évolution sur réseaux structurés</td>
                <td class="center">&#x274C; Standard AES unique</td>
                <td class="center">&#x274C; Standard public unique</td>
                <td class="center">&#x274C; Standard public unique</td>
                <td class="center col-highlight">&#x2705; Symétrique pur 256-bit + domaine privé d'entreprise</td>
              </tr>
              <tr>
                <td>Justificatifs numériques sur fichier et preuve d'origine anti-contrefaçon</td>
                <td class="center">&#x274C; Aucun</td>
                <td class="center">&#x274C; Aucun</td>
                <td class="center">&#x274C; TPM / PIN uniquement</td>
                <td class="center">&#x26A0;&#xFE0F; Ergonomie complexe</td>
                <td class="center">&#x274C; Aucun</td>
                <td class="center col-highlight">&#x2705; Tout fichier devient un justificatif 256-bit + preuve d'origine sur mesure</td>
              </tr>
              <tr>
                <td>Protection anti-altération avant écriture</td>
                <td class="center">&#x2705; Oui (selon implémentation)</td>
                <td class="center">&#x2705; Oui</td>
                <td class="center">&#x26A0;&#xFE0F; Niveau secteur</td>
                <td class="center">&#x274C; 7-Zip peut produire des fichiers corrompus</td>
                <td class="center">&#x2705; Oui</td>
                <td class="center col-highlight">&#x2705; Sceau EtM en deux passes ; 0 octet en cas d'altération</td>
              </tr>
              <tr>
                <td>Rôle dans l'architecture de sécurité d'entreprise</td>
                <td class="center">Colonne vertébrale clés &amp; signatures</td>
                <td class="center">Couche conformité transit</td>
                <td class="center">Couche disque de base du poste</td>
                <td class="center">Utilitaire d'archivage local</td>
                <td class="center">ACL de collaboration en ligne</td>
                <td class="center col-highlight"><strong>Complète la pile existante ; scelle le dernier kilomètre hors ligne</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 class="section-title">Intégration entreprise transparente en 3 étapes</h2>
        <p class="section-desc">Aucun engagement préalable — vérifiez d'abord les performances réelles sur votre propre matériel, puis discutons licences et personnalisation en domaine privé.</p>
        <div class="grid-3" style="margin-bottom: 26px;">
          <div class="card">
            <span class="card-num">ÉTAPE 01 | ESSAI GRATUIT AIR-GAPPED</span>
            <h3>Testez en conditions réelles en 3 minutes, câble débranché</h3>
            <p>Téléchargez <a href="download.html" style="color:var(--accent); font-weight:700;">JBA256G3 Trial v1.0</a> et notre vérificateur officiel pour évaluer gratuitement vos propres dossiers de projet, les débits sur gros fichiers et la restauration sans écrasement.</p>
          </div>
          <div class="card">
            <span class="card-num">ÉTAPE 02 | REVUE NDA &amp; POC SDK</span>
            <h3>Inspectez le rapport de tests de sécurité internes et le PoC SDK</h3>
            <p>Sous accord de confidentialité (NDA) mutuel, recevez notre rapport complet de tests de sécurité internes, le kit d'évaluation du SDK pur natif et les spécifications techniques pour validation interne par vos équipes.</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">ÉTAPE 03 | LIVRAISON EN DOMAINE PRIVÉ</span>
            <h3>Compilation dédiée entreprise et vérificateur anti-contrefaçon</h3>
            <p>Nous compilons une version à domaine privé isolé ainsi qu'un vérificateur d'origine sur mesure adaptés à vos plateformes cibles (Win / macOS / Linux / Android NDK / iOS) pour un déploiement immédiat.</p>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="contact.html?topic=enterprise" class="btn btn-primary">Nous contacter pour l'intégration entreprise et le rapport NDA &rarr;</a>
          <a href="api.html" class="btn btn-outline">Explorer l'intégration SDK natif / API</a>
          <a href="faq.html" class="btn btn-outline">Lire la Foire aux questions (FAQ)</a>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.faq = {
  title: "Foire aux questions (FAQ) | CB Tec",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">FOIRE AUX QUESTIONS</span>
        <h1><span>FAQ</span> : des réponses directes et honnêtes aux questions courantes</h1>
        <p class="lead">Aucun discours commercial creux — des réponses claires sur la perte de clés, la sécurité des dossiers, les justificatifs numériques, la vérification hors ligne et la manière de signaler un retour ou un bug.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-2" style="margin-bottom: 32px;">
          <div class="card">
            <span class="card-num">Q1 | CLÉS PERDUES &amp; VERROUILLAGE APPAREIL</span>
            <h3>Si je perds mon mot de passe, mon justificatif numérique ou si je change d'ordinateur, pouvez-vous récupérer mes fichiers ?</h3>
            <p><strong>Non — jamais.</strong> CB Tec applique strictement le principe zéro porte dérobée et zéro entiercement cloud ; nous ne détenons aucune clé maître de récupération. Conservez toujours des sauvegardes hors ligne de vos clés et justificatifs numériques et, si le verrouillage local sur l'appareil est activé, <strong>déchiffrez vos fichiers avant de remplacer votre matériel</strong>.</p>
          </div>

          <div class="card">
            <span class="card-num">Q2 | DOSSIERS SÛRS &amp; ZÉRO ÉCRASEMENT</span>
            <h3>Le chiffrement ou le déchiffrement de dossiers risque-t-il de supprimer ou d'écraser par erreur mes fichiers existants ?</h3>
            <p><strong>Jamais automatiquement.</strong> Le chiffrement de dossier laisse votre répertoire d'origine intact par défaut et ne propose une suppression confirmée optionnelle qu'après réussite de la vérification (idem pour la conservation des fichiers <code>.JBS</code> d'origine après déchiffrement). Si un élément portant le même nom existe déjà lors de la restauration, il est automatiquement enregistré sous <code>DossierProjet (1)</code> afin que rien ne soit écrasé. Les fichiers cachés, liens symboliques et fichiers système à risque sont ignorés automatiquement avec un résumé d'analyse préalable.</p>
          </div>

          <div class="card card-accent">
            <span class="card-num">Q3 | JUSTIFICATIFS NUMÉRIQUES</span>
            <h3>Qu'est-ce qu'un « justificatif numérique », et choisir une photo plutôt qu'une vidéo change-t-il la robustesse ?</h3>
            <p>Au lieu de mémoriser des mots de passe faits de symboles improbables, vous pouvez désigner n'importe quelle photo, vidéo familiale ou document connu de vous seul comme justificatif numérique. <strong>Quel que soit le fichier choisi, il est transformé exactement dans le même matériau de clé 256-bit à pleine entropie — la robustesse ne diminue jamais</strong>, et aucun indice n'est inscrit dans l'en-tête du fichier chiffré.</p>
          </div>

          <div class="card">
            <span class="card-num">Q4 | VÉRIFIER LE FONCTIONNEMENT 100 % HORS LIGNE</span>
            <h3>Comment prouver que CB Tec ne communique jamais vers l'extérieur et n'envoie pas mes fichiers ?</h3>
            <p>Notre binaire pur natif pèse moins de 1 MB et ne contient aucun module réseau ni de télémétrie. Il vous suffit de <strong>débrancher votre câble Ethernet et de couper le Wi-Fi</strong> : vous pouvez réaliser l'ensemble du chiffrement, du déchiffrement et des contrôles d'authenticité avec <code>JBA256G3-Verify</code> sur une machine totalement isolée (air-gapped).</p>
          </div>

          <div class="card">
            <span class="card-num">Q5 | DOUBLE RÔLE DE VÉRIFICATION</span>
            <h3>Pourquoi utiliser SHA-256 standard pour vérifier les paquets publics mais du pur JBA-256 en interne ?</h3>
            <p>Chacun remplit un rôle distinct : la <strong>vérification externe des téléchargements</strong> emploie SHA-256 standard afin que chacun puisse vérifier l'authenticité des paquets via les commandes natives de son OS ou <code>JBA256G3-Verify</code> ; le <strong>chiffrement interne et les auto-contrôles au démarrage</strong> restent 100 % pur JBA afin d'éliminer toute dépendance à des bibliothèques tierces et de protéger notre cœur propriétaire.</p>
          </div>

          <div class="card">
            <span class="card-num">Q6 | RETOURS &amp; SIGNALEMENTS DE SÉCURITÉ</span>
            <h3>Que faire si j'ai des idées de fonctionnalités, si je rencontre un bug ou si je souhaite signaler une découverte de sécurité ?</h3>
            <p>Nous accueillons favorablement les retours sincères et les tests réels ! Qu'il s'agisse d'un bug d'utilisation, d'une suggestion produit, d'une demande entreprise ou d'un résultat de test de sécurité, rendez-vous directement sur notre page <a href="contact.html" style="color:var(--accent); font-weight:700;">Contact</a> et choisissez la catégorie correspondante.</p>
          </div>

          <div class="card card-accent">
            <span class="card-num">Q7 | ÉCRAN BLEU NON SIGNÉ</span>
            <h3>Pourquoi Windows affiche-t-il l'écran bleu « Windows a protégé votre ordinateur » au premier lancement ? Est-ce un malware ?</h3>
            <p><strong>Non — ce n'est pas un malware.</strong> En tant qu'équipe de R&amp;D indépendante n'ayant pas encore acquis de certificat commercial Microsoft de signature de code (un objectif en cours dans Soutenir la R&amp;D), Windows SmartScreen affiche cet avis par défaut pour tout nouveau binaire non signé. Vérifiez d'abord l'<a href="download.html#verify-vt" style="color:var(--accent); font-weight:700;">empreinte officielle SHA-256</a>, puis cliquez une fois sur <strong>Informations complémentaires &rarr; Exécuter quand même</strong> pour lancer l'application.</p>
          </div>

          <div class="card">
            <span class="card-num">Q8 | VIRUSTOTAL &amp; FAUX POSITIFS</span>
            <h3>Pourquoi des binaires de chiffrement non signés peuvent-ils déclencher des alertes heuristiques ponctuelles, et comment vérifier leur sécurité ?</h3>
            <p>Les binaires compacts pur natifs non signés qui combinent des routines de chiffrement et le broyage sécurisé de fichiers déclenchent parfois des faux positifs IA/heuristiques isolés. Sur notre page <a href="download.html#verify-vt" style="color:var(--accent); font-weight:700;">Télécharger &amp; Vérifier</a>, nous publions le <code>SHA-256</code> exact ainsi que le lien VirusTotal en direct — où l'analyseur statique <strong>Code Insights</strong> de VirusTotal confirme un outil légitime de chiffrement hors ligne avec <strong>zéro communication réseau et zéro comportement malveillant</strong> — tout en soumettant nos demandes de mise en liste blanche aux éditeurs.</p>
          </div>
        </div>

        <div class="card card-accent">
          <h3>Vous avez encore des questions ou souhaitez échanger directement avec notre équipe ?</h3>
          <p style="margin-bottom: 16px;">Que vous ayez besoin d'accompagnement produit, d'une personnalisation entreprise ou que vous souhaitiez signaler un bug ou une découverte de sécurité, des canaux dédiés sont à votre disposition.</p>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <a href="guide.html" class="btn btn-primary">Lire le guide utilisateur illustré &rarr;</a>
            <a href="contact.html" class="btn btn-outline">Aller à la page Contact</a>
            <a href="contact.html?topic=security" class="btn btn-outline">Signaler un bug ou une découverte de sécurité</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.contact = {
  title: "Contact | CB Tec",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">CONTACT | CANAUX DE DEMANDE DÉDIÉS</span>
        <h1><span>Contact</span> : Entreprise, retours et signalements de sécurité</h1>
        <p class="lead">Sélectionnez ci-dessous le sujet qui correspond le mieux à votre demande — nous préparerons l'objet adapté, la liste des informations utiles et un modèle de message prêt à copier pour notre équipe (<code>support@cerbertec.com</code>).</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <h2 class="section-title">1. Choisissez l'objet de votre demande</h2>
        <p class="section-desc">Cliquez sur une catégorie ci-dessous pour charger la liste de contrôle et le modèle d'e-mail associés.</p>

        <div class="topic-grid" id="topic-grid">
          <button class="topic-btn active" data-topic="enterprise" onclick="selectTopic('enterprise')">
            <strong>Entreprise &amp; Solutions sur mesure</strong>
            <span>JBA256G3 Édition complète, SDK natif, domaines privés et justificatifs anti-contrefaçon, rapport de tests de sécurité NDA</span>
          </button>
          <button class="topic-btn" data-topic="support" onclick="selectTopic('support')">
            <strong>Questions produit &amp; Retours</strong>
            <span>Aide à l'utilisation, demandes de fonctionnalités, questions sur Avalon ColdKey ou suggestions générales</span>
          </button>
          <button class="topic-btn" data-topic="security" onclick="selectTopic('security')">
            <strong>Bugs &amp; Divulgation de sécurité</strong>
            <span>Vous avez repéré un bug logiciel, une anomalie ou pensez pouvoir contourner notre protection ? Écrivez directement à l'ingénierie</span>
          </button>
          <button class="topic-btn" data-topic="other" onclick="selectTopic('other')">
            <strong>Partenariats &amp; Demandes générales</strong>
            <span>Demandes presse, partenariats de distribution, collaborations communautaires ou parrainage R&amp;D</span>
          </button>
        </div>

        <div class="card card-accent" id="contact-panel">
          <span class="card-num" id="panel-tag">Sélectionné : Entreprise &amp; Solutions sur mesure</span>
          <h3 id="panel-title">Déploiement entreprise, SDK natif et justificatifs anti-contrefaçon</h3>
          <p id="panel-desc" style="margin-bottom: 12px;">Vous évaluez le chiffrement hors ligne, l'intégration du SDK natif ou la vérification anti-contrefaçon en domaine privé d'entreprise ? Contactez-nous pour demander notre rapport de tests de sécurité internes sous NDA et un kit PoC.</p>
          <ul class="clean-list" id="panel-checklist"></ul>

          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top: 22px;">
            <a id="mailto-btn" href="mailto:support@cerbertec.com" class="btn btn-primary">Ouvrir la messagerie</a>
            <button class="btn btn-outline" onclick="copyText('support@cerbertec.com', 'Adresse e-mail copiée : support@cerbertec.com')">Copier l'e-mail (support@cerbertec.com)</button>
            <button class="btn btn-outline" onclick="copyCurrentTemplate()">Copier le modèle de message</button>
          </div>
        </div>

        <div class="grid-3" style="margin-top: 28px;">
          <div class="card">
            <span class="card-num">RÉPONSES RAPIDES</span>
            <h3>Consultez d'abord la FAQ</h3>
            <p style="margin-bottom: 14px;">Clés perdues, gestion sans écrasement des dossiers, robustesse des justificatifs numériques et contrôles hors ligne expliqués clairement.</p>
            <a href="faq.html" class="btn btn-outline btn-sm">Voir la FAQ &rarr;</a>
          </div>
          <div class="card">
            <span class="card-num">ÉVALUATION COMMERCIALE</span>
            <h3>Comparer catégories et scénarios</h3>
            <p style="margin-bottom: 14px;">Comparatif complet en 5 catégories, 6 scénarios sectoriels et notre parcours d'intégration en 3 étapes.</p>
            <a href="enterprise.html" class="btn btn-outline btn-sm">Voir Entreprise &rarr;</a>
          </div>
          <div class="card">
            <span class="card-num">SOUTENIR LA R&amp;D INDÉPENDANTE</span>
            <h3>Soutenir la confidentialité hors ligne</h3>
            <p style="margin-bottom: 14px;">Soutenez J Will Team sur Ko-fi pour financer les compilations multiplateformes et les tests de sécurité continus.</p>
            <a href="donate.html" class="btn btn-outline btn-sm">Soutenir la R&amp;D &rarr;</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.donate = {
  title: "Soutenir la R&D | Appuyer la sécurité hors ligne indépendante par CB Tec",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">SOUTENIR LA R&amp;D INDÉPENDANTE EN SÉCURITÉ HORS LIGNE</span>
        <h1>Vous croyez en ce que nous bâtissons ? <span>Propulsez notre R&amp;D indépendante</span></h1>
        <p class="lead">J Will Team est une équipe indépendante de R&amp;D en cybersécurité — sans financement d'entreprise, sans publicité et sans aucun pistage utilisateur. Chaque contribution finance directement l'amélioration de <strong>JBA256G3</strong>, le développement d'<strong>Avalon ColdKey</strong>, la maintenance des compilations natives multiplateformes et la conduite de nos tests de sécurité internes.</p>
        <div style="margin-top: 20px;">
          <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Nous soutenir directement sur Ko-fi (ko-fi.com/cerbertec) &#8599;
          </a>
        </div>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-4">
          <div class="card">
            <span class="card-num">OFFREZ-NOUS UN CAFÉ</span>
            <h3>US$ 5</h3>
            <p>Offrez un café à nos ingénieurs — pour continuer à peaufiner chaque détail de nos outils natifs de moins de 1 MB.</p>
            <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="width:100%; margin-top:16px;">Soutenir sur Ko-fi &#8599;</a>
          </div>
          <div class="card card-accent">
            <span class="card-num">ACCÉLÉRER LA R&amp;D &#9733;</span>
            <h3>US$ 50</h3>
            <p>Contribue aux environnements de compilation natifs Windows, macOS et Linux, au matériel de test et aux frais de signature de code.</p>
            <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%; margin-top:16px;">Soutenir sur Ko-fi &#8599;</a>
          </div>
          <div class="card">
            <span class="card-num">MÉCÈNE SÉCURITÉ AVANCÉE</span>
            <h3>US$ 100</h3>
            <p>Finance directement la vérification continue contre les canaux auxiliaires, le fuzzing à grande échelle et les suites de tests de sécurité internes.</p>
            <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="width:100%; margin-top:16px;">Soutenir sur Ko-fi &#8599;</a>
          </div>
          <div class="card">
            <span class="card-num">MONTANT LIBRE</span>
            <h3>Contribution personnalisée</h3>
            <p>Chaque geste compte — si vous tenez aux logiciels de confidentialité purement hors ligne et sans porte dérobée, merci infiniment pour votre soutien.</p>
            <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="width:100%; margin-top:16px;">Montant libre sur Ko-fi &#8599;</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.fr.guide = {
  title: "Guide utilisateur illustré JBA256G3 | CB Tec",
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">GUIDE ILLUSTRÉ OFFICIEL JBA256G3 v1.0 | MIS À JOUR LE 2026-12-31</span>
        <h1>Guide utilisateur illustré étape par étape <span>JBA256G3</span></h1>
        <p class="lead">Parcourez la vérification d'authenticité du paquet, la connexion, le redimensionnement fluide de la fenêtre, le chiffrement de fichiers et dossiers, les justificatifs numériques, les avertissements de verrouillage local et la restauration inviolable par déchiffrement.</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="guide-layout">
          <nav class="guide-toc" aria-label="Sommaire du guide">
            <h3>Sommaire</h3>
            <a href="#overview">Aperçu des éditions et règles d'essai</a>
            <a href="#step01">Étape 1 | Vérifier le paquet officiel</a>
            <a href="#step02">Étape 2 | Lancer et se connecter</a>
            <a href="#step03">Étape 3 | Fenêtre principale et mise à l'échelle</a>
            <a href="#step04">Étape 4 | Sélectionner fichiers ou dossier</a>
            <a href="#step05">Étape 5 | Clé, justificatif ou verrouillage</a>
            <a href="#step06">Étape 6 | Alerte verrouillage appareil</a>
            <a href="#step07">Étape 7 | Progression et fin</a>
            <a href="#step08">Étape 8 | Conserver ou supprimer le dossier</a>
            <a href="#step09">Étape 9 | Déchiffrer et garde anti-altération</a>
            <a href="#guide-faq">FAQ de dépannage</a>
            <button class="btn btn-primary btn-sm" style="width:100%; margin-top:12px;" onclick="window.print()">Imprimer / Enregistrer en PDF</button>
          </nav>

          <div class="guide-main">
            <section id="overview" class="card">
              <h2>Aperçu des éditions et règles d'essai</h2>
              <p style="margin-bottom: 14px;">JBA256G3 est un outil de protection de fichiers hors ligne 100 % pur natif (lancement portable instantané, zéro accès Internet, zéro télémétrie, zéro porte dérobée). Vérifiez votre édition ci-dessous avant de commencer :</p>
              <div class="table-wrap" style="margin-bottom: 16px;">
                <table>
                  <thead>
                    <tr>
                      <th>Édition</th>
                      <th>Public</th>
                      <th>Quota de chiffrement et limite de taille</th>
                      <th>Durée d'évaluation</th>
                      <th>Restauration par déchiffrement</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>JBA256G3 v1.0 (Édition complète)</strong></td>
                      <td>Usage personnel intensif et entreprise</td>
                      <td>Illimité</td>
                      <td>Licence perpétuelle</td>
                      <td>Illimitée à vie</td>
                    </tr>
                    <tr>
                      <td><strong>JBA256G3 Trial v1.0</strong></td>
                      <td>Évaluation et déchiffrement destinataire</td>
                      <td>Jusqu'à <strong>10 chiffrements</strong> | <strong>500 MB</strong> par fichier / dossier</td>
                      <td>Évaluation de <strong>30 jours</strong></td>
                      <td><strong>Gratuite et illimitée à vie même après expiration</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="guide-callout tip"><strong>Conseil :</strong> Disponible nativement pour Windows (<code>.exe</code> portable), macOS (<code>.dmg</code> Universal) et Linux (<code>.deb</code> / binaire autonome). Remarque : les captures d'écran ci-dessous affichent des repères rouges numérotés correspondant à chaque étape expliquée ci-après.</div>
            </section>

            <section id="step01" class="card">
              <div class="step-head">
                <span class="step-pill">Étape 1</span>
                <h2>Vérifier votre téléchargement officiel (JBA256G3-Verify)</h2>
              </div>
              <p style="margin-bottom: 12px;">Après le téléchargement, exécutez le vérificateur hors ligne autonome (<code>JBA256G3-Verify</code>) afin de confirmer que votre paquet est intact et authentique.</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_01.webp" alt="Écran de vérification d'authenticité JBA256G3-Verify" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>Sélectionner le binaire téléchargé :</strong> Verify détecte automatiquement les binaires présents dans le même dossier, ou cliquez sur le bouton de droite pour choisir manuellement un fichier <code>.exe</code>, <code>.dmg</code> ou <code>.deb</code>.</div></li>
                <li><span class="guide-num">2</span><div><strong>Confirmer la carte verte d'authenticité vérifiée :</strong> Une coche verte confirme l'intégrité complète. Si un avertissement rouge apparaît, supprimez immédiatement le fichier et téléchargez-le à nouveau depuis les sources officielles.</div></li>
                <li><span class="guide-num">3</span><div><strong>Contrôle manuel SHA256SUMS en option :</strong> Comparez l'empreinte SHA-256 affichée avec le manifeste officiel <code>SHA256SUMS_*.txt</code>.</div></li>
              </ul>
              <div class="guide-callout tip"><strong>Conseil :</strong> <code>JBA256G3-Verify</code> fonctionne nativement grâce au SHA-256 standard de votre système — portable et totalement hors ligne.</div>
            </section>

            <section id="step02" class="card">
              <div class="step-head">
                <span class="step-pill">Étape 2</span>
                <h2>Lancer, accepter la licence et se connecter</h2>
              </div>
              <p style="margin-bottom: 12px;">Double-cliquez pour lancer l'application (le premier lancement affiche la licence et l'avis de non-responsabilité — cliquez sur Accepter pour accéder à l'écran de connexion).</p>
              <div class="guide-callout tip" style="margin-bottom: 14px;"><strong>Vous voyez l'écran bleu « Windows a protégé votre ordinateur » ?</strong> Les versions indépendantes ne disposant pas encore d'un certificat commercial de signature de code, Windows affiche par défaut cet avis SmartScreen (il ne s'agit pas d'un virus). Après avoir vérifié l'empreinte officielle <code>SHA-256</code>, cliquez une fois sur <strong>Informations complémentaires &rarr; Exécuter quand même</strong> pour lancer l'application ; consultez notre <a href="download.html#smartscreen-guide" style="color:#065f46; font-weight:700; text-decoration:underline;">guide visuel Télécharger &amp; Vérifier &rarr;</a></div>
              <figure class="guide-shot">
                <img src="guide_imgs/step_02.webp" alt="Boîte de dialogue de connexion JBA256G3" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>Nom de compte (4 à 64 caractères, sensible à la casse) :</strong> Choisissez votre propre identifiant. Rien n'est jamais enregistré sur un serveur cloud ni dans une base de comptes locale.</div></li>
                <li><span class="guide-num">2</span><div><strong>Mot de passe (8 à 128 caractères, sensible à la casse) :</strong> Utilisez au moins 8 caractères mêlant majuscules, minuscules, chiffres et symboles.</div></li>
                <li><span class="guide-num">3</span><div><strong>Option Afficher le mot de passe :</strong> Affiche temporairement les caractères pour éviter les fautes de frappe ou un oubli de Verr. Maj.</div></li>
                <li><span class="guide-num">4</span><div><strong>Rappel essentiel :</strong> Les deux champs sont sensibles à la casse et ne doivent jamais être oubliés ; vos identifiants restent strictement en RAM et sont mis à zéro automatiquement à la fermeture.</div></li>
                <li><span class="guide-num">5</span><div><strong>Valider la connexion :</strong> Une fois dans la fenêtre principale, cliquez à tout moment sur le badge de compte en haut à droite pour changer de profil.</div></li>
              </ul>
              <div class="guide-callout warn"><strong>Rappel de sécurité :</strong> Il n'existe ni fonction « Mot de passe oublié » ni récupération cloud. Conservez des sauvegardes hors ligne sûres de vos identifiants de connexion et de vos éventuels fichiers de justificatif numérique.</div>
            </section>

            <section id="step03" class="card">
              <div class="step-head">
                <span class="step-pill">Étape 3</span>
                <h2>Vue d'ensemble de la fenêtre principale et mise à l'échelle fluide</h2>
              </div>
              <p style="margin-bottom: 12px;">Après la connexion, vous arrivez sur une interface épurée à vue unique. Redimensionnez les bordures de la fenêtre ou agrandissez-la sous Windows, macOS ou Linux : les polices et les boutons se redimensionnent proportionnellement.</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_03.webp" alt="Aperçu de la fenêtre principale JBA256G3 et guide de mise à l'échelle" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>Changer de compte :</strong> Affiche votre session active (par ex. <code>demo_user</code>) ; cliquez pour basculer.</div></li>
                <li><span class="guide-num">2</span><div><strong>Barre de quota d'essai (édition Trial uniquement) :</strong> Indique les chiffrements restants, les jours restants et la limite de taille (<strong>10/10 exécutions &middot; 30 jours &middot; 500 MB</strong>).</div></li>
                <li><span class="guide-num">3</span><div><strong>Bascule Chiffrer / Déchiffrer :</strong> Commute automatiquement lors du dépôt de fichiers, ou par clic manuel.</div></li>
                <li><span class="guide-num">4</span><div><strong>Zone de dépôt et sélecteurs :</strong> Glissez-déposez directement vos fichiers ou dossiers, ou utilisez les boutons parcourir.</div></li>
                <li><span class="guide-num">5</span><div><strong>Bouton d'action principal :</strong> S'active dès que des cibles valides sont placées dans la file.</div></li>
                <li><span class="guide-num">6</span><div><strong>À propos et informations techniques :</strong> Consultez les métadonnées de version et les conditions de licence.</div></li>
              </ul>
              <div class="guide-callout tip"><strong>Astuce HiDPI :</strong> Besoin d'un texte plus grand ? Agrandissez la fenêtre ou cliquez sur Maximiser — la fenêtre principale comme les boîtes de dialogue s'adaptent proprement, même sur deux écrans aux DPI différents.</div>
            </section>

            <section id="step04" class="card">
              <div class="step-head">
                <span class="step-pill">Étape 4</span>
                <h2>Sélectionner des fichiers ou un dossier à chiffrer</h2>
              </div>
              <p style="margin-bottom: 12px;">Prend en charge jusqu'à 5 fichiers individuels par lot ou 1 dossier entier empaqueté dans un unique conteneur d'archive <code>.JBS</code>. Ne mélangez pas fichiers en clair, dossiers et fichiers <code>.JBS</code> dans une même exécution.</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_04.webp" alt="Aperçu des fichiers sélectionnés et du mode dossier" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>Choisir des fichiers / un dossier (ou glisser-déposer) :</strong> Les fichiers s'affichent avec <code>[FILE]</code> ; les dossiers s'affichent avec <code>[DIR]</code> accompagnés d'un résumé d'analyse préalable (par ex. 28 fichiers | 18,6 MB) en ignorant automatiquement fichiers cachés, liens symboliques et fichiers système à risque.</div></li>
                <li><span class="guide-num">2</span><div><strong>Vider la file :</strong> Réinitialisez votre sélection à tout moment en cas d'erreur.</div></li>
                <li><span class="guide-num">3</span><div><strong>Lancer le chiffrement :</strong> Cliquez sur le bouton principal pour configurer les paramètres de protection de vos fichiers.</div></li>
              </ul>
              <div class="guide-callout tip"><strong>Astuce pratique :</strong> Le chiffrement sur fichier unique effectue un broyage sécurisé en 3 passes des sources après vérification ; le chiffrement de dossier conserve votre dossier original par défaut jusqu'à votre confirmation de suppression.</div>
            </section>

            <section id="step05" class="card">
              <div class="step-head">
                <span class="step-pill">Étape 5</span>
                <h2>Configurer une clé de fichier, un justificatif numérique ou le verrouillage appareil</h2>
              </div>
              <p style="margin-bottom: 12px;">Choisissez au moins une option parmi Clé dédiée au fichier, Fichier de justificatif numérique ou Verrouillage local sur l'appareil — ou combinez-les selon vos besoins.</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_05.webp" alt="Boîte de dialogue mot de passe de fichier, justificatif numérique et verrouillage appareil" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>Mot de passe dédié au fichier (8 à 128 caractères) :</strong> Saisissez-le deux fois pour confirmer. La saisie dans ce champ désactive automatiquement le sélecteur de fichier justificatif ci-dessous pour éviter toute confusion accidentelle.</div></li>
                <li><span class="guide-num">2</span><div><strong>Ou sélectionnez un fichier justificatif numérique :</strong> Laissez le mot de passe vide et choisissez n'importe quelle photo, vidéo ou document personnel comme justificatif numérique 256-bit. Sélectionnez exactement le même fichier non modifié pour déchiffrer plus tard.</div></li>
                <li><span class="guide-num">3</span><div><strong>Verrouillage local sur l'appareil (optionnel) :</strong> Restreint strictement le déchiffrement à cet ordinateur précis (voir l'avertissement de l'étape 6).</div></li>
                <li><span class="guide-num">4</span><div><strong>Confirmer et exécuter :</strong> Démarre immédiatement le chiffrement.</div></li>
              </ul>
              <div class="guide-callout warn"><strong>Important :</strong> Conservez une sauvegarde hors ligne distincte de votre fichier de justificatif numérique et n'y modifiez jamais le moindre octet (par ex. évitez de réenregistrer un JPEG ou d'éditer un document), sinon le déchiffrement échouera.</div>
            </section>

            <section id="step06" class="card">
              <div class="step-head">
                <span class="step-pill">Étape 6</span>
                <h2>Avertissement de confirmation du verrouillage local (optionnel)</h2>
              </div>
              <p style="margin-bottom: 12px;">Cette boîte de garde n'apparaît que lorsque vous cochez Verrouillage local sur l'appareil.</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_06.webp" alt="Boîte de dialogue d'avertissement pour le verrouillage local sur l'appareil" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>Sélection par défaut sur « Non (N) » :</strong> Pour éviter tout clic involontaire, « Non » est présélectionné. Ne cliquez sur « Oui (Y) » que si vous souhaitez vraiment limiter l'accès à ce matériel précis.</div></li>
              </ul>
              <div class="guide-callout warn"><strong>À lire impérativement :</strong> Avant de remplacer votre ordinateur, de changer la carte mère ou de réinstaller votre système d'exploitation, déchiffrez toujours tous les fichiers <code>.JBS</code> verrouillés sur l'appareil depuis la machine d'origine — sans quoi le changement matériel empêchera définitivement le déchiffrement.</div>
            </section>

            <section id="step07" class="card">
              <div class="step-head">
                <span class="step-pill">Étape 7</span>
                <h2>Suivre la progression et la fin du traitement</h2>
              </div>
              <p style="margin-bottom: 12px;">Les commandes se verrouillent temporairement pendant l'opération pour éviter tout double déclenchement. Pour les gros fichiers (plusieurs centaines de MB ou plus), une phase initiale « Analyse du fichier... » s'exécute d'abord — il s'agit d'un pré-contrôle normal et non d'un blocage.</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_07.webp" alt="Vue de progression et de fin du chiffrement" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>Statut par étapes et barre de progression :</strong> Enchaîne Analyse &rarr; Chiffrement &rarr; Nettoyage sécurisé. Ne forcez pas la fermeture de la fenêtre avant la fin.</div></li>
                <li><span class="guide-num">2</span><div><strong>Sceau vert 100,0 % confirmé :</strong> Indique que le chiffrement et le sceau inviolable JBA-256 ont réussi et généré votre fichier <code>.JBS</code>.</div></li>
                <li><span class="guide-num">3</span><div><strong>Ouvrir l'emplacement du fichier :</strong> Ouvre directement l'Explorateur de fichiers / le Finder en mettant en surbrillance votre nouveau fichier <code>.JBS</code>.</div></li>
              </ul>
              <div class="guide-callout tip"><strong>Note sur le broyage SSD :</strong> Le mode fichier unique écrase les sources 3 fois avant suppression. Comme l'équilibrage d'usure (wear-leveling) des SSD peut conserver temporairement des blocs flash bruts, l'association avec un chiffrement complet de disque (BitLocker / FileVault) est recommandée dans les environnements très sensibles.</div>
            </section>

            <section id="step08" class="card">
              <div class="step-head">
                <span class="step-pill">Étape 8</span>
                <h2>Conserver ou supprimer le dossier original après empaquetage</h2>
              </div>
              <p style="margin-bottom: 12px;">Le chiffrement de dossier réunit tous les fichiers valides dans une unique archive <code>.JBS</code> sans supprimer automatiquement votre dossier d'origine — une confirmation ne vous est demandée qu'une fois le scellement terminé.</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_08.webp" alt="Invite permettant de conserver ou supprimer le dossier original" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>Par défaut sur « Conserver le dossier original » :</strong> Lors des premiers essais ou pour des archives critiques, conservez le dossier d'origine tant que vous n'avez pas testé le déchiffrement du conteneur <code>.JBS</code> et vérifié son contenu.</div></li>
              </ul>
              <div class="guide-callout tip"><strong>Même sécurité au déchiffrement :</strong> Après la restauration d'un dossier, l'application vous demande de la même façon si vous souhaitez conserver ou supprimer l'archive <code>.JBS</code> d'origine.</div>
            </section>

            <section id="step09" class="card">
              <div class="step-head">
                <span class="step-pill">Étape 9</span>
                <h2>Restauration par déchiffrement et garde en cas d'échec de vérification</h2>
              </div>
              <p style="margin-bottom: 12px;">Double-cliquez directement sur tout fichier <code>.JBS</code> — ou glissez-le dans la fenêtre principale — puis fournissez exactement les justificatifs correspondants pour le restaurer.</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_09.webp" alt="Comparaison entre déchiffrement réussi et protection en cas d'échec de vérification" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>Déchiffrement réussi (vert 100,0 %) :</strong> La sortie n'est écrite qu'après validation du sceau intégral du fichier. Les doublons existants sont automatiquement enregistrés avec un suffixe tel que <code>(1)</code> afin qu'aucun fichier ne soit silencieusement écrasé.</div></li>
                <li><span class="guide-num">2</span><div><strong>Ouvrir l'emplacement du fichier :</strong> Affiche immédiatement votre fichier ou dossier restauré.</div></li>
                <li><span class="guide-num">3</span><div><strong>Protection contre les échecs (alerte rouge) :</strong> Tout justificatif erroné, appareil non concordant ou fichier altéré stoppe immédiatement l'opération sans écrire le moindre fichier temporaire en clair sur le disque. Atteindre 1 000 échecs consécutifs déclenche un verrouillage de confirmation haute alerte.</div></li>
              </ul>
              <div class="guide-callout warn"><strong>Remarque :</strong> Déplacer un fichier verrouillé sur l'appareil de l'ordinateur A vers l'ordinateur B déclenche un échec de vérification sans aucune sortie en clair — c'est le comportement protecteur attendu.</div>
            </section>

            <section id="guide-faq" class="card">
              <h2>Dépannage opérationnel (FAQ)</h2>
              <div class="guide-faq-item">
                <h3>Q1 : macOS affiche « Impossible d'ouvrir… car le développeur ne peut pas être vérifié » au premier lancement — que faire ?</h3>
                <p>Vérifiez d'abord l'authenticité avec <code>JBA256G3-Verify</code>, puis ouvrez Réglages Système &rarr; Confidentialité et sécurité, descendez et cliquez sur « Ouvrir quand même » (opération unique).</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q2 : Windows affiche l'écran bleu SmartScreen « Windows a protégé votre ordinateur » ?</h3>
                <p>Pendant que l'émission de la signature de code commerciale est en cours, vérifiez d'abord l'empreinte SHA-256 à l'aide de <code>JBA256G3-Verify</code>, puis cliquez sur « Informations complémentaires &rarr; Exécuter quand même ».</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q3 : Que faire si un moteur antivirus secondaire signale un faux positif ?</h3>
                <p>Les grands moteurs de sécurité d'entreprise (CrowdStrike, BitDefender, TrendMicro, Avast, AVG, Avira, Trellix, Trapmine, etc.) ne signalent rien. Les outils de chiffrement pur natifs non signés peuvent occasionnellement déclencher des moteurs heuristiques mineurs — appuyez-vous toujours sur les téléchargements officiels vérifiés via <code>JBA256G3-Verify</code>.</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q4 : Après 30 jours ou 10 chiffrements sur JBA256G3 Trial, pourrai-je toujours déverrouiller mes fichiers ?</h3>
                <p>Absolument ! La version d'essai désactive simplement les nouveaux chiffrements et passe définitivement en mode déchiffrement seul — chaque archive <code>.JBS</code> que vous avez créée reste déchiffrable gratuitement à vie.</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q5 : Le support peut-il réinitialiser un mot de passe ou un compte oublié ?</h3>
                <p>Non. Le logiciel étant 100 % hors ligne, sans serveurs, sans base de comptes et sans porte dérobée, chaque justificatif configuré est indispensable — pensez toujours à en conserver une sauvegarde hors ligne.</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q6 : Comment gérer les fichiers verrouillés sur l'appareil avant de changer de PC ou de réinstaller le système ?</h3>
                <p>Déchiffrez toujours tous les fichiers <code>.JBS</code> verrouillés sur l'appareil sur l'ordinateur d'origine <em>avant</em> de changer le matériel ou de réinstaller votre OS, puis rechiffrez-les une fois la nouvelle installation prête.</p>
              </div>

              <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:22px;">
                <a href="download.html" class="btn btn-primary">Télécharger JBA256G3 Trial &amp; Verify &rarr;</a>
                <a href="contact.html?topic=support" class="btn btn-outline">Besoin d'aide ? Contactez-nous</a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_DEMO = window.LANG_DEMO || {};
window.LANG_DEMO.fr = {
  defaultTarget: "Contrat_Confidentiel.pdf",
  defaultMode: "Justificatif numérique personnalisé (Photo / Vidéo / Fichier)",
  encStatus: "Scellé ! KDF bi-phase 32 MiB terminée — tous les noms de fichiers et la structure sont masqués",
  encOrigFolder: "Dossier de projet original conservé intact par défaut (suppression confirmée en option après vérification)",
  encOrigFile: "En mode fichier unique, l'original en clair n'est broyé de façon sécurisée qu'après validation du sceau",
  encLogTarget: "Cible",
  encLogMode: "Protection",
  encLogModeNote: " (aucun indice de stratégie dans l'en-tête)",
  encLogContainer: "Conteneur : vault_archive.jbs (surcoût fixe &lt; 150 octets)",
  encLogOrig: "Gestion de l'original",
  tamperStatus: "Bloqué ! Altération de 1 bit détectée — déchiffrement interrompu immédiatement !",
  tamperLog: "Échec de la vérification du sceau en passe 1 (non-concordance du sceau intégral 256-bit)<br>Action : interruption immédiate avec <strong>0 octet de texte en clair écrit sur le disque</strong>.",
  decStatus: "Double-clic .JBS vérifié ! Doublon détecté — enregistré automatiquement sans écrasement",
  decOutFolder: "Dossier_Projet (1)/",
  decOutFile: "Contrat_Confidentiel (1).pdf",
  decLogVerify: "Vérification : sceau intégral validé en passe 1 &rarr; restauration sécurisée",
  decLogGuard: "Protection anti-écrasement : enregistré automatiquement sous",
  decLogGuardTail: " sans écraser les fichiers existants",
  decLogBackup: "Archive de sauvegarde : fichier .JBS original conservé par défaut avec suppression confirmée en option.",
  secFmt: "~{s} s",
  gibFmt: "~{v} Gio",
  mibFmt: "~{v} Mio",
  riskHigh: "Très élevé (risque fort de plantage manque de mémoire)",
  riskMed: "Élevé",
  riskLow: "Faible",
  rec: {
    personal: "Recommandé : <strong>JBA256G3 Trial v1.0 + Justificatif numérique personnalisé</strong>. Lancement instantané sous 1 MB — utilisez n'importe quelle photo ou vidéo personnelle comme justificatif 256-bit, 100 % hors ligne avec déchiffrement gratuit à vie.",
    laptop: "Recommandé : <strong>JBA256G3 + Verrouillage local sur l'appareil en un clic</strong>. Lie strictement vos fichiers à cet ordinateur portable afin qu'un disque volé reste indéchiffrable ailleurs (pensez à déchiffrer avant tout remplacement matériel).",
    web3: "Recommandé : <strong>Avalon ColdKey</strong> — coffre autonome air-gapped pour phrases de récupération et clés privées, conçu pour la sauvegarde à froid et la transmission fiable à un bénéficiaire.",
    b2b: "Recommandé : <strong>SDK natif JBA256G3 v1.0 (&lt; 135 KB)</strong>. Contactez-nous pour obtenir le rapport de tests de sécurité internes sous NDA, une compilation dédiée en domaine privé d'entreprise et des justificatifs anti-contrefaçon."
  }
};

window.LANG_CONTACT = window.LANG_CONTACT || {};
window.LANG_CONTACT.fr = {
  toLabel: "À : support@cerbertec.com",
  subjectLabel: "Objet : ",
  copiedMsg: "Modèle de message copié — prêt à être collé dans votre e-mail !",
  topics: {
    enterprise: {
      tag: "Sélectionné : Entreprise & Solutions sur mesure",
      title: "Déploiement entreprise, SDK natif et justificatifs anti-contrefaçon",
      desc: "Vous évaluez le chiffrement hors ligne, l'intégration du SDK natif ou la vérification anti-contrefaçon en domaine privé d'entreprise ? Contactez-nous pour demander notre rapport de tests de sécurité internes sous NDA et le kit PoC.",
      checklist: [
        "Nom de l'entreprise et contact principal (ainsi que votre canal de réponse préféré)",
        "Plateformes cibles (Windows / macOS / Linux / Android / iOS / NAS)",
        "Cas d'usage (protection de fichiers, intégration du SDK natif ou justificatifs anti-contrefaçon d'entreprise)",
        "Souhaitez-vous signer un NDA pour consulter le rapport complet de tests de sécurité internes et le PoC ?"
      ],
      subject: "[Demande Entreprise] Évaluation CB Tec / JBA256G3 et solutions sur mesure",
      body: "Bonjour l'équipe CB Tec, nous évaluons CB Tec / JBA256G3 :\n\n1. Entreprise / Équipe :\n2. Nom et fonction du contact :\n3. Plateformes cibles (Win / macOS / Linux / Mobile) :\n4. Besoins (Licence complète / SDK natif / Justificatifs privés anti-contrefaçon / Rapport de sécurité NDA) :\n"
    },
    support: {
      tag: "Sélectionné : Questions produit & Retours",
      title: "Aide à l'utilisation, demandes de fonctionnalités et retours",
      desc: "Des questions sur JBA256G3 Trial, JBA256G3-Verify, Avalon ColdKey, ou des idées pour nos prochaines fonctionnalités ? Écrivez-nous à tout moment.",
      checklist: [
        "Nom du produit et version du système d'exploitation (par ex. Windows 11 / macOS / Linux)",
        "Description de votre question ou de votre suggestion de fonctionnalité",
        "Toute étape utile pour nous permettre de vous aider plus rapidement"
      ],
      subject: "[Retour Produit] Question / Suggestion CB Tec",
      body: "Bonjour l'équipe CB Tec, j'ai une question / suggestion :\n\n1. Produit et système (par ex. Windows 11 / macOS) :\n2. Détails :\n"
    },
    security: {
      tag: "Sélectionné : Bugs & Divulgation de sécurité",
      title: "Signalement de bug, anomalie de sécurité ou découverte en cryptanalyse",
      desc: "Nous accueillons favorablement les tests en conditions réelles. Si vous avez découvert un bug logiciel, une anomalie ou pensez pouvoir contourner notre chiffrement ou nos contrôles de vérification, contactez directement notre équipe d'ingénierie.",
      checklist: [
        "Type de signalement (Bug logiciel / Problème logique / Découverte sécurité ou altération)",
        "Environnement de test (système d'exploitation, version de l'application et configuration)",
        "Étapes reproductibles ou résumé du PoC (veuillez ne pas inclure de secrets personnels réels)"
      ],
      subject: "[Signalement Sécurité / Bug] Divulgation CB Tec",
      body: "Bonjour l'équipe sécurité CB Tec, je souhaite signaler un bug / une découverte de sécurité :\n\n1. Catégorie (Bug / Vulnérabilité / Test de vérification) :\n2. Version de l'application et environnement OS :\n3. Étapes de reproduction et observations :\n"
    },
    other: {
      tag: "Sélectionné : Partenariats & Demandes générales",
      title: "Presse, partenariats et contact général",
      desc: "Pour toute demande presse, partenariat de distribution, échange technique ou autre sujet, laissez-nous un message ci-dessous.",
      checklist: [
        "Votre nom et votre organisation (facultatif pour une demande personnelle)",
        "Bref résumé de votre sujet",
        "Canal de contact privilégié et fuseau horaire"
      ],
      subject: "[Demande Générale] Prise de contact avec CB Tec",
      body: "Bonjour l'équipe CB Tec,\n\n1. Nom / Organisation :\n2. Message :\n"
    }
  }
};
