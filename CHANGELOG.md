# Changelog

## [2026.12.11](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.10...2026.12.11) (2026-12-23)

### Dépendances

- ⬆️ Bump @types/node from 26.6.11 to 26.6.12 ([#2194](https://github.com/proconnect-gouv/hyyypertool/issues/2194)) ([feb3936](https://github.com/proconnect-gouv/hyyypertool/commit/feb39369402dfaea98f92c2748914d759123ac69))
- ⬆️ Bump @electric-sql/pglite from 0.6.2 to 0.6.3 ([#2193](https://github.com/proconnect-gouv/hyyypertool/issues/2193)) ([be00279](https://github.com/proconnect-gouv/hyyypertool/commit/be002791bbccffd0068376bf343d3001bf669e71))

## [2026.12.10](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.9...2026.12.10) (2026-12-22)

### Changements

- ajout de l'initiale au nom de l'operator

### Divers

- add changeset ([#2200](https://github.com/proconnect-gouv/hyyypertool/issues/2200)) ([f61d3c0](https://github.com/proconnect-gouv/hyyypertool/commit/f61d3c022a863b400a414533f6c7980ed293c83a))
- 🚸 sign Crisp replies with the last name initial in the Hyyypertool inbox ([#2198](https://github.com/proconnect-gouv/hyyypertool/issues/2198)) ([d8f2de4](https://github.com/proconnect-gouv/hyyypertool/commit/d8f2de4a112fa1c123984821d78f8a08e74ca507))

## [2026.12.9](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.8...2026.12.9) (2026-12-22)

### Changements

- ✨ Répare la couleur des titres MFA sur le dark mode et met à jour le vocabulaire MFA dans les templates email accessibles via "raccourcis"

### Ajouté

- ✨ Fix dark mode and update terminology ([#2188](https://github.com/proconnect-gouv/hyyypertool/issues/2188)) ([e4a0942](https://github.com/proconnect-gouv/hyyypertool/commit/e4a09420b2a07b37be12e79de6e90e126fbb3982))

### Dépendances

- ⬆️ Bump awalsh128/cache-apt-pkgs-action from v2.0.3 to v2.0.4 ([#2195](https://github.com/proconnect-gouv/hyyypertool/issues/2195)) ([b19fa22](https://github.com/proconnect-gouv/hyyypertool/commit/b19fa22734e5ae0a1949ce997a1729c38f566b51))
- ⬆️ Bump cypress from 16.5.0 to 16.5.1 ([#2196](https://github.com/proconnect-gouv/hyyypertool/issues/2196)) ([e2e9652](https://github.com/proconnect-gouv/hyyypertool/commit/e2e965268da72a57e2ddea65876ba95597709dbf))

## [2026.12.8](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.7...2026.12.8) (2026-12-18)

### Corrigé

- 🚑 Pin Node to exactly 26.15.1 for Scalingo ([65904da](https://github.com/proconnect-gouv/hyyypertool/commit/65904da35b9ba3aef8664b67358aa9213fd5df02))

## [2026.12.7](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.6...2026.12.7) (2026-12-18)

### Corrigé

- 🔒 Require Node ^26.15.1 to fix CVE-2026-143945 ([b203385](https://github.com/proconnect-gouv/hyyypertool/commit/b2033857963b6f1e6a7a7546f943c796c32a7ac5))

## [2026.12.6](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.5...2026.12.6) (2026-12-14)

### Changements

- ✨ La modale d'acceptation d'une modération propose « Aucun » pour retirer le type de vérification sélectionné
- 🐛 Les erreurs du serveur s'affichent à nouveau en notification sans remplacer le contenu de la page
- ⬆️ Passage à htmx 4 pour les interactions de l'interface (tri, pagination, confirmations, notifications d'erreur)

### Ajouté

- ✨ allow accepting a moderation without a verification type ([#2161](https://github.com/proconnect-gouv/hyyypertool/issues/2161)) ([c98b75c](https://github.com/proconnect-gouv/hyyypertool/commit/c98b75c231bcb354d97464d046d7697c9bfb6f86))

### Modifié

- ♻️ use buncept from npm ([#2152](https://github.com/proconnect-gouv/hyyypertool/issues/2152)) ([16060fd](https://github.com/proconnect-gouv/hyyypertool/commit/16060fdbb66bcbe3f2f66d00ba513f866848a801))

### Corrigé

- 🐛 load the htmx config before htmx itself ([#2177](https://github.com/proconnect-gouv/hyyypertool/issues/2177)) ([4881f22](https://github.com/proconnect-gouv/hyyypertool/commit/4881f22c559e1134f9443716cb91c82ee03a6595))

### Dépendances

- ⬆️ Bump buncept from 1.0.2 to 1.1.0 ([#2186](https://github.com/proconnect-gouv/hyyypertool/issues/2186)) ([d394ea2](https://github.com/proconnect-gouv/hyyypertool/commit/d394ea2dae67dfdc6cab3365544f1cb1b49f8844))
- ⬆️ Bump prettier from 3.10.2 to 3.10.3 ([#2185](https://github.com/proconnect-gouv/hyyypertool/issues/2185)) ([0d9a7a0](https://github.com/proconnect-gouv/hyyypertool/commit/0d9a7a03134c47829015cbf53d71eb22a1f42340))
- ⬆️ update htmx to 4 ([#2174](https://github.com/proconnect-gouv/hyyypertool/issues/2174)) ([bbcf6ff](https://github.com/proconnect-gouv/hyyypertool/commit/bbcf6ff11d7fec424aa2751fdcd0635b0443d5e4))
- ⬆️ Bump @sentry/conventions from 0.31.0 to 0.38.0 ([#2165](https://github.com/proconnect-gouv/hyyypertool/issues/2165)) ([0a76aa1](https://github.com/proconnect-gouv/hyyypertool/commit/0a76aa12dccd5f2606dc857e17154cf03c0ccc90))
- ⬆️ Bump cypress-io/github-action from v7.4.10 to v7.4.11 ([#2154](https://github.com/proconnect-gouv/hyyypertool/issues/2154)) ([d8a8485](https://github.com/proconnect-gouv/hyyypertool/commit/d8a8485e3e01c9d5a5d72deb1dbff0d3757af942))
- ⬆️ Bump tailwind-merge from 3.7.0 to 3.7.3 ([#2164](https://github.com/proconnect-gouv/hyyypertool/issues/2164)) ([336f4f4](https://github.com/proconnect-gouv/hyyypertool/commit/336f4f4976ff706518a04ff607a00cf8c1b5e842))
- ⬆️ Bump tailwind-variants from 4.0.1 to 4.1.0 ([#2169](https://github.com/proconnect-gouv/hyyypertool/issues/2169)) ([501ebc1](https://github.com/proconnect-gouv/hyyypertool/commit/501ebc114a27235e5aa9b93ae7785ab66e2769fa))
- ⬆️ Bump jose from 6.2.18 to 6.3.0 ([#2167](https://github.com/proconnect-gouv/hyyypertool/issues/2167)) ([28a32be](https://github.com/proconnect-gouv/hyyypertool/commit/28a32beca235e0235f68b1e56cc493069f05609e))
- ⬆️ Bump cypress from 16.4.0 to 16.5.0 ([#2166](https://github.com/proconnect-gouv/hyyypertool/issues/2166)) ([2199612](https://github.com/proconnect-gouv/hyyypertool/commit/2199612c3de6e427f1b168e63d7964f4f057bd8d))
- ⬆️ Bump hono ([#2155](https://github.com/proconnect-gouv/hyyypertool/issues/2155)) ([62d3355](https://github.com/proconnect-gouv/hyyypertool/commit/62d3355dfc347ec1feeedfa1f894f92c6322ca3b))
- ⬆️ Bump oxc-parser from 0.157.0 to 0.162.0 ([#2158](https://github.com/proconnect-gouv/hyyypertool/issues/2158)) ([2e0b4ee](https://github.com/proconnect-gouv/hyyypertool/commit/2e0b4eea7529656ae63ef0aaff0002e08aa2be14))
- ⬆️ Bump awalsh128/cache-apt-pkgs-action from v1.6.3 to v2.0.3 ([#2160](https://github.com/proconnect-gouv/hyyypertool/issues/2160)) ([75075fe](https://github.com/proconnect-gouv/hyyypertool/commit/75075fe0a7b15f93bf217b71fa39918723325ab4))
- ⬆️ Bump @electric-sql/pglite from 0.5.17 to 0.6.2 ([#2156](https://github.com/proconnect-gouv/hyyypertool/issues/2156)) ([ae863e7](https://github.com/proconnect-gouv/hyyypertool/commit/ae863e74ef5ee334658a698ed5643cbb86efb747))
- ⬆️ Bump node from v26.14.0 to v26.15.0 ([#2157](https://github.com/proconnect-gouv/hyyypertool/issues/2157)) ([9185744](https://github.com/proconnect-gouv/hyyypertool/commit/918574402fb77424fdad8bd8efb64eee90772c89))
- ⬆️ Bump prettier from 3.9.10 to 3.10.2 ([#2159](https://github.com/proconnect-gouv/hyyypertool/issues/2159)) ([6620563](https://github.com/proconnect-gouv/hyyypertool/commit/662056311b24f0c0d697459a89c60d238d42ede1))

### Documentation

- 📝 say which test covers what a route renders ([#2179](https://github.com/proconnect-gouv/hyyypertool/issues/2179)) ([4d006a6](https://github.com/proconnect-gouv/hyyypertool/commit/4d006a6b2a19785b495c097cb0b25de1196d44bc))
- 📝 document the htmx 4 conventions ([#2176](https://github.com/proconnect-gouv/hyyypertool/issues/2176)) ([0011ec3](https://github.com/proconnect-gouv/hyyypertool/commit/0011ec3a41fa428422403c5fce206ed57af74340))

### CI/CD

- 👷 keep the feature-test failure screenshots for a week ([#2187](https://github.com/proconnect-gouv/hyyypertool/issues/2187)) ([a91ca24](https://github.com/proconnect-gouv/hyyypertool/commit/a91ca24f21e8f012839666ed46cc0057b3df2aad))

## [2026.12.5](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.4...2026.12.5) (2026-12-10)

### Changements

- ✨ Le formulaire de réponse Crisp d'une modération propose un bouton « ⚡ Raccourci » pour insérer l'un des trois messages types les plus utilisés (2FA, précision du besoin)

### Ajouté

- ✨ Add shortcuts to Crisp email templates in Hyyypertool ([#2141](https://github.com/proconnect-gouv/hyyypertool/issues/2141)) ([c884e80](https://github.com/proconnect-gouv/hyyypertool/commit/c884e80a863dad7b6d23ea7914f87e1769e12e5b))

### Modifié

- ♻️ mount every island from its own file ([#2147](https://github.com/proconnect-gouv/hyyypertool/issues/2147)) ([0d9c8e0](https://github.com/proconnect-gouv/hyyypertool/commit/0d9c8e0b9f873ac910b52864fa2abaa3535e8ed8))

### Corrigé

- 🐛 serve hono to the browser in production ([#2151](https://github.com/proconnect-gouv/hyyypertool/issues/2151)) ([b2590cd](https://github.com/proconnect-gouv/hyyypertool/commit/b2590cd78de29e6464eac218fb2db530c7d6a044))
- 🔒️ enforce a script content security policy ([#2148](https://github.com/proconnect-gouv/hyyypertool/issues/2148)) ([5b57361](https://github.com/proconnect-gouv/hyyypertool/commit/5b57361f0dd490e7d78452e537bc1f1df4b6acfb))

### Dépendances

- ⬆️ Bump hono from 4.13.20 to 5.0.0 ([#2144](https://github.com/proconnect-gouv/hyyypertool/issues/2144)) ([316911a](https://github.com/proconnect-gouv/hyyypertool/commit/316911ade29ae7a68a5633c2c2ff4b04fa76d453))

## [2026.12.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.3...2026.12.4) (2026-12-08)

### Changements

- 💄 Le « Journal d’activité » passe en dernière position du menu principal
- ✨ Après connexion, Hyyypertool ouvre la page demandée au lieu de la liste des modérations
- ✨ L’adresse `/u/` suivie d’un email ouvre directement la fiche de l’utilisateur, ou la recherche si l’email est inconnu

### Ajouté

- ✨ return to the asked page after login ([#2142](https://github.com/proconnect-gouv/hyyypertool/issues/2142)) ([f18872a](https://github.com/proconnect-gouv/hyyypertool/commit/f18872a6d2eb48a9d712b086d07b4159771de92e))
- ✨ open a user from their email at /u/:email ([#2143](https://github.com/proconnect-gouv/hyyypertool/issues/2143)) ([8e43f57](https://github.com/proconnect-gouv/hyyypertool/commit/8e43f5794bf043e2fc7e60dc7e8f27f6a50bf81f))

### Dépendances

- ⬆️ Lock file maintenance ([#2114](https://github.com/proconnect-gouv/hyyypertool/issues/2114)) ([505382b](https://github.com/proconnect-gouv/hyyypertool/commit/505382b4c8b61a8b3efa38a8970de0d978b09344))
- ⬆️ Bump actions/setup-node from v7.1.0 to v7.2.0 ([#2137](https://github.com/proconnect-gouv/hyyypertool/issues/2137)) ([f7eb454](https://github.com/proconnect-gouv/hyyypertool/commit/f7eb454b4dc17681ff3f6ae98848d23c794ffb51))
- ⬆️ Bump proconnect-gouv/release-action from v1.3.0 to v1.3.2 ([#2136](https://github.com/proconnect-gouv/hyyypertool/issues/2136)) ([2aa34d5](https://github.com/proconnect-gouv/hyyypertool/commit/2aa34d5798e94b7ed4ca0a208effdfe6fde187ca))
- ⬆️ Bump cypress from 16.3.0 to 16.4.0 ([#2138](https://github.com/proconnect-gouv/hyyypertool/issues/2138)) ([057181e](https://github.com/proconnect-gouv/hyyypertool/commit/057181e54b489cee497026db1d5eff373648b6b9))
- ⬆️ Bump node from v26.13.1 to v26.14.0 ([#2139](https://github.com/proconnect-gouv/hyyypertool/issues/2139)) ([67167d0](https://github.com/proconnect-gouv/hyyypertool/commit/67167d04afdda0204f1594b608392f758a076fb6))

## [2026.12.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.2...2026.12.3) (2026-12-04)

### Changements

- 💄 Les filtres de la liste des modérations suivent tous la même règle : en bleu avec un œil quand les demandes sont affichées, en gris avec un œil barré quand elles sont cachées
- 💄 Les filtres de la liste des modérations affichent de nouveau « Voir les … » ou « Cacher les … » dans leur libellé
- 💄 La liste des modérations affiche d'abord les filtres rapides ; la recherche avancée, l'email, le SIRET, la date et le modérateur passent sous « Plus de filtres »

### Modifié

- 💄 move Journal d’activité to the end of the main nav ([#2134](https://github.com/proconnect-gouv/hyyypertool/issues/2134)) ([e6f443d](https://github.com/proconnect-gouv/hyyypertool/commit/e6f443dd76ce785b33cb0358fdd522213ab0e4b3))
- 💄 fold rarely used moderation filters under Plus de filtres ([#2133](https://github.com/proconnect-gouv/hyyypertool/issues/2133)) ([cf9f034](https://github.com/proconnect-gouv/hyyypertool/commit/cf9f03411021b885db8997489c94cf9fb04a5861))
- 💄 show Cacher and Voir in moderation filter tags ([#2132](https://github.com/proconnect-gouv/hyyypertool/issues/2132)) ([233b0dc](https://github.com/proconnect-gouv/hyyypertool/commit/233b0dc9942b80a98c7dd2bb6314b0b7307b0b53))
- 💄 show every moderation filter tag's state the same way ([#2130](https://github.com/proconnect-gouv/hyyypertool/issues/2130)) ([fd69070](https://github.com/proconnect-gouv/hyyypertool/commit/fd6907068ee02299f5083253a6458587ebb510e2))

## [2026.12.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.1...2026.12.2) (2026-12-04)

### Changements

- ✨ La liste des modérations cache par défaut les demandes faites avec une adresse email des principaux fournisseurs gratuits (Gmail, Orange, Wanadoo…) ; le bouton « Voir les emails gratuits » les réaffiche et la recherche `domain:free` n'affiche qu'elles
- ✨ La liste des modérations cache par défaut les demandes des organisations privées ; le bouton « Voir les organisations privées » les réaffiche
- ⬆️ Les adresses Yopmail, AOL, Proton et 39 autres fournisseurs gratuits sont aussi cachées par défaut de la liste des modérations

### Ajouté

- ✨ hide moderations of private organizations by default ([#2127](https://github.com/proconnect-gouv/hyyypertool/issues/2127)) ([e499708](https://github.com/proconnect-gouv/hyyypertool/commit/e4997081224c9f9623d1cb59df28a59bfca17986))
- ✨ hide moderations from free email providers by default ([#2125](https://github.com/proconnect-gouv/hyyypertool/issues/2125)) ([29e1c32](https://github.com/proconnect-gouv/hyyypertool/commit/29e1c3247ebecebc825158adc677160d96b30942))

### Modifié

- ♻️ seed public service organizations from the Annuaire des entreprises ([#2128](https://github.com/proconnect-gouv/hyyypertool/issues/2128)) ([8df3eb6](https://github.com/proconnect-gouv/hyyypertool/commit/8df3eb6d85b258a8ecd4f4d38b274d9a6f684f84))

### Dépendances

- ⬆️ bump proconnect.core to 1.1.3 ([#2129](https://github.com/proconnect-gouv/hyyypertool/issues/2129)) ([a94af03](https://github.com/proconnect-gouv/hyyypertool/commit/a94af03dc6e0db6f0d26583649302fe054bda9b1))

## [2026.12.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.12.0...2026.12.1) (2026-12-03)

### Changements

- 💄 Les demandes de confirmation (supprimer un domaine, désactiver un membre, réinitialiser un mot de passe…) s'affichent dans une fenêtre du site : « Annuler » est sélectionné par défaut et la touche Échap annule.
- ✨ Sous le nom d'une organisation, la fiche, la modération et l'aperçu d'ajout indiquent s'il s'agit d'une administration, du siège ou d'un établissement secondaire, son SIREN (lien vers l'annuaire des entreprises) et son état, avec le nombre d'autres établissements du même SIREN déjà dans ProConnect ; une recherche par SIREN liste exactement ses établissements

### Ajouté

- ✨ show an organization's siren line and its known establishments ([#2122](https://github.com/proconnect-gouv/hyyypertool/issues/2122)) ([9891e00](https://github.com/proconnect-gouv/hyyypertool/commit/9891e002634cb330ae1ddcc97a409f54c1a882d7))

### Modifié

- 💄 ask hx-confirm questions in a native dialog ([#2120](https://github.com/proconnect-gouv/hyyypertool/issues/2120)) ([b47e4ec](https://github.com/proconnect-gouv/hyyypertool/commit/b47e4ec6a5507ff9ac47ab0cbc047b2190f7b279))

### Corrigé

- 🐛 count only an organization's other establishments ([#2123](https://github.com/proconnect-gouv/hyyypertool/issues/2123)) ([fc7ee31](https://github.com/proconnect-gouv/hyyypertool/commit/fc7ee312fde5e1833f7e0698aa37c33171f2162c))

### Divers

- ✅ read route test html through a parsed document ([#2124](https://github.com/proconnect-gouv/hyyypertool/issues/2124)) ([4867df7](https://github.com/proconnect-gouv/hyyypertool/commit/4867df724949d9b68b58b67048ff8c7202f121fc))

## [2026.12.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.11.8...2026.12.0) (2026-12-03)

### Changements

- 🐛 La recherche des modérations garde ses filtres : cocher une case ne retire plus un service choisi ni l'exclusion « sans service », un texte entre guillemets est bien trouvé, et un filtre répété (is:pending is:accepted) cumule les résultats. Saisir un email, un SIRET ou un modérateur retire désormais tout filtre de statut.

### Ajouté

- ✨ filter moderations on public service organizations ([#2116](https://github.com/proconnect-gouv/hyyypertool/issues/2116)) ([4c33370](https://github.com/proconnect-gouv/hyyypertool/commit/4c33370e8018bd451a00fe568b11c760d730c5fc))

### Modifié

- ⚡ shard feature tests five ways ([#2117](https://github.com/proconnect-gouv/hyyypertool/issues/2117)) ([ffab0d0](https://github.com/proconnect-gouv/hyyypertool/commit/ffab0d01acbc9d2ecb0de34c98fbff40b3f92022))
- ♻️ install buncept's page code when the browser is created ([#2103](https://github.com/proconnect-gouv/hyyypertool/issues/2103)) ([5fbea40](https://github.com/proconnect-gouv/hyyypertool/commit/5fbea40761fca76c91f524868f68f1c15d303867))
- ♻️ type the boundary between buncept and the page ([#2102](https://github.com/proconnect-gouv/hyyypertool/issues/2102)) ([97313f3](https://github.com/proconnect-gouv/hyyypertool/commit/97313f3ce492e8d31b265181e48e4edf6d9e004c))
- ♻️ split buncept by where its code runs ([#2100](https://github.com/proconnect-gouv/hyyypertool/issues/2100)) ([a47a30e](https://github.com/proconnect-gouv/hyyypertool/commit/a47a30e037560bb503020b49104d679daa519403))

### Corrigé

- 🐛 keep every moderation filter when the search is rewritten ([#2119](https://github.com/proconnect-gouv/hyyypertool/issues/2119)) ([1cdb77d](https://github.com/proconnect-gouv/hyyypertool/commit/1cdb77dc3047d5299e7b35076ae4b1ec59c2760d))
- 🐛 greet Hyyypertool from the welcome page, not the HyyyperDay ([#2118](https://github.com/proconnect-gouv/hyyypertool/issues/2118)) ([aca6051](https://github.com/proconnect-gouv/hyyypertool/commit/aca60513eae467f7ff5a4e65b9fbfe899d385422))
- 🐛 skip the sunlight frame while the title has no size ([#2113](https://github.com/proconnect-gouv/hyyypertool/issues/2113)) ([94edb1b](https://github.com/proconnect-gouv/hyyypertool/commit/94edb1b2e9f0d39821d2724a4bf6e9eee2d99041))

### Supprimé

- 🔥 drop buncept's fill and check retry loops ([#2105](https://github.com/proconnect-gouv/hyyypertool/issues/2105)) ([6542485](https://github.com/proconnect-gouv/hyyypertool/commit/65424850187187e045af67e148b49d531e359277))

### Dépendances

- ⬆️ bump proconnect.identite to 16.0.0 and its runtime to 0.6.0 ([#2052](https://github.com/proconnect-gouv/hyyypertool/issues/2052)) ([1417dfd](https://github.com/proconnect-gouv/hyyypertool/commit/1417dfd912a6a9b360cdcae0113b127f30f3928b))
- ⬆️ Bump bun from 1.4.4 to 1.4.5 ([#2106](https://github.com/proconnect-gouv/hyyypertool/issues/2106)) ([02b1eba](https://github.com/proconnect-gouv/hyyypertool/commit/02b1eba2993092b1336b63a9fab71e1c7d60f126))
- ⬆️ Bump @electric-sql/pglite from 0.5.16 to 0.5.17 ([#2109](https://github.com/proconnect-gouv/hyyypertool/issues/2109)) ([f046ece](https://github.com/proconnect-gouv/hyyypertool/commit/f046eced33d932ed2ff8e4cb21cc8392468ee936))
- ⬆️ Bump jose from 6.2.17 to 6.2.18 ([#2112](https://github.com/proconnect-gouv/hyyypertool/issues/2112)) ([60ed810](https://github.com/proconnect-gouv/hyyypertool/commit/60ed810558ed00c236935e59c93a0dbae1ff5b23))
- ⬆️ Bump @hono/node-server from 2.1.8 to 2.1.11 ([#2110](https://github.com/proconnect-gouv/hyyypertool/issues/2110)) ([3d87dc1](https://github.com/proconnect-gouv/hyyypertool/commit/3d87dc1606ddfe810aa229e522b5c8941b183a08))
- ⬆️ Bump hono from 4.13.18 to 4.13.20 ([#2111](https://github.com/proconnect-gouv/hyyypertool/issues/2111)) ([31a2a1a](https://github.com/proconnect-gouv/hyyypertool/commit/31a2a1a776b6daab0aad70a9a11f4b7b6ac703ce))
- ⬆️ Bump node from v26.13.0 to v26.13.1 ([#2107](https://github.com/proconnect-gouv/hyyypertool/issues/2107)) ([563e249](https://github.com/proconnect-gouv/hyyypertool/commit/563e249aaaba7c788bcef50bf6e5767c4ba44026))
- ⬆️ Bump cypress from 16.2.1 to 16.3.0 ([#2108](https://github.com/proconnect-gouv/hyyypertool/issues/2108)) ([b9e7e0d](https://github.com/proconnect-gouv/hyyypertool/commit/b9e7e0daf14fe796e338a2ce4aaadc0bec60b755))

## [2026.11.8](https://github.com/proconnect-gouv/hyyypertool/compare/2026.11.7...2026.11.8) (2026-11-26)

### Ajouté

- ✨ resolve the Crisp conversation from the moderation exchange ([#2098](https://github.com/proconnect-gouv/hyyypertool/issues/2098)) ([7b3b8dc](https://github.com/proconnect-gouv/hyyypertool/commit/7b3b8dce04c94c733984672462c25d90cc868670))

### Modifié

- ♻️ build the menu from compound components ([#2094](https://github.com/proconnect-gouv/hyyypertool/issues/2094)) ([acd717b](https://github.com/proconnect-gouv/hyyypertool/commit/acd717b82d644b57dc17ecacfafc6059214549db))
- 🔧 let islands render the ui templates written for hono ([#2099](https://github.com/proconnect-gouv/hyyypertool/issues/2099)) ([59e19ed](https://github.com/proconnect-gouv/hyyypertool/commit/59e19ed5d576c60f14021aafbbd79207bf7b910b))

### Corrigé

- 🐛 let moderators open the member menu on a user's organizations ([#2096](https://github.com/proconnect-gouv/hyyypertool/issues/2096)) ([8cabdfd](https://github.com/proconnect-gouv/hyyypertool/commit/8cabdfdee25c3ef88844da097b5f0468a23840a8))

### Divers

- ✅ fail a feature click on a covered element ([#2095](https://github.com/proconnect-gouv/hyyypertool/issues/2095)) ([60d0055](https://github.com/proconnect-gouv/hyyypertool/commit/60d00550c4b5c722534759f129311f8a321fe1ee))

## [2026.11.7](https://github.com/proconnect-gouv/hyyypertool/compare/2026.11.6...2026.11.7) (2026-11-25)

### Changements

- ✨ La page utilisateur indique si les mots de secours sont configurés, avec leur date de création
- 🐛 La validation d'une modération avec un ancien ticket Zammad crée une nouvelle conversation Crisp au lieu d'écrire dans un ticket inexistant
- 🐛 Le pseudo Crisp d'un modérateur sans nom de famille n'affiche plus « undefined. »
- 💄 L'encart « Afficher plus de messages » n'affiche plus les identifiants JSON bruts de la conversation Crisp
- 🐛 Rétablit le lien accessible des échanges Crisp et corrige les identifiants espacés
- ✨ Chargement des échanges Crisp par lots de 10 messages, avec l'affichage des notes internes et des fichiers
- 💄 Le titre des échanges Crisp reste en haut de l'écran pendant la lecture, pour pouvoir les replier à tout moment
- ✨ Réponse dans les échanges Crisp depuis la fiche de modération, avec un choix entre message et note privée et un brouillon conservé lors des rechargements
- ✨ Les messages internes des échanges Crisp sont identifiés comme messages du système
- 💄 afficher les messages système avec un style distinct dans les échanges Crisp
- 💄 center Crisp conversation images

Images in Crisp conversation bubbles are now centered by default.

### Ajouté

- ✨ label internal Crisp system messages ([#2091](https://github.com/proconnect-gouv/hyyypertool/issues/2091)) ([45437a5](https://github.com/proconnect-gouv/hyyypertool/commit/45437a5ff75a86500289065f2f5b87f1436e67f8))
- ✨ reply in Crisp conversations from the moderation page ([#2090](https://github.com/proconnect-gouv/hyyypertool/issues/2090)) ([8509da8](https://github.com/proconnect-gouv/hyyypertool/commit/8509da8c2ff65b7d6e0dff675f4ffbb9021b76af))
- ✨ charger les messages Crisp par lots de 10 ([#2088](https://github.com/proconnect-gouv/hyyypertool/issues/2088)) ([ffb61ea](https://github.com/proconnect-gouv/hyyypertool/commit/ffb61eab1ed5b303c14bc83e0e3c4a2cb73ce099))

### Modifié

- 💄 center Crisp conversation images ([#2093](https://github.com/proconnect-gouv/hyyypertool/issues/2093)) ([6f9af7c](https://github.com/proconnect-gouv/hyyypertool/commit/6f9af7cb13c4f1df3877e9aa5fafccd568b3d5c9))
- 💄 render Crisp system messages distinctly ([#2092](https://github.com/proconnect-gouv/hyyypertool/issues/2092)) ([81d8e79](https://github.com/proconnect-gouv/hyyypertool/commit/81d8e799e83a483757c1b64ef1459a042821b3af))
- ♻️ tidy the Crisp message view ([#2086](https://github.com/proconnect-gouv/hyyypertool/issues/2086)) ([6608b91](https://github.com/proconnect-gouv/hyyypertool/commit/6608b91b3e523602dfc9ef50e5cd24bc2904d03a))
- ♻️ keep the Crisp fake on the fallback path ([#2087](https://github.com/proconnect-gouv/hyyypertool/issues/2087)) ([15ad59e](https://github.com/proconnect-gouv/hyyypertool/commit/15ad59ed9b3e26b882b3453ba1ce2feb02510fc7))
- ♻️ type the shared Crisp testing client ([#2084](https://github.com/proconnect-gouv/hyyypertool/issues/2084)) ([3bbc372](https://github.com/proconnect-gouv/hyyypertool/commit/3bbc372bd1b05358bec0a36c59b46b721fce65eb))
- ♻️ share one Crisp inbox URL builder ([#2083](https://github.com/proconnect-gouv/hyyypertool/issues/2083)) ([0cd86ff](https://github.com/proconnect-gouv/hyyypertool/commit/0cd86ff84ab10020a3cadef6fecc0f2e09bdc9b9))
- ♻️ parse the moderation ticket id once before notifying through crisp ([#2080](https://github.com/proconnect-gouv/hyyypertool/issues/2080)) ([1716173](https://github.com/proconnect-gouv/hyyypertool/commit/17161739f7b72f0718bf7ba025b6cb3038e7925b))
- ♻️ load the moderation's crisp conversation without exceptions for missing tickets ([#2079](https://github.com/proconnect-gouv/hyyypertool/issues/2079)) ([516bb31](https://github.com/proconnect-gouv/hyyypertool/commit/516bb31e93a0766a97fcf614e9f944623bfc0186))
- ♻️ parse crisp errors and config at the adapter boundary ([#2078](https://github.com/proconnect-gouv/hyyypertool/issues/2078)) ([71c0ef7](https://github.com/proconnect-gouv/hyyypertool/commit/71c0ef79a42c664d88633e3895474b678f738d28))

### Corrigé

- 🐛 restore the Crisp exchange accessibility link and trimmed ticket id ([#2082](https://github.com/proconnect-gouv/hyyypertool/issues/2082)) ([978ba46](https://github.com/proconnect-gouv/hyyypertool/commit/978ba46ca1f56775bb83754f3ee27b4c875dd8f2))
- 🐛 start a new crisp conversation when validating a legacy ticket ([#2077](https://github.com/proconnect-gouv/hyyypertool/issues/2077)) ([0016271](https://github.com/proconnect-gouv/hyyypertool/commit/00162719d8d273a2421e61205316236dd1923a37))

### Supprimé

- 🔥 drop unused Crisp exports ([#2085](https://github.com/proconnect-gouv/hyyypertool/issues/2085)) ([2f4ef6f](https://github.com/proconnect-gouv/hyyypertool/commit/2f4ef6fbc82a1659b9533f47f891c5d26c71f9a8))

## [2026.11.6](https://github.com/proconnect-gouv/hyyypertool/compare/2026.11.5...2026.11.6) (2026-11-23)

### Changements

- 🐛 Les espaces autour des domaines et emails ajoutés sont supprimés

### Ajouté

- ✨ Display recovery words status on user page ([#2074](https://github.com/proconnect-gouv/hyyypertool/issues/2074)) ([f29665e](https://github.com/proconnect-gouv/hyyypertool/commit/f29665ed6901bed03b3bc62c8dc6f1855fcb23e4))

### Corrigé

- 🐛 trim whitespace from add-domain inputs ([#2075](https://github.com/proconnect-gouv/hyyypertool/issues/2075)) ([439cedc](https://github.com/proconnect-gouv/hyyypertool/commit/439cedc6932d3b36b4da62d62ac004931312af30))

### Dépendances

- ⬆️ Bump jose from 6.2.15 to 6.2.17 ([#2072](https://github.com/proconnect-gouv/hyyypertool/issues/2072)) ([426d07d](https://github.com/proconnect-gouv/hyyypertool/commit/426d07d4a12406c700d3a91c55a690883e05a16e))
- ⬆️ Bump cypress-io/github-action from v7.4.9 to v7.4.10 ([#2069](https://github.com/proconnect-gouv/hyyypertool/issues/2069)) ([39aaf0b](https://github.com/proconnect-gouv/hyyypertool/commit/39aaf0b0dde93195ad06cb6ac411a0d9c48a38d7))
- ⬆️ Bump @tsconfig/strictest from 2.0.8 to 2.0.9 ([#2068](https://github.com/proconnect-gouv/hyyypertool/issues/2068)) ([c5922fb](https://github.com/proconnect-gouv/hyyypertool/commit/c5922fb8806cd5917ff75fc995296e5263707ada))
- ⬆️ Bump @hono/node-server from 2.1.6 to 2.1.8 ([#2066](https://github.com/proconnect-gouv/hyyypertool/issues/2066)) ([137fd7a](https://github.com/proconnect-gouv/hyyypertool/commit/137fd7af0b5cc5216326091e4bc92e365562f1c8))
- ⬆️ Bump @electric-sql/pglite from 0.5.15 to 0.5.16 ([#2065](https://github.com/proconnect-gouv/hyyypertool/issues/2065)) ([850f35f](https://github.com/proconnect-gouv/hyyypertool/commit/850f35fcb49d016efdec7bcaf2288c83a19b95ee))
- ⬆️ Bump @tsconfig/bun from 1.0.11 to 1.0.12 ([#2067](https://github.com/proconnect-gouv/hyyypertool/issues/2067)) ([38d2d05](https://github.com/proconnect-gouv/hyyypertool/commit/38d2d052dc2dd310a1df8474ae595d1c4c44bbb1))
- ⬆️ Bump dotenv from 18.0.9 to 18.0.10 ([#2070](https://github.com/proconnect-gouv/hyyypertool/issues/2070)) ([6c99522](https://github.com/proconnect-gouv/hyyypertool/commit/6c99522d9b6373ae091ac143945ddccc8ca17cb8))
- ⬆️ Bump hono from 4.13.16 to 4.13.18 ([#2071](https://github.com/proconnect-gouv/hyyypertool/issues/2071)) ([a84e65c](https://github.com/proconnect-gouv/hyyypertool/commit/a84e65c3df1c7fa0870d7d2ff266b66a7119e7eb))

## [2026.11.5](https://github.com/proconnect-gouv/hyyypertool/compare/2026.11.4...2026.11.5) (2026-11-17)

### Changements

- ✨ La page d'accueil projette une ombre arc-en-ciel du titre qui suit la souris ou l'inclinaison du téléphone
- 🌙 La page d'accueil propose la bascule du mode nuit, comme le reste de l'outil

### Ajouté

- ✨ cast a rainbow shadow behind next tuesday's hyyyperday ([#2061](https://github.com/proconnect-gouv/hyyypertool/issues/2061)) ([cd485fc](https://github.com/proconnect-gouv/hyyypertool/commit/cd485fce5c0dd2776ed62bb23901c9be28a8e90a))
- ✨ show the theme switch on the welcome page ([#2063](https://github.com/proconnect-gouv/hyyypertool/issues/2063)) ([47a63b9](https://github.com/proconnect-gouv/hyyypertool/commit/47a63b929d34584749f870130f6f7dfbd468d928))

### Modifié

- 🔧 start, migrate and seed the databases on bun run dev when none is running ([#2062](https://github.com/proconnect-gouv/hyyypertool/issues/2062)) ([c173373](https://github.com/proconnect-gouv/hyyypertool/commit/c173373d7a19880740e8a1c01f22725fe2a127d5))

## [2026.11.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.11.3...2026.11.4) (2026-11-17)

### Changements

- ♿️ Les menus déroulants utilisent le menu natif du navigateur : ils se ferment avec Échap ou un clic ailleurs, et les lecteurs d'écran peuvent les lire
- 🚸 « Marquer la modération comme traité » affiche le retour automatique annulable, comme la validation et le refus
- ✨ La page d'accueil change de tenue selon la date : bonnet de Noël en décembre, feu d'artifice tricolore en juillet
- ✨ La page d'accueil annonce l'arrivée des HyyyperDays : le « tool » tombe et laisse place à un nouveau HyyyperDay

### Ajouté

- ✨ announce hyyyperdays with a falling tool ([#2060](https://github.com/proconnect-gouv/hyyypertool/issues/2060)) ([a766d61](https://github.com/proconnect-gouv/hyyypertool/commit/a766d61feea5cdc61ad70dc0eef37a7fa006c38a))
- ✨ pick the welcome title from a dated hyyyperday ([#2059](https://github.com/proconnect-gouv/hyyypertool/issues/2059)) ([61d2b0c](https://github.com/proconnect-gouv/hyyypertool/commit/61d2b0c1d48fc7299b57d22a0f8a32d0a1b3ae43))

### Supprimé

- 🔥 remove hyperscript ([#2057](https://github.com/proconnect-gouv/hyyypertool/issues/2057)) ([baf7f8b](https://github.com/proconnect-gouv/hyyypertool/commit/baf7f8bf5597f897a03158da6bab3cbe6278a703))

### Divers

- 🚸 show the auto-return callout after marking a duplicate as processed ([#2056](https://github.com/proconnect-gouv/hyyypertool/issues/2056)) ([6e8aacb](https://github.com/proconnect-gouv/hyyypertool/commit/6e8aacb1d4323e2f7dbd116e0d4d7519466d4aff))
- ♿️ open dropdown menus with the native popover ([#2055](https://github.com/proconnect-gouv/hyyypertool/issues/2055)) ([13e2e36](https://github.com/proconnect-gouv/hyyypertool/commit/13e2e3653051f909b0147eba959aa1e4537e636f))

## [2026.11.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.11.2...2026.11.3) (2026-11-13)

### Changements

- ✨ Les membres d'une organisation ont leur propre page (« Voir tous les membres → ») : recherche par nom, prénom ou email, tri par colonne, et actions groupées sur les membres sélectionnés (type de vérification, interne/externe, retrait de l'organisation)

### Ajouté

- ✨ export an organization's members as CSV ([#2054](https://github.com/proconnect-gouv/hyyypertool/issues/2054)) ([7e3ec0a](https://github.com/proconnect-gouv/hyyypertool/commit/7e3ec0ad6a90f6d9337cdbcdab26fe4708406515))
- ✨ give organization members their own page with search, sort and batch actions ([#2050](https://github.com/proconnect-gouv/hyyypertool/issues/2050)) ([46a59ba](https://github.com/proconnect-gouv/hyyypertool/commit/46a59ba8edfbb075dcde15e8d28f6fc5d1d1e841))

### Dépendances

- ⬆️ bump proconnect.identite.database to 2.1.0 ([#2051](https://github.com/proconnect-gouv/hyyypertool/issues/2051)) ([bfae360](https://github.com/proconnect-gouv/hyyypertool/commit/bfae360ecd5f22eaaf1ae0ad981f801cbe06e88e))

### Divers

- 🚸 page the members page by 50 and drop bulk selection from its embeds ([#2053](https://github.com/proconnect-gouv/hyyypertool/issues/2053)) ([ba4ea8b](https://github.com/proconnect-gouv/hyyypertool/commit/ba4ea8bdd9a3d6cd7b7c8194d2b8862a3eb4688e))
- 🔇 mask config secrets in the debug log ([#2049](https://github.com/proconnect-gouv/hyyypertool/issues/2049)) ([c167c99](https://github.com/proconnect-gouv/hyyypertool/commit/c167c999dfde6d40100ba989606ab1c3f312f273))
- 🔇 stop reporting not found errors to sentry ([#2047](https://github.com/proconnect-gouv/hyyypertool/issues/2047)) ([9f6024d](https://github.com/proconnect-gouv/hyyypertool/commit/9f6024dc16993716d34d00c77f427e1d38086216))

## [2026.11.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.11.1...2026.11.2) (2026-11-10)

### Changements

- ✨ La suppression d'un compte par un modérateur apparaît désormais dans l'historique d'activité
- ✨ La dissociation de l'identité FranceConnect d'un compte par un modérateur apparaît désormais dans l'historique d'activité
- ✨ Les modifications d'un membre par un modérateur (type de vérification, interne ou externe) apparaissent désormais dans l'historique d'activité
- ✨ Le retrait d'un membre d'une organisation par un modérateur (directement ou en réouvrant une modération) apparaît désormais dans l'historique d'activité
- ✨ La réinitialisation de la validation en deux étapes par un modérateur apparaît désormais dans l'historique d'activité

### Modifié

- ♻️ prove the hyyyper user once for every protected route ([#2042](https://github.com/proconnect-gouv/hyyypertool/issues/2042)) ([5fae2af](https://github.com/proconnect-gouv/hyyypertool/commit/5fae2af4871acb541b99dae97df11db1c3fb4a01))
- ♻️ type userinfo as missing until authorized proves it ([#2041](https://github.com/proconnect-gouv/hyyypertool/issues/2041)) ([ca6d3ed](https://github.com/proconnect-gouv/hyyypertool/commit/ca6d3ed7520707903baa4654105a9e6a9881426e))
- ♻️ disconnect FranceConnect through the identite runtime ([#2040](https://github.com/proconnect-gouv/hyyypertool/issues/2040)) ([b2d1f60](https://github.com/proconnect-gouv/hyyypertool/commit/b2d1f606a781e6031e66bc186ce8ce3975240411))
- ♻️ remove memberships through the identite runtime ([#2039](https://github.com/proconnect-gouv/hyyypertool/issues/2039)) ([3b62125](https://github.com/proconnect-gouv/hyyypertool/commit/3b621256dd639492f703d425c8f4d546fbea3c4f))
- ♻️ update memberships through the identite runtime ([#2038](https://github.com/proconnect-gouv/hyyypertool/issues/2038)) ([973b0cf](https://github.com/proconnect-gouv/hyyypertool/commit/973b0cf7613e1abbcaad2c29c6ba3cc502f21d8b))
- ♻️ reset MFA through the identite runtime ([#2037](https://github.com/proconnect-gouv/hyyypertool/issues/2037)) ([3dd58ad](https://github.com/proconnect-gouv/hyyypertool/commit/3dd58ad416c56cb1cca2f697a52636a4bf5975bc))
- ♻️ share the identite runtime through a middleware ([#2036](https://github.com/proconnect-gouv/hyyypertool/issues/2036)) ([d28360d](https://github.com/proconnect-gouv/hyyypertool/commit/d28360d6fe3d44aabaecb818555771824b4baee6))
- ♻️ delete users through the identite runtime ([#2034](https://github.com/proconnect-gouv/hyyypertool/issues/2034)) ([ada1446](https://github.com/proconnect-gouv/hyyypertool/commit/ada144631fb2858ea9cf269db714362be46cdb57))

### Corrigé

- 🐛 show the server error message in htmx notifications ([#2046](https://github.com/proconnect-gouv/hyyypertool/issues/2046)) ([09638a0](https://github.com/proconnect-gouv/hyyypertool/commit/09638a0a7149da3da26b72dfbcc30b8971dfd17f))
- 🐛 fall back to the email when the crisp nickname is empty ([#2044](https://github.com/proconnect-gouv/hyyypertool/issues/2044)) ([f5f10a7](https://github.com/proconnect-gouv/hyyypertool/commit/f5f10a78609a9b2b07568b3ffdc7008f8f22e26d))

## [2026.11.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.11.0...2026.11.1) (2026-11-09)

### Modifié

- 🔧 replace dependabot with the shared renovate config ([#1994](https://github.com/proconnect-gouv/hyyypertool/issues/1994)) ([96f7b65](https://github.com/proconnect-gouv/hyyypertool/commit/96f7b65a97abf5dc7c5542486dde2f0f384cc366))

### Dépendances

- ⬆️ Bump @proconnect-gouv/proconnect.annuaire_entreprises from 3.0.7 to 3.0.8 ([#2032](https://github.com/proconnect-gouv/hyyypertool/issues/2032)) ([9efd4e5](https://github.com/proconnect-gouv/hyyypertool/commit/9efd4e5a277146ed3d6d6d46f2ab540929f82373))
- ⬆️ Lock file maintenance ([#2031](https://github.com/proconnect-gouv/hyyypertool/issues/2031)) ([c9e42bf](https://github.com/proconnect-gouv/hyyypertool/commit/c9e42bf236fe07c1394c58b06f2185b30756ef05))
- ⬆️ Bump tailwindcss monorepo from 4.3.3 to 4.3.5 ([#2026](https://github.com/proconnect-gouv/hyyypertool/issues/2026)) ([05d65b0](https://github.com/proconnect-gouv/hyyypertool/commit/05d65b0ccbacb76b0d47b8e33065e3938a2d90c4))
- ⬆️ Bump @preact/signals-core from 1.14.4 to 1.14.5 ([#2022](https://github.com/proconnect-gouv/hyyypertool/issues/2022)) ([edc61a9](https://github.com/proconnect-gouv/hyyypertool/commit/edc61a97f965a532eacb2920949222a87a0744e5))
- ⬆️ Bump @sentry/conventions from 0.30.0 to 0.31.0 ([#2027](https://github.com/proconnect-gouv/hyyypertool/issues/2027)) ([21c6cbe](https://github.com/proconnect-gouv/hyyypertool/commit/21c6cbe4ecc58ed529220d3d0c08257d16bd9eed))
- ⬆️ Bump preact from 11.1.0 to 11.2.0 ([#2029](https://github.com/proconnect-gouv/hyyypertool/issues/2029)) ([3fbd83d](https://github.com/proconnect-gouv/hyyypertool/commit/3fbd83d17036ba7def5604e3577d3fbe25984e88))
- ⬆️ Bump rate-limiter-flexible from 11.2.3 to 11.3.0 ([#2030](https://github.com/proconnect-gouv/hyyypertool/issues/2030)) ([11818b3](https://github.com/proconnect-gouv/hyyypertool/commit/11818b3ab6c871459f9ceb5db6d132dfa1d2bea4))
- ⬆️ Bump oxc-parser from 0.156.0 to 0.157.0 ([#2028](https://github.com/proconnect-gouv/hyyypertool/issues/2028)) ([689d34b](https://github.com/proconnect-gouv/hyyypertool/commit/689d34bff4f95812cff2c91f6665a9d2d5c81815))
- ⬆️ Bump tailwind-variants from 4.0.0 to 4.0.1 ([#2025](https://github.com/proconnect-gouv/hyyypertool/issues/2025)) ([54cd716](https://github.com/proconnect-gouv/hyyypertool/commit/54cd7169f4308fbef13c66c615bff1e20ddd646a))
- ⬆️ Bump openid-client from 6.8.8 to 6.8.9 ([#2024](https://github.com/proconnect-gouv/hyyypertool/issues/2024)) ([575486f](https://github.com/proconnect-gouv/hyyypertool/commit/575486fb3e76c1bb40ede21d604dafba780f186b))
- ⬆️ Bump jose from 6.2.14 to 6.2.15 ([#2023](https://github.com/proconnect-gouv/hyyypertool/issues/2023)) ([4013c9d](https://github.com/proconnect-gouv/hyyypertool/commit/4013c9d4b3d4112041f47505af50632a47707eea))
- ⬆️ Bump @electric-sql/pglite from 0.5.13 to 0.5.15 ([#2020](https://github.com/proconnect-gouv/hyyypertool/issues/2020)) ([609ffcf](https://github.com/proconnect-gouv/hyyypertool/commit/609ffcf81eff32a459a5de8129fb65c9d8c0247b))
- ⬆️ Bump @preact/signals from 2.11.3 to 2.11.4 ([#2021](https://github.com/proconnect-gouv/hyyypertool/issues/2021)) ([847fbec](https://github.com/proconnect-gouv/hyyypertool/commit/847fbec6cfd190cbad74d3692084219e420837f6))
- ⬆️ Bump tailwind-variants from 3.3.1 to 4.0.0 ([#2017](https://github.com/proconnect-gouv/hyyypertool/issues/2017)) ([78e27d1](https://github.com/proconnect-gouv/hyyypertool/commit/78e27d1bb4aca308fa4bbe8192aadb75dc5e5464))
- ⬆️ Bump @proconnect-gouv/proconnect.annuaire_entreprises from 3.0.6 to 3.0.7 ([#2010](https://github.com/proconnect-gouv/hyyypertool/issues/2010)) ([d45554c](https://github.com/proconnect-gouv/hyyypertool/commit/d45554c5a0459e8d3f33460a1e2c7d09d9b07daf))
- ⬆️ Bump preact from 10.29.8 to 11.1.0 ([#2016](https://github.com/proconnect-gouv/hyyypertool/issues/2016)) ([475243b](https://github.com/proconnect-gouv/hyyypertool/commit/475243baddfbae40c050c5330da2bec4bb2f6655))
- ⬆️ Bump @electric-sql/pglite from 0.5.11 to 0.5.13 ([#2015](https://github.com/proconnect-gouv/hyyypertool/issues/2015)) ([e7772c8](https://github.com/proconnect-gouv/hyyypertool/commit/e7772c890f5e3deebdd3cadbfe14df23d116c67b))
- ⬆️ Bump proconnect-gouv (major) ([#2014](https://github.com/proconnect-gouv/hyyypertool/issues/2014)) ([381d3b9](https://github.com/proconnect-gouv/hyyypertool/commit/381d3b9e1f2484893dcfdd8a4bf01747ef53428f))
- ⬆️ Bump @hono/node-server from 2.1.5 to 2.1.6 ([#2012](https://github.com/proconnect-gouv/hyyypertool/issues/2012)) ([4555d5c](https://github.com/proconnect-gouv/hyyypertool/commit/4555d5c82cffd9be9196f5a6383ce7458bdaa764))
- ⬆️ Bump hono from 4.13.14 to 4.13.16 ([#2013](https://github.com/proconnect-gouv/hyyypertool/issues/2013)) ([a0268bd](https://github.com/proconnect-gouv/hyyypertool/commit/a0268bd92602e9a1bb1112885af66193116ee7b1))
- ⬆️ Bump jose from 6.2.13 to 6.2.14 ([#2009](https://github.com/proconnect-gouv/hyyypertool/issues/2009)) ([23e2582](https://github.com/proconnect-gouv/hyyypertool/commit/23e2582f7232cfc18ee2cc6887707b87874c017c))
- ⬆️ Bump @sentry/conventions from 0.29.0 to 0.30.0 ([#2011](https://github.com/proconnect-gouv/hyyypertool/issues/2011)) ([2bf5665](https://github.com/proconnect-gouv/hyyypertool/commit/2bf56650f9e902bd31cc101f6a5d40f575d5755c))
- ⬆️ Bump node from v24.22.2 to v26.13.0 ([#2008](https://github.com/proconnect-gouv/hyyypertool/issues/2008)) ([154186f](https://github.com/proconnect-gouv/hyyypertool/commit/154186f16ed5f5a63fac646cc6f1198518ad8b71))
- ⬆️ Bump drizzle-orm from 0.45.0 to 0.45.4 ([#2002](https://github.com/proconnect-gouv/hyyypertool/issues/2002)) ([bdbdb60](https://github.com/proconnect-gouv/hyyypertool/commit/bdbdb6042d744b629987e535fd2171b690bcd5e1))
- ⬆️ Bump cypress from 16.2.0 to 16.2.1 ([#1995](https://github.com/proconnect-gouv/hyyypertool/issues/1995)) ([ed93119](https://github.com/proconnect-gouv/hyyypertool/commit/ed9311964c1f97e8a4a71e4ff279a6cbf1014d9a))
- ⬆️ Bump dotenv from 18.0.8 to 18.0.9 ([#2001](https://github.com/proconnect-gouv/hyyypertool/issues/2001)) ([960192b](https://github.com/proconnect-gouv/hyyypertool/commit/960192bf7ad7b373bdb8675ae35d26fa166c7ba8))
- ⬆️ Bump hono from 4.13.13 to 4.13.14 ([#2003](https://github.com/proconnect-gouv/hyyypertool/issues/2003)) ([74a8dbd](https://github.com/proconnect-gouv/hyyypertool/commit/74a8dbd6fd6ea1876af15a315feb929f53afdaae))
- ⬆️ Bump oxc-parser from 0.155.0 to 0.156.0 ([#2004](https://github.com/proconnect-gouv/hyyypertool/issues/2004)) ([8efc819](https://github.com/proconnect-gouv/hyyypertool/commit/8efc819e1e36faebb96713b4cf28b36cfedebc9a))
- ⬆️ Bump pg from 8.0.0 to 8.23.1 ([#2005](https://github.com/proconnect-gouv/hyyypertool/issues/2005)) ([41df51f](https://github.com/proconnect-gouv/hyyypertool/commit/41df51f2206793c2eeff1ca8a16f9be61030fced))
- ⬆️ Bump tailwind-variants from 3.2.2 to 3.3.1 ([#2006](https://github.com/proconnect-gouv/hyyypertool/issues/2006)) ([68e9ccb](https://github.com/proconnect-gouv/hyyypertool/commit/68e9ccb64834d7f39d4ba97258a82b9d0f252433))
- ⬆️ Bump actions/labeler from v5.0.0 to v7.0.0 ([#2007](https://github.com/proconnect-gouv/hyyypertool/issues/2007)) ([a9c34a9](https://github.com/proconnect-gouv/hyyypertool/commit/a9c34a91ceef29919df5ae75fc008a9d1b972131))
- ⬆️ Bump node from v24.22.1 to v24.22.2 ([#1996](https://github.com/proconnect-gouv/hyyypertool/issues/1996)) ([7a17d03](https://github.com/proconnect-gouv/hyyypertool/commit/7a17d0302d16965ce890ee9c93b488bf7c4130e7))
- ⬆️ Bump @types/bun from 1.3.14 to 1.4.4 ([#1997](https://github.com/proconnect-gouv/hyyypertool/issues/1997)) ([565ce6e](https://github.com/proconnect-gouv/hyyypertool/commit/565ce6e1e39f582bfc3fc2819823cb65ceb2738f))
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e ([#1989](https://github.com/proconnect-gouv/hyyypertool/issues/1989)) ([ac5ab98](https://github.com/proconnect-gouv/hyyypertool/commit/ac5ab982a973cb21f87cab330c7ab7b5b9111c2f))
- :arrow_upper_right: [patch](deps-dev): Bump @testing-library/preact ([#1985](https://github.com/proconnect-gouv/hyyypertool/issues/1985)) ([a1ccd04](https://github.com/proconnect-gouv/hyyypertool/commit/a1ccd04af3aaf705f01078b74b5491f2cd1ab0dd))
- :arrow_upper_right: [patch](deps): Bump the sentry group with 5 updates ([#1981](https://github.com/proconnect-gouv/hyyypertool/issues/1981)) ([d188c52](https://github.com/proconnect-gouv/hyyypertool/commit/d188c5287ad61e4bd68b26409185e56cc129a1bc))
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action ([#1983](https://github.com/proconnect-gouv/hyyypertool/issues/1983)) ([2647ace](https://github.com/proconnect-gouv/hyyypertool/commit/2647aceca9db23adb6ab0a90f578c9f96ce44cf2))
- :arrow_upper_right: [patch](deps): Bump hyperscript.org ([#1986](https://github.com/proconnect-gouv/hyyypertool/issues/1986)) ([1c8e73e](https://github.com/proconnect-gouv/hyyypertool/commit/1c8e73e728069900e3ef6bc9bc3b6400cdb8308f))

### Divers

- 🔊 write each server log as one JSON line ([#2033](https://github.com/proconnect-gouv/hyyypertool/issues/2033)) ([843353d](https://github.com/proconnect-gouv/hyyypertool/commit/843353d64c3d5d412ee890cfa11d5f17d6acdb1b))
- ✅ skip the node-postgres migration test without a local database ([#2019](https://github.com/proconnect-gouv/hyyypertool/issues/2019)) ([d276df8](https://github.com/proconnect-gouv/hyyypertool/commit/d276df84a2b7863ce077e871e48e9801e4f33815))
- ✅ assert main layout content instead of snapshotting it ([#2018](https://github.com/proconnect-gouv/hyyypertool/issues/2018)) ([f53deeb](https://github.com/proconnect-gouv/hyyypertool/commit/f53deeb06c52d170bb5826dad787a1ccedadf138))
- 🚨 format the renovate config ([#1998](https://github.com/proconnect-gouv/hyyypertool/issues/1998)) ([54e5b1a](https://github.com/proconnect-gouv/hyyypertool/commit/54e5b1a36d83a7a967d8b52d39e551f34fce2078))
- Bump nixpkgs from `3ec6363` to `1c89083` ([#1980](https://github.com/proconnect-gouv/hyyypertool/issues/1980)) ([4e528fe](https://github.com/proconnect-gouv/hyyypertool/commit/4e528fe8fb5700511cf470dd8a09ffe4d18c1873))

## [2026.11.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.10.6...2026.11.0) (2026-11-02)

### Changements

- 🐛 Corriger la pagination du journal d'activité
- ✨ Filtrer le journal d'activité par date
- 🐛 Conserver la page et le nombre de lignes du journal d'activité
- 💄 Présenter les lignes du journal d'activité en flux

### Ajouté

- ✨ add a date filter to the activity journal ([#1976](https://github.com/proconnect-gouv/hyyypertool/issues/1976)) ([9459a41](https://github.com/proconnect-gouv/hyyypertool/commit/9459a416324a9e816eab0f7be63851ff1d8f8e54))
- ✨ seed every activity type in the journal ([#1973](https://github.com/proconnect-gouv/hyyypertool/issues/1973)) ([540434b](https://github.com/proconnect-gouv/hyyypertool/commit/540434bb31f9fb74a1a7d3f359f4234dcfcb5948))

### Modifié

- 💄 give the activity rows a feed layout ([#1978](https://github.com/proconnect-gouv/hyyypertool/issues/1978)) ([cf5f892](https://github.com/proconnect-gouv/hyyypertool/commit/cf5f89295a5abeda7d65db2183ed54e3c77e827a))

### Corrigé

- 🐛 keep the activity journal on the chosen page and size ([#1977](https://github.com/proconnect-gouv/hyyypertool/issues/1977)) ([7f42e1e](https://github.com/proconnect-gouv/hyyypertool/commit/7f42e1e2bd8ecfeda90446e30a33ff76a671764f))
- 🐛 fix activity table pagination state ([#1974](https://github.com/proconnect-gouv/hyyypertool/issues/1974)) ([7335bf4](https://github.com/proconnect-gouv/hyyypertool/commit/7335bf466acac0debcce189967a8b00310520474))

### Documentation

- 📝 add the missing activity release changesets ([#1979](https://github.com/proconnect-gouv/hyyypertool/issues/1979)) ([7ebf7cf](https://github.com/proconnect-gouv/hyyypertool/commit/7ebf7cf8501c1cdb4b54e2346501cef937cad163))

## [2026.10.6](https://github.com/proconnect-gouv/hyyypertool/compare/2026.10.5...2026.10.6) (2026-10-30)

### Ajouté

- ✨ add a global activity log page ([#1969](https://github.com/proconnect-gouv/hyyypertool/issues/1969)) ([c96e827](https://github.com/proconnect-gouv/hyyypertool/commit/c96e827dd35c6fc725132ad5d4db65cf2aa4a892))
- ✨ show each user's activity log on their page ([#1967](https://github.com/proconnect-gouv/hyyypertool/issues/1967)) ([12b0883](https://github.com/proconnect-gouv/hyyypertool/commit/12b08831cb90419772073a120d41ea491170d8a3))

### Modifié

- 💄 link user actors to their page in the activity logs ([#1972](https://github.com/proconnect-gouv/hyyypertool/issues/1972)) ([3ba6cd8](https://github.com/proconnect-gouv/hyyypertool/commit/3ba6cd8606157ffd2cd296ab6cbe85bfb07abc42))
- 💄 label user actors by email in the activity logs ([#1971](https://github.com/proconnect-gouv/hyyypertool/issues/1971)) ([d1131e2](https://github.com/proconnect-gouv/hyyypertool/commit/d1131e241a9f857d3af604901bf466a00152a814))

### Dépendances

- ⬆️ bump proconnect.identite to 14.0.0 ([#1970](https://github.com/proconnect-gouv/hyyypertool/issues/1970)) ([2de4223](https://github.com/proconnect-gouv/hyyypertool/commit/2de42239d9c70dd202c0e243453414a36785f263))

## [2026.10.5](https://github.com/proconnect-gouv/hyyypertool/compare/2026.10.4...2026.10.5) (2026-10-30)

### Changements

- 🐛 Corriger l'affichage de la liste des dirigeants d'une association

### Ajouté

- ✨ journal domain removal as the moderator ([#1960](https://github.com/proconnect-gouv/hyyypertool/issues/1960)) ([e2cff97](https://github.com/proconnect-gouv/hyyypertool/commit/e2cff972819b55bd938cda13ece0ce4be538d195))
- ✨ list promoted members under their domain decision ([#1959](https://github.com/proconnect-gouv/hyyypertool/issues/1959)) ([58e714b](https://github.com/proconnect-gouv/hyyypertool/commit/58e714bc72114eb5021cefb5771d374acc74493a))
- ✨ show each domain's history on the organization page ([#1958](https://github.com/proconnect-gouv/hyyypertool/issues/1958)) ([3e23fc6](https://github.com/proconnect-gouv/hyyypertool/commit/3e23fc632598ffbe9cb0142527e33621a9f18bfa))
- ✨ journal domain decisions as the moderator ([#1957](https://github.com/proconnect-gouv/hyyypertool/issues/1957)) ([1188fb6](https://github.com/proconnect-gouv/hyyypertool/commit/1188fb64a572914da00ec4d7087a8bb2b8278656))

### Modifié

- ♻️ rename use cases to snake_case ([#1965](https://github.com/proconnect-gouv/hyyypertool/issues/1965)) ([b887158](https://github.com/proconnect-gouv/hyyypertool/commit/b8871589f2b3f96976cf660fd38caa32947612bf))
- ♻️ rename remaining modules and helpers to snake_case ([#1966](https://github.com/proconnect-gouv/hyyypertool/issues/1966)) ([b382989](https://github.com/proconnect-gouv/hyyypertool/commit/b382989518e89aa86605e1e22ef05ad18c8fe999))
- ♻️ rename user queries to snake_case ([#1963](https://github.com/proconnect-gouv/hyyypertool/issues/1963)) ([e0a4872](https://github.com/proconnect-gouv/hyyypertool/commit/e0a4872b4f5e9a977c3ceaeefa396015e375facb))
- ♻️ rename moderation queries to snake_case ([#1964](https://github.com/proconnect-gouv/hyyypertool/issues/1964)) ([f4a1914](https://github.com/proconnect-gouv/hyyypertool/commit/f4a1914f011302d70fcbb455bdf9cb0d8ca2030f))
- ♻️ rename organization queries to snake_case ([#1962](https://github.com/proconnect-gouv/hyyypertool/issues/1962)) ([1b95688](https://github.com/proconnect-gouv/hyyypertool/commit/1b9568850c6137f7be00e5a768cd1f1ecf89e6eb))
- ♻️ read organization domains with the local query ([#1961](https://github.com/proconnect-gouv/hyyypertool/issues/1961)) ([e40bb8a](https://github.com/proconnect-gouv/hyyypertool/commit/e40bb8a177a11026c4ba7741ebe7f13d9607f0f2))
- ♻️ change domain verification without the legacy manager ([#1956](https://github.com/proconnect-gouv/hyyypertool/issues/1956)) ([857250b](https://github.com/proconnect-gouv/hyyypertool/commit/857250b19779794cfe5ef404d752ad7ffff6ded4))
- 🔧 seed fresh databases on dev start ([#1950](https://github.com/proconnect-gouv/hyyypertool/issues/1950)) ([c9d86cf](https://github.com/proconnect-gouv/hyyypertool/commit/c9d86cfd31eda205646f5199ff56f6f7835ad27b))

### Corrigé

- 🐛 fix association leaders document errors ([#1949](https://github.com/proconnect-gouv/hyyypertool/issues/1949)) ([e0b0cc3](https://github.com/proconnect-gouv/hyyypertool/commit/e0b0cc322371b4ac6045ded4641304011469dae5))

### Dépendances

- ⬆️ bump @proconnect-gouv/proconnect.identite to 12.0.0 ([#1955](https://github.com/proconnect-gouv/hyyypertool/issues/1955)) ([1a8b644](https://github.com/proconnect-gouv/hyyypertool/commit/1a8b644d76e26da976fed7162fae73d718d83c8f))
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action ([#1953](https://github.com/proconnect-gouv/hyyypertool/issues/1953)) ([8cd7418](https://github.com/proconnect-gouv/hyyypertool/commit/8cd74189dc144eae95438359b9b3310687e962b6))

### Documentation

- 📝 add leaders document release changeset ([#1952](https://github.com/proconnect-gouv/hyyypertool/issues/1952)) ([ae809bb](https://github.com/proconnect-gouv/hyyypertool/commit/ae809bbf41bce674069e9d60772afad3e0569ade))

### Divers

- Bump nixpkgs from `fe13242` to `3ec6363` ([#1954](https://github.com/proconnect-gouv/hyyypertool/issues/1954)) ([992e599](https://github.com/proconnect-gouv/hyyypertool/commit/992e599e50f19c5d30bdb7d3ece51bef78112bb1))

## [2026.10.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.10.3...2026.10.4) (2026-10-28)

### Changements

- ✨ Afficher le statut des demandes d'autorisation (terminée, interrompue) sur la page utilisateur

### Ajouté

- ✨ show authorization request status on the user page ([#1928](https://github.com/proconnect-gouv/hyyypertool/issues/1928)) ([39cd3ed](https://github.com/proconnect-gouv/hyyypertool/commit/39cd3edb1e0254844334852af84d84ec0395f8e3))

### Modifié

- 🔧 shard feature tests three ways ([#1939](https://github.com/proconnect-gouv/hyyypertool/issues/1939)) ([2ad8f5f](https://github.com/proconnect-gouv/hyyypertool/commit/2ad8f5f1631cf0307a66bcc0bad3da48a42acf23))

### Dépendances

- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.core ([#1948](https://github.com/proconnect-gouv/hyyypertool/issues/1948)) ([e3ad02e](https://github.com/proconnect-gouv/hyyypertool/commit/e3ad02ea17b50eccdf67ad07834adf674bd95e97))
- :arrow_upper_right: [patch](deps): Bump rate-limiter-flexible ([#1947](https://github.com/proconnect-gouv/hyyypertool/issues/1947)) ([849e101](https://github.com/proconnect-gouv/hyyypertool/commit/849e101f9c06588acf052051c30f01c2efef8fcb))
- :arrow_upper_right: [patch](deps): Bump @hono/node-server ([#1946](https://github.com/proconnect-gouv/hyyypertool/issues/1946)) ([5d15f00](https://github.com/proconnect-gouv/hyyypertool/commit/5d15f002816d6cc419ffcc5e8a05af01a0dd273d))
- :arrow_upper_right: [patch](deps): Bump drizzle-orm ([#1945](https://github.com/proconnect-gouv/hyyypertool/issues/1945)) ([83ded7e](https://github.com/proconnect-gouv/hyyypertool/commit/83ded7e9883d289a57b03b9f6241f6fec60cac5c))
- :arrow_upper_right: [patch](deps): Bump oxc-parser ([#1944](https://github.com/proconnect-gouv/hyyypertool/issues/1944)) ([5080a35](https://github.com/proconnect-gouv/hyyypertool/commit/5080a35740be5a085924e023609368eea16f9631))
- :arrow_upper_right: [patch](deps): Bump @gouvfr/dsfr ([#1941](https://github.com/proconnect-gouv/hyyypertool/issues/1941)) ([7371012](https://github.com/proconnect-gouv/hyyypertool/commit/7371012fe30ca32adfdad584cbad84c5d844ffeb))
- :arrow_upper_right: [patch](deps-dev): Bump prettier-plugin-tailwindcss ([#1943](https://github.com/proconnect-gouv/hyyypertool/issues/1943)) ([3fba009](https://github.com/proconnect-gouv/hyyypertool/commit/3fba009d74ce58a9061ca66a49564677c269da62))
- :arrow_upper_right: [patch](deps): Bump htmx.org from 2.0.10 to 2.0.11 ([#1942](https://github.com/proconnect-gouv/hyyypertool/issues/1942)) ([31f24de](https://github.com/proconnect-gouv/hyyypertool/commit/31f24de268093eb46bc1ce1805c8a89c9f19d2b5))
- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator ([#1934](https://github.com/proconnect-gouv/hyyypertool/issues/1934)) ([262c4cf](https://github.com/proconnect-gouv/hyyypertool/commit/262c4cfcb79cdb24d6004c89cd99aba9d14b3b95))
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.annuaire_entreprises ([#1929](https://github.com/proconnect-gouv/hyyypertool/issues/1929)) ([2163309](https://github.com/proconnect-gouv/hyyypertool/commit/2163309d17f70b28ab9d9a20cad7e1d44a845e24))
- :arrow_upper_right: [patch](deps-dev): Bump @electric-sql/pglite ([#1935](https://github.com/proconnect-gouv/hyyypertool/issues/1935)) ([0704ac2](https://github.com/proconnect-gouv/hyyypertool/commit/0704ac2bf434d9de988f3c975d2258e0aac5e7db))
- :arrow_upper_right: [patch](deps-dev): Bump drizzle-kit ([#1938](https://github.com/proconnect-gouv/hyyypertool/issues/1938)) ([8d2ccbd](https://github.com/proconnect-gouv/hyyypertool/commit/8d2ccbd41008624ab37d80202d0bb5d19f4d9975))
- :arrow_upper_right: [patch](deps): Bump dotenv from 17.4.2 to 18.0.8 ([#1937](https://github.com/proconnect-gouv/hyyypertool/issues/1937)) ([fdd30c1](https://github.com/proconnect-gouv/hyyypertool/commit/fdd30c18fff8946d7c95bad6f59a6aee4fe2e519))
- ⬆️ bump bun to 1.4.4 ([#1936](https://github.com/proconnect-gouv/hyyypertool/issues/1936)) ([598ca77](https://github.com/proconnect-gouv/hyyypertool/commit/598ca779763566aae2020709a2cc455c4bfcfc08))
- :arrow_upper_right: [patch](deps): Bump jose from 6.2.12 to 6.2.13 ([#1931](https://github.com/proconnect-gouv/hyyypertool/issues/1931)) ([76582bc](https://github.com/proconnect-gouv/hyyypertool/commit/76582bc5654e7376067bd5f693157b42e7616363))
- :arrow_upper_right: [patch](deps): Bump pg and @types/pg ([#1930](https://github.com/proconnect-gouv/hyyypertool/issues/1930)) ([144f9d8](https://github.com/proconnect-gouv/hyyypertool/commit/144f9d85f7fdc19698039c49a4a5a90d965c933d))
- :arrow_upper_right: [patch](deps): Bump @hono/zod-validator ([#1932](https://github.com/proconnect-gouv/hyyypertool/issues/1932)) ([3d370d0](https://github.com/proconnect-gouv/hyyypertool/commit/3d370d075433586e5c3285f84bf57f416ca97852))
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.api_entreprise ([#1933](https://github.com/proconnect-gouv/hyyypertool/issues/1933)) ([e8b4fe6](https://github.com/proconnect-gouv/hyyypertool/commit/e8b4fe617f7b0e92dba0d3e87024225c024c954f))
- :arrow_upper_right: [patch](deps): Bump preact-render-to-string ([#1926](https://github.com/proconnect-gouv/hyyypertool/issues/1926)) ([ffa1c6e](https://github.com/proconnect-gouv/hyyypertool/commit/ffa1c6ec601091e02e2ea89358dc28f7059f4c46))
- :arrow_upper_right: [patch](deps): Bump the sentry group with 4 updates ([#1923](https://github.com/proconnect-gouv/hyyypertool/issues/1923)) ([5644659](https://github.com/proconnect-gouv/hyyypertool/commit/5644659bb471d693d12ec8d8b44c7fbf0d8e8a34))
- :arrow_upper_right: [patch](deps): Bump openid-client ([#1924](https://github.com/proconnect-gouv/hyyypertool/issues/1924)) ([fd0eb09](https://github.com/proconnect-gouv/hyyypertool/commit/fd0eb09f8941eb5347e1b4b0d3c5696cc27bf25c))
- :arrow_upper_right: [patch](deps): Bump tsx from 4.23.13 to 4.23.15 ([#1925](https://github.com/proconnect-gouv/hyyypertool/issues/1925)) ([f65f12e](https://github.com/proconnect-gouv/hyyypertool/commit/f65f12e644d3251f6d94c67a7d7d0f478cd88021))
- ⬆️ upgrade postgres to 18.6 ([#1922](https://github.com/proconnect-gouv/hyyypertool/issues/1922)) ([44ea805](https://github.com/proconnect-gouv/hyyypertool/commit/44ea8054234a183913e85381f3cca4cc46076442))
- :arrow_upper_right: [patch](deps): Bump @badeball/cypress-cucumber-preprocessor ([#1910](https://github.com/proconnect-gouv/hyyypertool/issues/1910)) ([845052d](https://github.com/proconnect-gouv/hyyypertool/commit/845052d841da37cbfa35e8001a27bce1ae80d014))
- :arrow_upper_right: [patch](deps): Bump cypress from 16.1.1 to 16.2.0 in /e2e ([#1909](https://github.com/proconnect-gouv/hyyypertool/issues/1909)) ([d33d1b3](https://github.com/proconnect-gouv/hyyypertool/commit/d33d1b3bd88f816109444fb21c3cc35b6ba4ec8d))
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e ([#1911](https://github.com/proconnect-gouv/hyyypertool/issues/1911)) ([0809d7a](https://github.com/proconnect-gouv/hyyypertool/commit/0809d7aa9a1bf23ccccf99a3a87789e4644e5911))
- :arrow_upper_right: [patch](deps): Bump the sentry group with 5 updates ([#1912](https://github.com/proconnect-gouv/hyyypertool/issues/1912)) ([4de6743](https://github.com/proconnect-gouv/hyyypertool/commit/4de6743c16c7bc41e64f9b6699f0e9afef10c2d9))
- :arrow_upper_right: [patch](deps-dev): Bump prettier ([#1913](https://github.com/proconnect-gouv/hyyypertool/issues/1913)) ([a6f7192](https://github.com/proconnect-gouv/hyyypertool/commit/a6f71928f98437083516351da18b8f6b3b444db0))
- :arrow_upper_right: [patch](deps): Bump ts-pattern from 5.9.0 to 5.9.2 ([#1914](https://github.com/proconnect-gouv/hyyypertool/issues/1914)) ([0ae324d](https://github.com/proconnect-gouv/hyyypertool/commit/0ae324d0029e1a5806da3da397978b6353354ba7))
- :arrow_upper_right: [patch](deps-dev): Bump @electric-sql/pglite ([#1915](https://github.com/proconnect-gouv/hyyypertool/issues/1915)) ([918d413](https://github.com/proconnect-gouv/hyyypertool/commit/918d4130dfbf561eb66169d82e46585896b478b0))
- :arrow_upper_right: [patch](deps): Bump oxc-parser ([#1916](https://github.com/proconnect-gouv/hyyypertool/issues/1916)) ([8f52860](https://github.com/proconnect-gouv/hyyypertool/commit/8f52860a3e7b2dcc2185d98d4880e9e5685b4117))

### Divers

- Bump flake-utils from `11707dc` to `b7a79d3` ([#1917](https://github.com/proconnect-gouv/hyyypertool/issues/1917)) ([2353447](https://github.com/proconnect-gouv/hyyypertool/commit/23534474fb5f65210c163bcc1e92db8d37f3c43d))
- Bump nixpkgs from `6510408` to `fe13242` ([#1918](https://github.com/proconnect-gouv/hyyypertool/issues/1918)) ([e8b3196](https://github.com/proconnect-gouv/hyyypertool/commit/e8b31967583cee451a429f0003a8c7980c2be25b))

## [2026.10.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.10.2...2026.10.3) (2026-10-23)

### Ajouté

- ✨ show 20 moderations per page ([#1908](https://github.com/proconnect-gouv/hyyypertool/issues/1908)) ([9c935ff](https://github.com/proconnect-gouv/hyyypertool/commit/9c935ff8954434c67ae89bfd9da2f5122c408419))

### Dépendances

- ⬆️ Upgrade Node.js to 24.22.1 ([cd14ba8](https://github.com/proconnect-gouv/hyyypertool/commit/cd14ba8a4f2948fd7b0c96d718f34148e5547c84))
- :arrow_upper_right: [patch](deps): Bump actions/setup-node ([#1902](https://github.com/proconnect-gouv/hyyypertool/issues/1902)) ([5cb3ef1](https://github.com/proconnect-gouv/hyyypertool/commit/5cb3ef1a1eaf122def12d004cc77c0c76c116605))

## [2026.10.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.10.1...2026.10.2) (2026-10-15)

### Changements

- 🐛 Supprimer la double signature dans les mails envoyés à l'utilisateur après action support
- ⬆️ Mise à jour des dépendances @proconnect-gouv/* (identite 10.4.0, core 1.1.0)

### Ajouté

- ✨ port users/table_pagination feature test to buncept ([#1887](https://github.com/proconnect-gouv/hyyypertool/issues/1887)) ([213e4c6](https://github.com/proconnect-gouv/hyyypertool/commit/213e4c62ef9563cf1180d76ec1a70fd785fca448))
- ✨ port users/jean_bon feature test to buncept ([#1885](https://github.com/proconnect-gouv/hyyypertool/issues/1885)) ([d604047](https://github.com/proconnect-gouv/hyyypertool/commit/d604047198c379b3594e03f0e0d1f12dc82f2ba2))
- ✨ port users/raphael_beta feature test to buncept ([#1884](https://github.com/proconnect-gouv/hyyypertool/issues/1884)) ([30ae421](https://github.com/proconnect-gouv/hyyypertool/commit/30ae42187ce96aec4972f1c7cc25390aeeb2578d))
- ✨ port member_actions feature test to buncept ([#1877](https://github.com/proconnect-gouv/hyyypertool/issues/1877)) ([6717812](https://github.com/proconnect-gouv/hyyypertool/commit/67178129f74bfa87f8dd329edd1fbd44011c0e10))
- ✨ add amAcceptingPopups to buncept ([#1882](https://github.com/proconnect-gouv/hyyypertool/issues/1882)) ([dd93ac7](https://github.com/proconnect-gouv/hyyypertool/commit/dd93ac765061c7b38b9ae0319b4d7061e37f355f))
- ✨ port users/raphael_alpha feature test to buncept ([#1886](https://github.com/proconnect-gouv/hyyypertool/issues/1886)) ([25d3fc1](https://github.com/proconnect-gouv/hyyypertool/commit/25d3fc1d725b4015bc5af4a23cbbe5bf794af8ad))
- ✨ port response-templates/list feature test to buncept ([#1883](https://github.com/proconnect-gouv/hyyypertool/issues/1883)) ([ded5ab9](https://github.com/proconnect-gouv/hyyypertool/commit/ded5ab9c18a9f99de0fc2eab9cd6d8bd111f4872))
- ✨ port yes_we_hack_domain_verification feature test to buncept ([#1878](https://github.com/proconnect-gouv/hyyypertool/issues/1878)) ([c21cd85](https://github.com/proconnect-gouv/hyyypertool/commit/c21cd856c15221a83b45a95e2b97c759aead07ce))
- ✨ port organizations table_pagination feature test to buncept ([#1879](https://github.com/proconnect-gouv/hyyypertool/issues/1879)) ([aa83b11](https://github.com/proconnect-gouv/hyyypertool/commit/aa83b1185997a602d718766a4a0987fbbb10b277))
- ✨ port domains_copy_button_after_refresh feature test to buncept ([#1874](https://github.com/proconnect-gouv/hyyypertool/issues/1874)) ([013fc59](https://github.com/proconnect-gouv/hyyypertool/commit/013fc597c2c4488b91aa2beea76f8263871d7b37))
- ✨ add { role, name } locator to buncept ([#1875](https://github.com/proconnect-gouv/hyyypertool/issues/1875)) ([ecd7747](https://github.com/proconnect-gouv/hyyypertool/commit/ecd77475cbe0e60b6f9de0bcc9480397b6be1b5c))
- ✨ port reject_blocking_moderation feature test to buncept ([#1870](https://github.com/proconnect-gouv/hyyypertool/issues/1870)) ([184653e](https://github.com/proconnect-gouv/hyyypertool/commit/184653eb03feb209608617bc2ecb376f7336999e))
- ✨ port validate_similar_moderations feature test to buncept ([#1872](https://github.com/proconnect-gouv/hyyypertool/issues/1872)) ([8886705](https://github.com/proconnect-gouv/hyyypertool/commit/8886705a52a30ba0900ae5d7f017deaafb8b498d))
- ✨ port select_verification_type feature test to buncept ([#1871](https://github.com/proconnect-gouv/hyyypertool/issues/1871)) ([08349af](https://github.com/proconnect-gouv/hyyypertool/commit/08349af7d9b869cc27cd27700b8dd5f1b8758eae))
- ✨ port dinum feature test to buncept ([#1873](https://github.com/proconnect-gouv/hyyypertool/issues/1873)) ([da04481](https://github.com/proconnect-gouv/hyyypertool/commit/da0448117d7fe542ccaddd339b6d8c003eeda346))
- ✨ port handle_big_organization feature test to buncept ([#1868](https://github.com/proconnect-gouv/hyyypertool/issues/1868)) ([326b760](https://github.com/proconnect-gouv/hyyypertool/commit/326b7609982ae65232caab840d9122055553530e))
- ✨ port moderation_detail feature test to buncept ([#1867](https://github.com/proconnect-gouv/hyyypertool/issues/1867)) ([09f3f6a](https://github.com/proconnect-gouv/hyyypertool/commit/09f3f6aa40e794176f20b62d389dd83bc05e7712))

### Modifié

- ⚡ run feature tests on 2 shards ([#1894](https://github.com/proconnect-gouv/hyyypertool/issues/1894)) ([838e5f2](https://github.com/proconnect-gouv/hyyypertool/commit/838e5f2886e79b936aabd1f56fe390830b7eccc2))
- ⚡ warm Chrome before feature tests ([#1893](https://github.com/proconnect-gouv/hyyypertool/issues/1893)) ([837bc1b](https://github.com/proconnect-gouv/hyyypertool/commit/837bc1bdc6a7c1464817f6fb6edff43775eaad00))
- ♻️ explicit feature test setup, no test preload ([#1890](https://github.com/proconnect-gouv/hyyypertool/issues/1890)) ([788d9c4](https://github.com/proconnect-gouv/hyyypertool/commit/788d9c4c8afcffb8ff70b89445e19ce07ad6458a))
- ⚡ shard feature tests across 3 runners ([#1881](https://github.com/proconnect-gouv/hyyypertool/issues/1881)) ([89bb95a](https://github.com/proconnect-gouv/hyyypertool/commit/89bb95a586e25a02db97e260b61f13829590b33c))
- ♻️ inline buncept scenario steps, no shared variables ([#1869](https://github.com/proconnect-gouv/hyyypertool/issues/1869)) ([004b432](https://github.com/proconnect-gouv/hyyypertool/commit/004b4326cf35a46aad69a194f1029c62ad58a3be))
- ♻️ prune release branches with release-action ([#1862](https://github.com/proconnect-gouv/hyyypertool/issues/1862)) ([5d5f498](https://github.com/proconnect-gouv/hyyypertool/commit/5d5f498f79f9bd1d82ab08014bb91640d04528e0))

### Corrigé

- 🐛 Remove hardcoded signature duplicated by Crisp ([#1891](https://github.com/proconnect-gouv/hyyypertool/issues/1891)) ([a8fff32](https://github.com/proconnect-gouv/hyyypertool/commit/a8fff327229d52a5b0345f392b85c4b7acc6413a))
- 🐛 read the htmx config meta ([#1876](https://github.com/proconnect-gouv/hyyypertool/issues/1876)) ([477fdcc](https://github.com/proconnect-gouv/hyyypertool/commit/477fdcc12ed6b4b8e9048605a7502c2fde103e55))

### Supprimé

- 🔥 remove dead identite admin api client ([#1895](https://github.com/proconnect-gouv/hyyypertool/issues/1895)) ([4ebb8bb](https://github.com/proconnect-gouv/hyyypertool/commit/4ebb8bb4e5f5b4e48eca09d46865c785bc1318f4))
- 🔥 drop comments that landed without review ([#1892](https://github.com/proconnect-gouv/hyyypertool/issues/1892)) ([24ceabe](https://github.com/proconnect-gouv/hyyypertool/commit/24ceabef90a60fc37d5f79933ff2d25f97166eb0))

### Dépendances

- ⬆️ bump @proconnect-gouv/proconnect.identite to 10.4.0 ([#1906](https://github.com/proconnect-gouv/hyyypertool/issues/1906)) ([c3b8f24](https://github.com/proconnect-gouv/hyyypertool/commit/c3b8f24370923dc161f7991321c2c0e7e8769ef7))
- :arrow_upper_right: [patch](deps): Bump rate-limiter-flexible ([#1896](https://github.com/proconnect-gouv/hyyypertool/issues/1896)) ([c0c3f60](https://github.com/proconnect-gouv/hyyypertool/commit/c0c3f60c085b4644cd2353d0a924e22df2ce05b3))
- :arrow_upper_right: [patch](deps): Bump @preact/signals-core ([#1897](https://github.com/proconnect-gouv/hyyypertool/issues/1897)) ([c036303](https://github.com/proconnect-gouv/hyyypertool/commit/c03630377977b4d14652ed793110c57a8d62ec6c))
- :arrow_upper_right: [patch](deps): Bump actions/upload-artifact ([#1898](https://github.com/proconnect-gouv/hyyypertool/issues/1898)) ([1532213](https://github.com/proconnect-gouv/hyyypertool/commit/153221323a621c572be8997b304489b2f25c0f60))
- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator ([#1899](https://github.com/proconnect-gouv/hyyypertool/issues/1899)) ([b8145ad](https://github.com/proconnect-gouv/hyyypertool/commit/b8145ad0994cf795ad4a2d2e54fa4b7265c175ee))
- :arrow_upper_right: [patch](deps): Bump the sentry group with 5 updates ([#1900](https://github.com/proconnect-gouv/hyyypertool/issues/1900)) ([fdc3e14](https://github.com/proconnect-gouv/hyyypertool/commit/fdc3e1444fa703bbc113c9de59c6cdba56262143))
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e ([#1901](https://github.com/proconnect-gouv/hyyypertool/issues/1901)) ([0399896](https://github.com/proconnect-gouv/hyyypertool/commit/0399896ecdeda8d1af73df2dc161995d955d61de))
- :arrow_upper_right: [patch](deps): Bump hono from 4.13.7 to 4.13.13 ([#1905](https://github.com/proconnect-gouv/hyyypertool/issues/1905)) ([ee76cad](https://github.com/proconnect-gouv/hyyypertool/commit/ee76cadfa99e3cbab3f46db5c1f9206b11cf2a54))
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite.database ([#1903](https://github.com/proconnect-gouv/hyyypertool/issues/1903)) ([bedcf8e](https://github.com/proconnect-gouv/hyyypertool/commit/bedcf8eaec3c564eb60582b5e3256083ed18a7ac))
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.core from 1.0.0 to 1.0.2 ([#1855](https://github.com/proconnect-gouv/hyyypertool/issues/1855)) ([f8b4210](https://github.com/proconnect-gouv/hyyypertool/commit/f8b42100f1d749775ab01dae3c8f1a85baf904ce))
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action ([#1848](https://github.com/proconnect-gouv/hyyypertool/issues/1848)) ([21cd01d](https://github.com/proconnect-gouv/hyyypertool/commit/21cd01d4658a4ce2c6146a648a6a7f3c29bbe324))
- ⬆️ bump release-action to v1.3.0 ([#1864](https://github.com/proconnect-gouv/hyyypertool/issues/1864)) ([fa7b654](https://github.com/proconnect-gouv/hyyypertool/commit/fa7b6546974f73fda8f60882f6df4e3b91a2a089))

### CI/CD

- 👷 cache the WebKit apt install in feature tests ([#1880](https://github.com/proconnect-gouv/hyyypertool/issues/1880)) ([46b954c](https://github.com/proconnect-gouv/hyyypertool/commit/46b954cb781b5f56146e9c863e017ceb8a66a854))

### Divers

- Bump nixpkgs from `a7868a7` to `6510408` ([#1904](https://github.com/proconnect-gouv/hyyypertool/issues/1904)) ([50a524a](https://github.com/proconnect-gouv/hyyypertool/commit/50a524a20404e1cf73d8273d3a47e2906c946120))
- ✅ port manage_external_domain feature test to buncept ([#1866](https://github.com/proconnect-gouv/hyyypertool/issues/1866)) ([6238479](https://github.com/proconnect-gouv/hyyypertool/commit/6238479a647fde63f4a194b4bf12923a380a1ce0))
- ✅ port filter_by_moderator feature test to buncept ([#1865](https://github.com/proconnect-gouv/hyyypertool/issues/1865)) ([d1eaade](https://github.com/proconnect-gouv/hyyypertool/commit/d1eaade8071a15dc850471317b0cb0e5623b441c))

## [2026.10.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.10.0...2026.10.1) (2026-10-08)

### Changements

- 🔗 Les notes de version renvoient désormais vers chaque pull request et chaque commit

### Modifié

- 🔧 drop GitHub release comments ([#1861](https://github.com/proconnect-gouv/hyyypertool/issues/1861)) ([0748fdf](https://github.com/proconnect-gouv/hyyypertool/commit/0748fdf490fadba68fea90301e0607169cf1e732))
- ♻️ release through proconnect-gouv/release-action ([#1857](https://github.com/proconnect-gouv/hyyypertool/issues/1857)) ([2e684e2](https://github.com/proconnect-gouv/hyyypertool/commit/2e684e21d69d7133dd687c5f9ff3228fe8b22062))

### Dépendances

- :arrow_upper_right: [patch](deps): Bump @preact/signals ([#1852](https://github.com/proconnect-gouv/hyyypertool/issues/1852)) ([e7beb83](https://github.com/proconnect-gouv/hyyypertool/commit/e7beb830fa61e3178f56bf776cae332b2ab16927))
- :arrow_upper_right: [patch](deps): Bump @sentry/conventions ([#1851](https://github.com/proconnect-gouv/hyyypertool/issues/1851)) ([3bf37d0](https://github.com/proconnect-gouv/hyyypertool/commit/3bf37d02ad2af2b72cc8249f92cbb942e0206fb7))
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e ([#1849](https://github.com/proconnect-gouv/hyyypertool/issues/1849)) ([12d715c](https://github.com/proconnect-gouv/hyyypertool/commit/12d715ca9cac97073f3ca3cd484270bd7c214a5f))
- :arrow_upper_right: [patch](deps): Bump cypress in /e2e ([#1850](https://github.com/proconnect-gouv/hyyypertool/issues/1850)) ([6b116c9](https://github.com/proconnect-gouv/hyyypertool/commit/6b116c9d531018aa25f6d75c280c03e76aac190f))
- :arrow_upper_right: [patch](deps): Bump @gouvfr/dsfr ([#1854](https://github.com/proconnect-gouv/hyyypertool/issues/1854)) ([12cc2d6](https://github.com/proconnect-gouv/hyyypertool/commit/12cc2d65a29a92f9e66f3e523b800534c6dc7cc2))
- ⬆️ bump release-action to v1.1.0 ([#1859](https://github.com/proconnect-gouv/hyyypertool/issues/1859)) ([b3d2fe9](https://github.com/proconnect-gouv/hyyypertool/commit/b3d2fe986be303dde7bdcf5a51c5c0bceb6aa251))

### Documentation

- 📝 add changeset for linked release notes ([#1860](https://github.com/proconnect-gouv/hyyypertool/issues/1860)) ([cd6bd03](https://github.com/proconnect-gouv/hyyypertool/commit/cd6bd03660086c1c46bd78a71dbab8502445e997))

### Divers

- Bump nixpkgs from `e158d9e` to `a7868a7` ([#1856](https://github.com/proconnect-gouv/hyyypertool/issues/1856)) ([0ee5192](https://github.com/proconnect-gouv/hyyypertool/commit/0ee51921b1c4196e56350a3524d44a97a5543114))

## [2026.10.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.9.3...2026.10.0) (2026-10-07)

### Changements

- 🐛 Correction d'une erreur empêchant l'ajout d'une nouvelle organisation
- 🐛 Le lien « Liste dirigeants - Annuaire entreprise API » pointe directement vers la page des dirigeants, sans redirection intermédiaire
- ✨ Envoyer un email aux utilisateurs lorsqu'une action est réalisée sur leur compte par le support

### Ajouté

- ✨ Add crisp email on support actions (#1846) (0b2d10d0)
- ✨ port verify_domain feature test to buncept (#1837) (52ae08cf)
- ✨ port tab_navigation feature test to buncept (#1835) (2f4249cd)
- ✨ port manage_internal_domain feature test to buncept (#1833) (1421731f)
- ✨ port handle_duplicate_requests feature test to buncept (#1832) (5270f11d)
- ✨ port filter_by_service_provider feature test to buncept (#1831) (b1e2b991)
- ✨ port add_internal_member feature test to buncept (#1830) (bfba1178)
- ✨ port add_external_member feature test to buncept (#1829) (a1ee7b52)
- ✨ port accept_blocking_moderation feature test to buncept (#1828) (fc3fe0a9)
- ✨ Add buncept, a CodeceptJS-style e2e actor, and port moderation_list (#1827) (efe91f55)
- ✨ port tab_navigation.feature to bunwright (#1814) (5821167f)
- ✨ port reprocess_completed_moderation.feature to bunwright (#1813) (1cf51002)
- ✨ port filter_by_service_provider.feature to bunwright (#1807) (93ea889e)
- ✨ port verify_domain.feature to bunwright (#1815) (bfca7e56)
- ✨ port handle_duplicate_requests.feature to bunwright (#1809) (2cca1979)
- ✨ port manage_internal_domain.feature to bunwright (#1811) (394e0ae6)
- ✨ Port add_internal_member.feature to bunwright (#1803) (c6d71c74)
- ✨ Migrate remaining Cucumber scenarios to bunwright (#1802) (37713313)
- ✨ Add bunwright e2e test harness, migrate moderation_list off Cypress (#1801) (8253efd5)

### Modifié

- ♻️ buncept: Scenario is a describe.serial, each step a test (#1839) (a01ba7ea)
- 🚚 move buncept feature tests into **features** (#1836) (cfbafa99)

### Corrigé

- 🐛 fix lien vers la liste des dirigeants sur annuaire-entreprises (#1847) (1dc873ec)
- 🐛 Wait for page load before buncept actions, port reprocess_completed_moderation (#1834) (be097b15)
- 🐛 Fix bunwright typing and navigation races in feature tests (#1805) (28e69991)

### Supprimé

- 🔥 drop bunwright (#1838) (981b71d6)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump hyperscript.org from 0.9.14 to 0.9.93 (#1823) (0928186d)
- :arrow_upper_right: [patch](deps): Bump the sentry group across 1 directory with 4 updates (#1841) (a30664c5)
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite from 10.1.0 to 10.2.2 (#1845) (1f4f9166)
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e (#1840) (5638ed21)
- :arrow_upper_right: [patch](deps): Bump tailwind-merge (#1842) (a3cf8235)
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action (#1818) (99384f4a)
- :arrow_upper_right: [patch](deps-dev): Bump release-it (#1843) (2ab2b37d)
- :arrow_upper_right: [patch](deps): Bump the sentry group across 1 directory with 4 updates (#1821) (202e7415)
- :arrow_upper_right: [patch](deps): Bump cypress in /e2e (#1819) (51903f1b)
- :arrow_upper_right: [patch](deps): Bump type-fest from 5.7.0 to 5.10.0 (#1824) (b72a50a7)
- :arrow_upper_right: [patch](deps): Bump docker/setup-compose-action (#1817) (a101338b)
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e (#1820) (fcf22e15)
- :arrow_upper_right: [patch](deps): Bump tsx from 4.23.1 to 4.23.13 (#1825) (6e1f36f8)

### Divers

- Bump nixpkgs from `20b1ddd` to `e158d9e` (#1844) (72719d22)
- Bump nixpkgs from `eaad089` to `20b1ddd` (#1826) (2f966394)

## [2026.9.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.9.2...2026.9.3) (2026-09-22)

### Corrigé

- 🐛 fall back to new Crisp conversation on stale ticket_id (#1800) (eff60fe5)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e (#1793) (2e8eda50)
- :arrow_upper_right: [patch](deps): Bump @preact/signals (#1795) (54df111b)
- :arrow_upper_right: [patch](deps): Bump the sentry group with 4 updates (#1794) (e2050784)
- :arrow_upper_right: [patch](deps): Bump oxc-parser (#1798) (2018bfeb)
- :arrow_up: Bump nixpkgs from `c043004` to `eaad089` (#1799) (26de7d5f)
- :arrow_upper_right: [patch](deps): Bump @tsconfig/bun (#1796) (f26c9740)
- :arrow_upper_right: [patch](deps): Bump jose from 6.2.3 to 6.2.12 (#1797) (5b3e302d)

## [2026.9.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.9.1...2026.9.2) (2026-09-14)

### Changements

- ⬆️ Mise à jour des dépendances @proconnect-gouv/* (identite 10.1.0, identite.database 1.8.0, annuaire_entreprises 3.0.3)

### Dépendances

- ⬆️ bump @proconnect-gouv/* dependencies (#1792) (f9a75e54)
- :arrow_upper_right: [patch](deps): Bump the sentry group with 4 updates (#1788) (0ddd8e89)
- :arrow_upper_right: [patch](deps-dev): Bump @electric-sql/pglite from 0.5.3 to 0.5.8 (#1781) (5ba834b9)
- :arrow_upper_right: [patch](deps): Bump tailwind-variants (#1767) (0fb99cd8)
- :arrow_upper_right: [patch](deps): Bump preact from 10.29.2 to 10.29.8 (#1770) (1a73cbbc)
- ⬆️ bump bun to 1.4.2 (#1790) (dac19523)
- ⬆️ update to bun 1.3.24 (#1772) (8d6a0626)
- :arrow_upper_right: [patch](deps): Bump @preact/signals (#1777) (af8af38f)
- ⬆️ Bump hono from 4.13.2 to 4.13.5 in /bin (#1789) (c56b6353)
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e (#1787) (e9bd517b)

### Divers

- ♻ extract DSFR tailwind theme into its own workspace package (#1791) (93b440ee)

## [2026.9.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.9.0...2026.9.1) (2026-09-08)

### Changements

- ✨ Retirer les noms de domaine refusés des RT Hyypertool

### Ajouté

- ✨ Function GetDomains returns approved email domains (#1782) (e97a7be3)

### Modifié

- 🔧 add nix flake for sudoless dev shell (#1783) (5dfb04b8)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump the sentry group across 1 directory with 4 updates (#1780) (9b264a08)
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e (#1784) (358553e1)
- :arrow_upper_right: [patch](deps): Bump cypress in /e2e (#1778) (ad505a7e)

### Divers

- 🧪 try cypress 16 (#1786) (b5bfa30e)

## [2026.9.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.8.0...2026.9.0) (2026-09-02)

### Ajouté

- ✨ organizations: add bulk SIRET organization creation (#1762) (5ec74745)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator (#1776) (feff544e)
- :arrow_upper_right: [patch](deps): Bump cypress in /e2e (#1774) (e75b5f76)
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action (#1773) (876499fe)
- :arrow_upper_right: [patch](deps-dev): Bump release-it (#1775) (30bf600e)
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e (#1764) (4f9b7b68)
- :arrow_upper_right: [patch](deps): Bump @preact/signals (#1768) (c356ccc2)
- :arrow_upper_right: [patch](deps): Bump the sentry group with 4 updates (#1766) (61075958)
- :arrow_upper_right: [patch](deps): Bump cypress in /e2e (#1765) (75b1d994)
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action (#1763) (ed0701bc)
- :arrow_upper_right: [patch](deps-dev): Bump @csmith/release-it-calver-plugin (#1769) (da995e86)
- :arrow_upper_right: [patch](deps): Bump the sentry group across 1 directory with 4 updates (#1749) (c4d82512)
- ⬆️ Bump hono from 4.12.28 to 4.13.2 (#1760) (5aa0cd46)
- :arrow_upper_right: [patch](deps): Bump cypress in /e2e (#1761) (49a0a9df)
- ⬆️ update to node 24.18.0 (#1747) (91539b7d)
- :arrow_upper_right: [patch](deps): Bump @hono/zod-validator (#1754) (e5dfb35a)
- :arrow_upper_right: [patch](deps-dev): Bump @types/node in /e2e (#1755) (71a720a6)
- :arrow_upper_right: [patch](deps): Bump the tailwindcss group across 1 directory with 2 updates (#1750) (924ce8c7)

### Divers

- Update Node.js version in package.json (#1771) (e431d629)

## [2026.8.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.7.4...2026.8.0) (2026-08-06)

### Changements

- ✨ Ajoute un bouton WHOIS avec le nom de domaine correspondant à la modération

### Ajouté

- ✨ Add who is button (#1757) (5c723639)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): Bump prettier from 3.9.5 to 3.9.6 (#1751) (5be7a2e7)

## [2026.7.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.7.3...2026.7.4) (2026-07-29)

### Changements

- 🐛 Ouverture du PDF des dirigeants d'association dans un nouvel onglet

Le lien « Liste dirigeants associations » proxifie désormais le document via une nouvelle route /document qui force l'affichage inline, au lieu de renvoyer vers l'URL externe brute.

### Documentation

- 📝 Add release note for association leaders PDF inline fix (2a4647a2)

### Divers

- fix(organizations): open association leaders PDF inline in a new tab (#1746) (b3ef5b2f)

## [2026.7.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.7.2...2026.7.3) (2026-07-24)

### Changements

- 💄 Renommer bouton '🚫 réinitialiser la vérification de l’email (bloquer)'

### Dépendances

- :arrow_upper_right: [patch](deps): Bump actions/labeler (#1739) (11f7a167)
- :arrow_upper_right: [patch](deps): Bump the sentry group with 4 updates (#1740) (1b03f34d)
- :arrow_upper_right: [patch](deps): Bump actions/checkout (#1738) (1d6a4468)
- :arrow_upper_right: [patch](deps): Bump actions/setup-node (#1727) (4cbf42be)
- :arrow_upper_right: [patch](deps): Bump hono from 4.12.27 to 4.12.28 (#1733) (2aeae022)
- :arrow_upper_right: [patch](deps): Bump tsx from 4.22.4 to 4.23.0 (#1735) (740d578c)
- :arrow_upper_right: [patch](deps): Bump oxc-parser (#1734) (a1d761f8)
- :arrow_upper_right: [patch](deps): Bump typescript in /e2e (#1731) (fa0b7208)
- :arrow_upper_right: [patch](deps): Bump cypress in /e2e (#1729) (69c7b209)
- :arrow_upper_right: [patch](deps): Bump actions/labeler (#1726) (5f40c748)
- :arrow_upper_right: [patch](deps): Bump @preact/signals (#1736) (288a3c39)

### Divers

- 💬 Reword revoke identity button (#1737) (37c676c7)
- ↗️ [patch](deps-dev): Bump prettier from 3.8.3 to 3.9.5 (#1743) (741f2847)
- ↗️ [patch](deps): Bump tsx from 4.23.0 to 4.23.1 (#1741) (27f23dd7)
- ↗️ [patch](deps-dev): Bump typescript from 6.0.3 to 7.0.2 (#1744) (b571f853)
- ↗️ [patch](deps-dev): Bump @types/node from 26.1.0 to 26.1.1 in /e2e (#1728) (d58be589)
- ↗️ [patch](deps): Bump @badeball/cypress-cucumber-preprocessor from 24.0.1 to 26.0.0 in /e2e (#1730) (ebfcbbde)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1732) (bf3dffb0)

## [2026.7.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.7.1...2026.7.2) (2026-07-09)

### Changements

- ⏪ Retour de l'affichage du champ éditable du motif de modération

### Ajouté

- ✨ Add editable input end_user_reason in refusal modal (#1718) (ab840f61)

### Documentation

- 📝 (6ace166c)

### Divers

- ↗️ [patch](deps): Bump the tailwindcss group across 1 directory with 2 updates (#1722) (1491b369)
- ↗️ [patch](deps-dev): Bump @csmith/release-it-calver-plugin from 2026.6.1 to 2026.6.2 (#1723) (f2a9dee5)
- ↗️ [patch](deps-dev): Bump @types/node from 24.8.1 to 26.1.0 in /e2e (#1720) (f7675fc6)
- ↗️ [patch](deps): Bump oxc-parser from 0.137.0 to 0.138.0 (#1724) (473e9a16)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1721) (c78d9fe1)
- ↗️ [patch](deps-dev): Bump release-it from 20.2.0 to 20.2.1 (#1725) (5d5c8d05)

## [2026.7.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.7.0...2026.7.1) (2026-07-07)

### Changements

- 💄 Colonne Externe dans le tableau des organisations

Ajoute une colonne « Externe » avec indicateur ✅/❌ dans le tableau des organisations de la page utilisateur.

### Modifié

- 💄 Add Interne column to user organizations table (#1717) (6ca8f1cd)

## [2026.7.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.6.8...2026.7.0) (2026-07-07)

### Changements

- 💄 Sections repliables dans la page utilisateur

Extrait les listes d'organisations, modérations et historique OIDC dans des composants dédiés, rendus repliables via `<details>` / `<summary>` pour alléger la page.

- ✨ Badges de comptage avec émojis dans les sections utilisateur

Ajoute des badges affichant le nombre d'éléments avec des émojis dans les sections repliables (🏢 organisations, 🛂 modérations, 🔐 connexions) de la page utilisateur.

- ♻️ Extraction des actions membres dans un composant partagé

Extrait le menu d'actions des membres de la table d'une organisation vers un composant `MemberRowActions` réutilisable. Ajoute ce menu à la page des organisations d'un utilisateur avec une visibilité restreinte selon le rôle (visiteur non éditeur).

- ✨ Ajout de la colonne « Type de vérification » dans le tableau des organisations

Affiche le type de vérification de chaque organisation dans une nouvelle colonne du tableau.

### Ajouté

- ✨ Add count badges with emojis to user table sections (#1716) (9c2cdd6e)
- ✨ Add verification type column to organizations table (#1713) (8145c06b)

### Modifié

- 💄 Wrap user table sections in collapsible details/summary (#1715) (d241be93)
- ♻️ Extract MemberRowActions to shared ui component (#1714) (eedb6afa)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump the sentry group with 4 updates (#1707) (bd812603)
- :arrow_upper_right: [patch](deps): Bump pg from 8.21.0 to 8.22.0 (#1710) (cce88a90)

### Divers

- ↗️ [patch](deps): Bump docker/setup-compose-action from 2.2.0 to 2.3.0 (#1703) (8a7a1529)
- ↗️ [patch](deps): Bump cypress-io/github-action from 7.4.0 to 7.4.1 (#1704) (657117b7)
- ↗️ [patch](deps): Bump hono from 4.12.25 to 4.12.27 (#1708) (71f76c07)
- ↗️ [patch](deps): Bump oxc-parser from 0.135.0 to 0.137.0 (#1709) (d280ffb6)
- ↗️ [patch](deps-dev): Bump @electric-sql/pglite from 0.5.2 to 0.5.3 (#1711) (3ffe60ae)
- ↗️ [patch](deps): Bump cypress from 15.17.0 to 15.18.0 in /e2e (#1705) (5520e80c)
- ↗️ [patch](deps): Bump the tailwindcss group across 1 directory with 3 updates (#1699) (8432f304)
- ↗️ [patch](deps-dev): Bump @happy-dom/global-registrator from 20.9.0 to 20.10.6 (#1701) (316471e7)
- ↗️ [patch](deps): Bump ts-dedent from 2.2.0 to 2.3.0 (#1702) (92e76f93)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1698) (c847a041)
- ↗️ [patch](deps-dev): Bump @csmith/release-it-calver-plugin from 2026.6.0 to 2026.6.1 (#1700) (168852e0)

## [2026.6.8](https://github.com/proconnect-gouv/hyyypertool/compare/2026.6.7...2026.6.8) (2026-06-29)

### Changements

- 🛂 Masquage des actions d'édition pour les visiteurs

Les visiteurs (rôle en lecture seule) ne voient plus les actions destructrices (suppression de domaine, réinitialisation d'utilisateur, réinitialisation de vérification d'email). Ces contrôles sont désormais réservés aux éditeurs (modérateurs/administrateurs)

- 🔒 Masquage du bouton « Retraiter » pour les visiteurs

Le bouton de retraitement d'une modération était visible par les visiteurs en lecture seule. Désormais, il ne s'affiche que pour les utilisateurs ayant les droits d'édition.

### Dépendances

- :arrow_upper_right: [patch](deps): Bump oxc-parser (#1685) (302b79d9)

### Divers

- ↗️ [patch](deps): Bump cypress from 15.15.0 to 15.17.0 in /e2e (#1680) (de8e8c85)
- 🛂 Hide reprocess button from visitors (#1697) (7eabb975)
- 🛂 Hide editor actions from visitors (#1696) (a634cf29)
- ↗️ [patch](deps-dev): Bump @csmith/release-it-calver-plugin from 2026.4.0 to 2026.6.0 (#1692) (8e15e1be)
- ↗️ [patch](deps): Bump @preact/signals-core from 1.14.2 to 1.14.3 (#1693) (0ca267a2)

## [2026.6.7](https://github.com/proconnect-gouv/hyyypertool/compare/2026.6.6...2026.6.7) (2026-06-26)

### Changements

- 🔒 Restriction de l'interface d'édition aux visiteurs

Les visiteurs ne peuvent plus accéder aux actions d'édition ni effectuer de modifications en base de données. Les droits d'écriture sont désormais réservés aux rôles administrateur et modérateur.

### Divers

- 🛂 restrict DB writes to admin and moderator roles (#1695) (3e40f3da)
- ↗️ [patch](deps): Bump @preact/signals from 2.9.1 to 2.9.2 (#1694) (14de32b6)

## [2026.6.6](https://github.com/proconnect-gouv/hyyypertool/compare/2026.6.5...2026.6.6) (2026-06-24)

### Changements

- ✨ Affichage de la section "Commentaires" uniquement s'il y a au moins un commentaire pour la modération concernée

### Ajouté

- ✨ hide comments section if no comment (#1679) (b8e6f415)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): Bump @electric-sql/pglite (#1691) (cc183369)

### Divers

- ↗️ [patch](deps): Bump rate-limiter-flexible from 11.1.0 to 11.2.0 (#1690) (b367950f)
- ↗️ [patch](deps): Bump actions/checkout from 6.0.3 to 7.0.0 (#1689) (3aacfa75)
- ↗️ [patch](deps): Bump hono from 4.12.23 to 4.12.25 (#1684) (2c56ad47)
- ↗️ [patch](deps): Bump @proconnect-gouv/proconnect.identite.database from 1.5.0 to 1.7.0 (#1686) (bef1372c)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1682) (563311ca)

## [2026.6.5](https://github.com/proconnect-gouv/hyyypertool/compare/2026.6.4...2026.6.5) (2026-06-18)

### Modifié

- 🔧 (auth): update acr values (#1687) (fc6c0604)

## [2026.6.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.6.3...2026.6.4) (2026-06-11)

### Changements

- ✨ Pagination de l'historique de connexion OIDC

L'historique de connexion OIDC sur la page utilisateur est désormais paginé. Les connexions sont affichées par pages de 10, avec des boutons « Précédent » et « Suivant » pour naviguer dans la liste.

### Ajouté

- ✨ users: paginate OIDC connection history on user page (#1678) (47e19c30)

## [2026.6.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.6.2...2026.6.3) (2026-06-11)

### Changements

- ✨ Historique de connexion aux services sur la fiche utilisateur

La fiche utilisateur affiche désormais un tableau de l'historique de connexion aux services ProConnect, chargé de manière asynchrone. Chaque entrée indique la date, le service (nom du client OIDC) et l'organisation utilisée lors de la connexion.

### Ajouté

- ✨ users: surface OIDC connection history on user page (#1673) (2c17b2c4)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump tsx from 4.22.3 to 4.22.4 (#1677) (546ebe6a)
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite.database (#1674) (939da198)
- :arrow_upper_right: [patch](deps-dev): Bump @electric-sql/pglite (#1676) (8d1c7e9b)
- :arrow_upper_right: [patch](deps): Bump oxc-parser (#1675) (b37faa84)

### Divers

- ↗️ [patch](deps): Bump type-fest from 5.6.0 to 5.7.0 (#1671) (c23156ff)

## [2026.6.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.6.1...2026.6.2) (2026-06-10)

### Changements

- ✨ Badges de caractéristiques dans les fiches organisation

La section « Caractéristiques » des fiches organisation affiche désormais des badges synthétiques : type de service public (administration d'État, collectivité…), statut de diffusion, état d'activité (en activité / fermé), siège social ou établissement secondaire, et éligibilité à la vérification dirigeant.

### Ajouté

- ✨ about: add characteristics badges to org and user panels (#1672) (68b933e7)

### Modifié

- ♻️ moderations: replace SSR modal shells with self-contained Preact islands (#1627) (242dad76)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite from 8.1.0 to 9.1.2 (#1663) (617dc129)
- :arrow_upper_right: [patch](deps): Bump the sentry group across 1 directory with 4 updates (#1662) (e677fe8b)

### Divers

- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1667) (9742a301)
- ↗️ [patch](deps-dev): Bump release-it from 20.0.1 to 20.2.0 (#1669) (302b29c1)
- ↗️ [patch](deps): Bump @proconnect-gouv/proconnect.identite from 9.1.2 to 9.1.3 (#1668) (b4ef7abe)
- ↗️ [patch](deps): Bump @hono/node-server from 2.0.3 to 2.0.4 (#1666) (14fa4671)
- ↗️ [patch](deps): Bump @preact/signals from 2.9.0 to 2.9.1 (#1664) (85c329a2)
- ↗️ [patch](deps-dev): Bump @electric-sql/pglite from 0.3.16 to 0.4.3 (#1543) (0916a54f)

## [2026.6.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.6.0...2026.6.1) (2026-06-04)

### Changements

- 💬 Corrige coquille dans email automatique + ajoute "ProConnect" devant lien ProConnect Identité
- ✨ Ajoute un lien sur l'email d'un membre de l'organisation qui vers le profil du membre

### Ajouté

- ✨ Add end_user_reason and allow_editing fields to moderation (#1652) (71b4d380)
- ✨ Make member email a link to user profile (#1653) (e8ab071b)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump oxc-parser (#1659) (a8456778)
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action (#1655) (19db1c6a)
- :arrow_upper_right: [patch](deps): Bump actions/checkout (#1656) (192a8f50)
- :arrow_upper_right: [patch](deps): Bump hono from 4.12.21 to 4.12.23 (#1660) (97ce6566)
- :arrow_upper_right: [patch](deps): Bump the sentry group with 4 updates (#1658) (438d5e40)
- :arrow_upper_right: [patch](deps): Bump tsx from 4.21.0 to 4.22.3 (#1648) (9c68391d)

### Divers

- 💬 Corrects typo in the automated email (#1654) (bf09e6d7)
- ↗️ [patch](deps): Bump preact-render-to-string from 6.6.7 to 6.7.0 (#1645) (6720a912)

## [2026.6.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.12...2026.6.0) (2026-06-01)

### Ajouté

- ✨ create-island: add children support (#1641) (0c4d3831)
- ✨ create-island: add children support (74087f04)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite (#1643) (a7fe42c3)

### Divers

- 📦️ Upgrade @proconnect-gouv/proconnect.identite (#1651) (4be473ce)
- Revert "✨ create-island: add children support" (e4664e76)
- ↗️ [patch](deps): Bump hono from 4.12.18 to 4.12.21 (#1644) (678569aa)
- ↗️ [patch](deps-dev): Bump typescript from 6.0.2 to 6.0.3 (#1642) (9e53015d)
- ↗️ [patch](deps): Bump pg from 8.20.0 to 8.21.0 (#1639) (eb396231)
- ↗️ [patch](deps): Bump preact from 10.29.1 to 10.29.2 (#1637) (2aff0e53)
- ↗️ [patch](deps): Bump openid-client from 6.8.2 to 6.8.4 (#1640) (7318dd2f)
- ↗️ [patch](deps): Bump tailwind-merge from 3.5.0 to 3.6.0 (#1638) (9241f2a9)
- ↗️ [patch](deps): Bump @preact/signals-core from 1.13.0 to 1.14.2 (#1635) (2b36e760)
- ↗️ [patch](deps): Bump zod from 4.3.6 to 4.4.3 (#1614) (5c03b042)
- ↗️ [patch](deps-dev): Bump prettier-plugin-gherkin from 3.1.3 to 4.0.0 (#1636) (f16c91e5)

## [2026.5.12](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.11...2026.5.12) (2026-05-28)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump jose from 6.2.2 to 6.2.3 (#1633) (e7b09a21)
- :arrow_upper_right: [patch](deps): Bump @hono/zod-validator (#1634) (4bdff064)

### Divers

- ↗️ [patch](deps): Bump @hono/node-server from 2.0.1 to 2.0.3 (#1630) (bced4b42)
- feat(hyyyperbase): add end_user_reason column to response_templates (#1632) (a16cfb4d)
- ↗️ [patch](deps): Bump @types/bun from 1.3.13 to 1.3.14 (#1629) (4c01416e)
- ↗️ [patch](deps): Bump docker/setup-compose-action from 2.1.0 to 2.2.0 (#1631) (3d3c92e8)

## [2026.5.11](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.10...2026.5.11) (2026-05-27)

### Changements

- ✨ Ajout d'un champ "raison du refus" et d'un interrupteur "autoriser la modification"

Il est désormais possible de saisir une raison de refus à destination de l'utilisateur lors du traitement d'une modération. Un interrupteur permet également d'activer ou désactiver la modification de la demande par l'utilisateur.

### Ajouté

- ✨ Add input "reason refusal for user" (#1628) (bd835bf0)

## [2026.5.10](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.9...2026.5.10) (2026-05-21)

### Changements

- 🔧 Limite de débit configurable via variable d'environnement

Le seuil de requêtes autorisées par la limite de débit est désormais configurable via la variable d'environnement `RATE_LIMIT_POINTS` (valeur par défaut : 120).

### Modifié

- 🔧 rate-limit: add RATE_LIMIT_POINTS env var with 120 default (#1626) (9f49e2b3)

### Divers

- ↗️ [patch](deps): Bump the tailwindcss group across 1 directory with 2 updates (#1625) (36d396c3)
- ↗️ [patch](deps): Bump cypress from 15.14.2 to 15.15.0 in /e2e (#1623) (7daf759c)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1624) (d38f48c6)

## [2026.5.9](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.8...2026.5.9) (2026-05-18)

### Changements

- 💄 Amélioration du mode sombre sur les boutons et la liste déroulante

Les boutons primaires, colorés (danger, succès, avertissement) et les variantes secondaires/tertiaires sont désormais correctement affichés en mode sombre. La liste déroulante du filtre de modération utilise maintenant les tokens du système de design pour s'adapter automatiquement au thème.

### Modifié

- 💄 button: add dark mode support and extract dropdown component (#1622) (5a9d516d)

## [2026.5.8](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.7...2026.5.8) (2026-05-18)

### Changements

- 🔒 Limitation du débit par adresse IP

Ajout d'un middleware de limitation du débit (rate limiting) basé sur l'adresse IP, afin de bloquer les scanners et scrapers malveillants. Les compteurs sont stockés dans une table PostgreSQL non journalisée (`UNLOGGED`) pour des performances optimales. La fonctionnalité est activée via le flag `FEATURE_RATE_LIMIT_BY_IP`.

### Corrigé

- 🔒️ rate-limit: add IP-based rate limiting via RateLimiterPostgres (#1621) (0e22a72d)

## [2026.5.7](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.6...2026.5.7) (2026-05-18)

### Changements

- ✨ Tri par date de création explicite par défaut

La recherche par défaut inclut désormais `sort:created-asc` afin de rendre explicite l'ordre de tri appliqué. Le filtre par défaut est maintenant `is:pending -type:non_verified_domain sort:created-asc`.

### Ajouté

- ✨ moderations: make default sort order explicit (#1620) (72117b7b)

## [2026.5.6](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.5...2026.5.6) (2026-05-18)

### Changements

- ✨ Tri des colonnes dans la liste des modérations

Il est désormais possible de trier la liste des modérations en cliquant sur l'en-tête de n'importe quelle colonne. Un second clic inverse l'ordre de tri. Le tri est persisté dans l'URL et se combine avec les filtres existants.

### Ajouté

- ✨ mocks: replace agentconnect MockServer with dev route (#1608) (97f94d33)
- ✨ moderations: add column sort with SortHeaderIsland (2) (#1606) (976b3978)
- ✨ moderations: add column sort with SortHeaderIsland (#1604) (e864945c)

### Modifié

- ♻️ island: auto-load nonce from request context (#1605) (6bdb3963)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump peaceiris/actions-gh-pages (#1615) (5e479219)
- :arrow_upper_right: [patch](deps): Bump dotenv from 17.3.1 to 17.4.2 (#1616) (1f54707b)
- :arrow_upper_right: [patch](deps-dev): Bump prettier from 3.8.1 to 3.8.3 (#1618) (39b0d0c4)

### Divers

- ↗️ [patch](deps-dev): Bump release-it from 19.2.4 to 20.0.1 (#1611) (2c882deb)
- ↗️ [patch](deps): Bump oxc-parser from 0.117.0 to 0.129.0 (#1613) (cc5c7405)
- ↗️ [patch](deps): Bump htmx.org from 2.0.8 to 2.0.10 (#1612) (0ca9d516)
- 🧹 mock: replace entreprise.api.gouv.fr MockServer with **_dev_** Hono route (#1610) (b921fe6c)
- 🧹 mock: replace api.crisp.chat MockServer with **_dev_** Hono route (#1609) (6e32fa74)
- ⚰️ mocks: remove support.etalab.gouv.fr MockServer (#1607) (4107c1e2)

## [2026.5.5](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.4...2026.5.5) (2026-05-12)

### Changements

- 🐛 Correction de l'en-tête Cache-Control sur les assets statiques

L'en-tête `Cache-Control: public, max-age=31536000, immutable` n'était jamais envoyé sur les ressources statiques en production. Le middleware `cache_immutable` vérifiait `c.finalized` après `serveStatic`, ce qui court-circuitait systématiquement l'ajout de l'en-tête. La note de version associée a été perdue lors d'une manipulation de l'historique git, d'où cette nouvelle release.

### Corrigé

- 🐛 cache: fix immutable middleware never setting cache-control header (#1603) (a1714f08)

## [2026.5.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.3...2026.5.4) (2026-05-12)

### Changements

- 🐛 Correction de l'en-tête Cache-Control sur les assets statiques

L'en-tête `Cache-Control: public, max-age=31536000, immutable` n'était jamais envoyé sur les ressources statiques en production, car le middleware vérifiait à tort `c.finalized` après la réponse de `serveStatic`. Les assets (polices, icônes, scripts) sont désormais correctement mis en cache côté navigateur.

- 💄 Améliore le mode dark des templates de réponses + correction accents manquants
- 🐛 Correction du seed des modèles de réponse

Le pattern glob `[!index]*.ts` était interprété comme une classe de caractères et excluait silencieusement 6 modèles de réponse du seed. Ces 6 templates manquants sont désormais correctement chargés et insérés en base de données.

### Modifié

- 💄 Improves dark mode and adds missing accents (#1598) (2796e542)

### Corrigé

- 🐛 cache: fix immutable middleware never setting cache-control header (#1601) (828cfa50)
- 🐛 seed: fix glob silently skipping 6 response templates (#1602) (5d24cead)

## [2026.5.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.2...2026.5.3) (2026-05-12)

### Ajouté

- ✨ response-templates: add delete action (#1600) (b71adc6b)
- ✨ filter moderations by decision status (is:accepted/rejected/reopened) (#1594) (9c7765db)
- ✨ inapp editable response template (#1381) (5de929d6)

### Modifié

- 💄 avoid submiting empty content (#1597) (c0534389)
- 💄 use alpha order on response type list (#1596) (3ac3e5eb)
- 💄 use text xl on response type detail input title (#1595) (3ebc249d)

### Corrigé

- 🐛 use reason id as selector (#1599) (a6c5f055)

## [2026.5.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.1...2026.5.2) (2026-05-07)

### Changements

- 💄 Répare le bouton copier + améliorations visuelles mineures
- 💄 Répare le hover en dark mode

### Modifié

- 🔧 (web): move dark mode to client file script (#1588) (fa3cb916)
- 💄 Fix hover on dark mode (#1578) (85ce80e1)
- 💄 Minor UX improvment + copy button repair (#1589) (ee3a3cd0)

### Divers

- ↗️ [patch](deps): Bump type-fest from 5.4.4 to 5.6.0 (#1591) (553f927f)
- ↗️ [patch](deps-dev): Bump prettier-plugin-tailwindcss from 0.7.2 to 0.8.0 (#1590) (c76e81e8)
- ↗️ [patch](deps): Bump preact from 10.29.0 to 10.29.1 (#1593) (094f60dc)
- ↗️ [patch](deps): Bump youch from 4.1.0 to 4.1.1 (#1586) (8cca2390)
- ↗️ [patch](deps-dev): Bump @csmith/release-it-calver-plugin from 2026.3.11 to 2026.4.0 (#1584) (98b43332)
- Bump hono from 4.12.14 to 4.12.18 in /packages/hono-slotify (#1587) (b00266a3)
- ↗️ [patch](deps): Bump actions/labeler from 6.0.1 to 6.1.0 (#1580) (545ab606)
- ↗️ [patch](deps): Bump @testing-library/cypress from 10.1.0 to 10.1.3 in /e2e (#1582) (bdb891bc)
- ↗️ [patch](deps): Bump cypress-io/github-action from 7.1.10 to 7.3.0 (#1579) (32ea8c79)
- ↗️ [patch](deps): Bump cypress from 15.14.1 to 15.14.2 in /e2e (#1581) (f8c61a31)
- ↗️ [patch](deps): Bump preact-render-to-string from 6.6.6 to 6.6.7 (#1585) (a6e71f1d)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1583) (62c5347c)

## [2026.5.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.5.0...2026.5.1) (2026-05-05)

### Changements

- 💄 Améliore le dark mode

### Modifié

- 💄 Improve dark mode contrast and readability (#1577) (12f95aba)

## [2026.5.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.4.4...2026.5.0) (2026-05-05)

### Changements

- ✨ Supprime le nom et prénom du modérateur dans la signature des e-mails de refus de modération
- 💄 Ajout du mode sombre à l'application

### Ajouté

- ✨ Delete first name and surname from rejection emails (#1576) (7478dc9d)

### Modifié

- 💄 Add dark mode (#1569) (21303af9)

### Divers

- ↗️ [patch](deps-dev): Bump @csmith/release-it-calver-plugin from 2023.12.0 to 2026.3.11 (#1565) (9aca836e)
- ↗️ [patch](deps): Bump actions/setup-node from 6.3.0 to 6.4.0 (#1562) (ca16e6fb)
- ↗️ [patch](deps): Bump cypress from 15.13.1 to 15.14.1 in /e2e (#1573) (13efedd9)
- ↗️ [patch](deps): Bump cypress-io/github-action from 7.1.9 to 7.1.10 (#1570) (a1ea6142)
- ↗️ [patch](deps): Bump @types/bun from 1.3.11 to 1.3.13 (#1572) (9e23e0f6)
- ↗️ [patch](deps): Bump @hono/node-server from 1.19.11 to 2.0.0 (#1574) (e27b6ad2)
- ↗️ [patch](deps-dev): Bump @happy-dom/global-registrator from 20.8.8 to 20.9.0 (#1575) (e78e723d)
- ↗️ [patch](deps): Bump typescript from 6.0.2 to 6.0.3 in /e2e (#1571) (869e3a74)
- ↗️ [patch](deps): Bump the tailwindcss group across 1 directory with 2 updates (#1568) (feb394c7)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1567) (d71f0ede)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1563) (b44d5223)
- ↗️ [patch](deps): Bump @preact/signals from 2.8.2 to 2.9.0 (#1566) (1907eefe)

## [2026.4.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.4.3...2026.4.4) (2026-04-22)

### Changements

- ✨ Améliorations visuelles à la suite de la suppression du DSFR
- ✨ Fix le bug du menu à trois points, ouverture par le haut
- 🐛 Correction d'un problème d'affichage où une error affichée silencieusement aucune liste dirigeant

### Modifié

- 💄 Open the three-dot menu from the top (#1561) (e3421a80)
- 💄 UI improvements following the removal of DSFR (#1560) (2af1db1b)

### Corrigé

- 🐛 fix expired API token silently showing "no leaders list" (#1548) (78f27c24)

### Divers

- Bump hono from 4.12.9 to 4.12.14 (#1558) (21ba10da)
- ↗️ [patch](deps-dev): Bump drizzle-kit from 0.31.9 to 0.31.10 (#1554) (1dd0cae7)
- ↗️ [patch](deps): Bump @proconnect-gouv/proconnect.identite from 5.0.0 to 7.0.0 (#1551) (27c13f2a)
- ↗️ [patch](deps): Bump jose from 6.2.1 to 6.2.2 (#1552) (fb66538a)
- ↗️ [patch](deps): Bump actions/upload-artifact from 7.0.0 to 7.0.1 (#1549) (528e0ba0)
- ↗️ [patch](deps): Bump drizzle-orm from 0.45.1 to 0.45.2 (#1553) (222366dd)
- ↗️ [patch](deps): Bump cypress from 15.13.0 to 15.13.1 in /e2e (#1550) (e6c18003)

## [2026.4.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.4.2...2026.4.3) (2026-04-14)

### Changements

- ✨ Ajout du libellé pour tranche_effectifs_unite_legale

J'ai importé les libellés manuellement car `organization` ne contenait pas le libelle de `cached_tranche_effectifs_unite_legale`.

### Ajouté

- ✨ Add libelle for tranche effectif unite legale (#1520) (f751ae3e)

### Divers

- ↗️ (deps): Bump typescript 6.0.2 (#1547) (e76433d3)
- ↗️ [patch](deps-dev): Bump @types/pg from 8.18.0 to 8.20.0 (#1544) (24629bc3)
- ↗️ [patch](deps): Bump @types/bun from 1.3.10 to 1.3.11 (#1542) (da47f398)
- ↗️ [patch](deps): Bump @proconnect-gouv/\* (bea5966b)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1539) (c90573a7)

## [2026.4.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.4.1...2026.4.2) (2026-04-08)

### Changements

- 🐛 Correction du filtre `service:` positif dans la liste des modérations

Le filtre `service:NomApp` était silencieusement ignoré par la requête : `parse_q` renseignait bien `sp_names` mais la couche SQL ne le lisait pas. La liste affichait toutes les modérations au lieu de celles du service demandé.

### Corrigé

- 🐛 Fix pagination buttons broken by hx-trigger leak (#1519) (cecaf90f)
- 🐛 positif ignoré dans la liste des modérations (#1538) (29875a78)

## [2026.4.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.4.0...2026.4.1) (2026-04-08)

### Changements

- ✨ Filtre : suppression automatique des tags is/type lors d'une recherche par champ

Lors d'une recherche par email, SIRET ou modérateur via les champs dédiés, les filtres `is:pending` et `-type:non_verified_domain` présents dans le hyyyper filter sont désormais automatiquement supprimés. Cela évite des combinaisons de filtres incohérentes qui cachaient silencieusement des résultats.

### Ajouté

- ✨ filter: clear is/type tags when using dedicated search fields (#1536) (d3a5b0e5)

## [2026.4.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.3.5...2026.4.0) (2026-04-07)

### Changements

- 💄 Migration des composants DSFR vers Tailwind CSS + tailwind-variants

Remplacement des classes DSFR (fr-tag, fr-alert, fr-card, fr-btn--close, target=\_blank::after) par des composants tv() réutilisables. Ajout des icônes d'alerte, du lien externe et du bouton de fermeture via mask-image CSS. Les pages utilisateurs et organisations utilisent désormais card() avec des grilles responsives.

### Modifié

- 💄 ui: replace dsfr with custom tailwind theme (#1508) (7be2dffa)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action (#1521) (b500cd50)
- :arrow_upper_right: [patch](deps): Bump the sentry group with 4 updates (#1524) (a3a1c402)
- :arrow_upper_right: [patch](deps): Bump cypress in /e2e (#1512) (fd70667e)

### CI/CD

- 👷 add the team routes tests (#1518) (7d901c9e)

### Divers

- ↗️ [patch](deps): Bump cypress from 15.12.0 to 15.13.0 in /e2e (#1523) (f57afffb)
- ↗️ [patch](deps): Bump hono from 4.12.7 to 4.12.9 (#1525) (b0f3ba63)
- ↗️ [patch](deps-dev): Bump @happy-dom/global-registrator from 20.8.3 to 20.8.8 (#1526) (fd6d49ba)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1513) (b378b468)
- ↗️ [patch](deps): Bump cypress-io/github-action from 7.1.7 to 7.1.8 (#1510) (020eb1f4)
- ↗️ [patch](deps): Bump the tailwindcss group with 2 updates (#1514) (86ba810e)
- ↗️ [patch](deps): Bump preact from 10.28.4 to 10.29.0 (#1517) (46befda4)

## [2026.3.5](https://github.com/proconnect-gouv/hyyypertool/compare/2026.3.4...2026.3.5) (2026-03-24)

### Changements

- ✨ Ajout de trois nouvelles réponses type

- Demande de précisions sur l’usage du compte
- Demande de rattachement à la Fondation « Institut Français »
- Demande de justification du lien entre organisation choisie & organisation du domaine e-mail

### Ajouté

- ✨ Add new response type (#1509) (39deaf93)

## [2026.3.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.3.3...2026.3.4) (2026-03-19)

### Ajouté

- ✨ better hyyyper search bar ux (#1500) (ab9dcae7)
- ✨ The Hyyyper input filter (#1497) (939f23d1)
- ✨ refresh tables on browser back navigation (#1499) (7d2770da)
- ✨ add a filter to exclude service by name (#1496) (8d06e8c1)

### Modifié

- 🔧 make moderations poll interval configurable via POLL_INTERVAL env var (#1498) (d629f0d9)

### Divers

- ↗️ [patch](deps): Bump cypress-io/github-action from 7.1.5 to 7.1.7 (#1502) (947b1e34)
- ↗️ [patch](deps): Bump oven-sh/setup-bun from 2.1.3 to 2.2.0 (#1501) (2c8d4f09)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1503) (7ab8ad9e)
- ↗️ [patch](deps-dev): Bump @electric-sql/pglite from 0.3.15 to 0.3.16 (#1504) (334e422c)
- ↗️ [patch](deps): Bump oxc-parser from 0.116.0 to 0.117.0 (#1505) (5da13c31)
- ↗️ [patch](deps-dev): Bump @happy-dom/global-registrator from 20.6.3 to 20.8.3 (#1506) (57f4f411)
- ↗️ [patch](deps): Bump @preact/signals from 2.8.1 to 2.8.2 (#1507) (2b826305)
- ↗️ [patch](deps): Bump @proconnect-gouv/proconnect.identite.database from 1.3.0 to 1.4.0 (#1494) (1874feb7)
- ↗️ [patch](deps): Bump youch from 3.3.4 to 4.1.0 (#1465) (92b7e7ad)
- ↗️ [patch](deps): Bump pg from 8.19.0 to 8.20.0 (#1495) (11fd5505)
- Bump hono from 4.12.5 to 4.12.7 (#1491) (fc8738e9)
- ↗️ [patch](deps): Bump @gouvfr/dsfr from 1.14.3 to 1.14.4 (#1493) (79ea4d1c)
- ↗️ [patch](deps): Bump docker/setup-compose-action from 2.0.0 to 2.1.0 (#1485) (19c914b5)
- ↗️ [patch](deps): Bump @types/bun from 1.3.9 to 1.3.10 (#1489) (617277e0)
- ↗️ [patch](deps): Bump oxc-parser from 0.112.0 to 0.116.0 (#1490) (bd956af6)
- ↗️ [patch](deps-dev): Bump @types/pg from 8.16.0 to 8.18.0 (#1488) (e77add09)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1487) (375bf824)
- ↗️ [patch](deps): Bump oven-sh/setup-bun from 2.1.2 to 2.1.3 (#1486) (2cdd802f)
- 💼 update workspace (430d9063)
- 🛂 Guard find_active_user with isNull(sub) (#1484) (37dd8487)
- 🛂 auth: guarantee hyyyper_user is always set after authorized() (#1483) (0f2a31f2)
- Bump hono from 4.12.5 to 4.12.7 in /bin (#1482) (2ae2b941)

## [2026.3.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.3.2...2026.3.3) (2026-03-10)

### Changements

- ✨ Sépare le titre du composant `<About>`

En séparant le titre du composant cela permet de mieux gérer si l'on intégre un lien ou non vers le détail des informations. Cela provoquait un bug car sur la page d'information de l'organisation, le titre renvoyait vers le même lien que celui qu'on consultait.

J'en ai profité pour remplacer les `<h3>` par des `<h2>` dans un souci de cohérence HTML (cela permet d'améliorer l'accessibilité).

- ♻️ Suppression de l'intégration Zammad

Zammad n'est plus utilisé par l'équipe. Suppression de l'ensemble du code lié à Zammad : client API, composants UI, routes (assets, health check), variables d'environnement et logique de ticket dans le flux de rejet des modérations. Les anciennes modérations avec un ticket Zammad sont désormais traitées comme sans ticket, et une nouvelle conversation Crisp est créée à la place.

### Ajouté

- ✨ Add team management feature with role-based access control (#1477) (9f1a429d)
- ✨ (hyyyyperbase) add as_god to bypass authorization in tests (42e6cf83)
- ✨ (moderations) populate moderator filter from DB + env (bd2e89ce)
- ✨ Separates title from component (#1473) (fbbd4696)
- ✨ Add tranche_effectifs_unite_legale to organization component (#1449) (5ac84269)

### Modifié

- 🔧 rename DATABASE_URL to PROCONNECT_IDENTITE_DATABASE_URL (#1476) (16eecdef)
- ♻️ (config) restore origin/main env bindings pattern (29a834d8)
- ♻️ (middleware) simplify set_hyyyper_pg to accept pre-created drizzle (13a58ca8)
- ♻️ refactor(config): reorganize configuration and middleware structure (#1474) (ae3003b6)

### Supprimé

- 🔥 Delete .eslintrc (#1478) (5787e70d)
- 🔥 (hyyyperbase) drop Row-Level Security (#1475) (ae2c1a88)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump oven-sh/setup-bun (#1456) (80aa7117)
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action (#1455) (99788388)
- :arrow_upper_right: [patch](deps): Bump docker/setup-compose-action (#1454) (96ae9676)
- :arrow_upper_right: [patch](deps): Bump actions/upload-artifact (#1453) (fcc98937)
- :arrow_upper_right: [patch](deps): Bump actions/setup-node (#1452) (ba108ed8)
- :arrow_upper_right: [patch](deps): Bump the tailwindcss group with 2 updates (#1462) (c9bb58df)
- :arrow_upper_right: [patch](deps): Bump @preact/signals (#1464) (439d08a5)
- :arrow_upper_right: [patch](deps): Bump pg from 8.18.0 to 8.19.0 (#1463) (5df6f746)

### Divers

- chore: make typescript happy (b72c8208)
- chore: make typescript happy (cf6b6599)
- chore: make prettier happy (01be9714)
- 🛂 (auth) dual authorization via env ALLOWED_USERS + hyyyperbase users (8d222fb1)
- 🩹 (hyyyperbase) trim README, use as_god in seed, fix Tx type (939fac21)
- feat(hyperbase): the hyper data layer (#867) (8bc39f50)
- ↗️ [patch](deps): Bump @badeball/cypress-cucumber-preprocessor from 24.0.0 to 24.0.1 in /e2e (#1457) (d078c5c6)
- ↗️ [patch](deps): Bump cypress from 15.10.0 to 15.11.0 in /e2e (#1459) (23fc4927)
- ⚰️ Delete dead url sirene.fr (#1450) (0757e56e)
- Bump @hono/node-server from 1.19.9 to 1.19.10 in /sources/web (#1471) (301aeb86)
- Bump hono from 4.12.2 to 4.12.5 (#1469) (49e08f32)
- ↗️ [patch](deps): Bump the sentry group with 4 updates (#1461) (163fb66a)
- ↗️ [patch](deps): Bump pg from 8.18.0 to 8.19.0 in /e2e (#1460) (db710af3)
- ↗️ [patch](deps): Bump @proconnect-gouv/proconnect.identite.database from 1.2.0 to 1.3.0 in /e2e (#1458) (8a26f0ff)
- 🚮 remove zammad integration (#1445) (f6184bdd)
- 🚮 officialy remove @~/core (#1447) (0468ae93)

## [2026.3.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.3.1...2026.3.2) (2026-03-03)

### Changements

- 🐛 Mise à jour des membres liés lors du changement de type de vérification d'un domaine

Le PATCH d'un domaine utilise désormais `MarkDomainAsVerified` pour mettre à jour les liens `users_organizations` des membres dont l'email correspond au domaine vérifié. Auparavant, seul le champ `verification_type` du domaine était modifié sans impact sur les membres.

### Corrigé

- 🐛 linked member updated when patching email domain (#1446) (b604e84c)

## [2026.3.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.3.0...2026.3.1) (2026-03-02)

### Changements

- 🐛 Restauration de l'identité opérateur Crisp dans les notifications de modération

Les messages envoyés via Crisp lors de la validation ou du rejet d'une modération incluent désormais l'identité complète de l'opérateur (avec `user_id`), permettant une attribution correcte dans l'interface Crisp.

- 🐛 Retour des prefix devant les filtres qui caches des infos

### Corrigé

- 🐛 restore Crisp moderator identity on notifications (#1444) (27a020ff)
- 🐛 revert to visible hide prefix on filters (#1443) (4df1b087)

## [2026.3.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.13...2026.3.0) (2026-03-02)

### Changements

- ♻️ Envoie de notification de modération traitée a travers Crisp

La notification de modération traitée est envoyée dans la conversation de Crisp existante.

Commit [439ec12](https://github.com/proconnect-gouv/hyyypertool/commit/439ec12b81cc6b60703f703af49b17b05a62d47d)

### Corrigé

- 🐛 update the moderation ticket if created at processed (#1442) (af6c9dbe)

### Divers

- refactor(moderations): send moderation done through crisp (#1441) (439ec12b)

## [2026.2.13](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.12...2026.2.13) (2026-02-27)

### Changements

- 🐛 Correction du retraitement des modérations

Lors du retraitement d'une modération, le statut passe désormais à "reopened" au lieu de rester inchangé. Cela permet de mieux suivre les modérations qui ont été rouvertes pour retraitement.

### Corrigé

- 🐛 moderations: set status to reopened when reprocessing (#1440) (3ee50623)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump preact-render-to-string (#1437) (937be5cf)
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.api_entreprise (#1435) (db4329ff)
- :arrow_upper_right: [patch](deps): Bump tailwind-merge (#1436) (cebefd14)
- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator (#1438) (2d8c4866)
- :arrow_upper_right: [patch](deps): Bump preact from 10.28.3 to 10.28.4 (#1439) (7a806c58)

## [2026.2.12](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.11...2026.2.12) (2026-02-27)

### Changements

- 🐛 Correction du doublon add_domain dans le formulaire de validation

Remplacement des composants serveur (radio + checkbox) par un island Preact dans la modale d'acceptation de modération. Cela corrige un bug où deux champs `add_domain` étaient envoyés simultanément, provoquant une erreur de validation Zod.

- 💄 Simplifie les filtres de modération

Supprime les icônes visuelles (œil/œil barré) des cases à cocher des filtres de la page de modération pour simplifier l'interface utilisateur.

### Ajouté

- ✨ Refactor member and domain picker into unified island component (#1432) (ab1cb165)

### Modifié

- 💄 simplify moderations filter (#1434) (0a5eecf9)

## [2026.2.11](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.10...2026.2.11) (2026-02-27)

### Changements

- 🐛 Correction de la vérification de domaine pour les membres existants

Correction de l'ajout de domaines vérifiés afin que les types de vérification des membres existants soient correctement mis à jour via le mécanisme d'assignation par domaine.

### Ajouté

- ✨ Automate domain verification when adding authorized domains (#1433) (7cdbdb91)

## [2026.2.10](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.9...2026.2.10) (2026-02-26)

### Changements

- 🐛 Correction des erreurs htmx liées aux extensions

Suppression de l'extension `chunked-transfer` qui provoquait des `SyntaxError`
en production lors du swap de réponses HTML contenant des scripts d'îlots Preact
tronqués. Correction de l'ordre de chargement du script `htmx-ext-debug` pour
éviter les erreurs « htmx is not defined » dans les tests Cypress.

- 🐛 Correction du chargement du script de débogage htmx

Le script htmx-ext-debug étaitIncorrectement chargé en préproduction
lorsque la variable d'environnement DEPLOY_ENV était définie à "preview".
Le correctif utilise maintenant NODE_ENV pour charger le script uniquement
en dehors de l'environnement de production.

### Corrigé

- 🐛 fix(htmx): load debug script in non-production environments (#1430) (e13f88fe)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump the tailwindcss group with 2 updates (#1423) (44333275)

### Divers

- fix(htmx): remove hx-include for non-existent DOM elements (#1431) (423d4907)
- Revise security policy and add reporting guidelines (4d32fd42)

## [2026.2.9](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.8...2026.2.9) (2026-02-26)

### Changements

- ✨ Ajout des détails d'erreur dans les notifications
- ♿ Amélioration de l'accessibilité des tableaux avec des ancres et navigation clavier

### Ajouté

- ✨ Mount islands on htmx:load for HTMX content swaps (#1427) (574bb1cd)
- ✨ Add error details to notifications with collapsible section (#1428) (0a536072)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump the sentry group with 4 updates (#1422) (68a8a3a5)
- :arrow_upper_right: [patch](deps): Bump dotenv from 17.2.4 to 17.3.1 (#1424) (b0f86177)
- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator (#1425) (48bc988c)
- :arrow_upper_right: [patch](deps): Bump tailwind-merge (#1426) (1ee323fb)
- :arrow_upper_right: [patch](deps): Bump hono-sessions (#1417) (9abc23f4)

### Divers

- ♿ Improve table accessibility with proper anchor links and keyboard navigation (#1429) (0ee49ade)
- 🧪 add e2e test for external member validation with notification and domain (#1420) (4c0df07f)
- use fast-check to cover more posibilities (#1419) (caf4f834)
- Bump hono from 4.11.9 to 4.11.10 in /bin (#1418) (9c100e43)

## [2026.2.8](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.7...2026.2.8) (2026-02-19)

### Changements

- ⬆ Mise à jour de dépendances

- Hyyyyyyypertool utilise @proconnect-gouv/proconnect.identite@1.7.0
- Hyyyyyyypertool utilise @proconnect-gouv/proconnect.identite.database@1.3.0

### Dépendances

- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite.database from 1.2.0 to 1.3.0 (#1416) (8e74b563)
- :arrow_upper_right: [patch](deps): Bump htmx.ext...chunked-transfer (#1411) (ae639a08)
- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator (#1412) (68184ee5)
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action (#1415) (f4194695)
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite from 1.6.2 to 1.7.0 (#1414) (eb01f0cc)
- :arrow_upper_right: [patch](deps): Bump @types/bun from 1.3.8 to 1.3.9 (#1413) (8010796c)
- :arrow_upper_right: [patch](deps): Bump hono from 4.11.7 to 4.11.9 (#1402) (dfe9dfd1)

### Divers

- 👮 fix used node version to 24 (#1410) (d139cd61)

## [2026.2.7](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.6...2026.2.7) (2026-02-18)

### Changements

- Activation complète de Sentry : tracing, profiling serveur et SDK navigateur pour les Web Vitals, le suivi des assets et le temps de chargement des pages
- Correction de la pagination lors d'une recherche : la page est désormais réinitialisée à 1 sur les listes domaines, organisations et utilisateurs

### Corrigé

- 🐛 Reset page to 1 on search across paginated lists (#1408) (8033787b)

### Supprimé

- 🔥 Remove unnecessary trustedDependencies for @sentry/profiling-node (#1407) (f689b697)

### Divers

- 📈 [sentry] Early init via --import, add profiling + browser SDK (#1406) (b6411517)

## [2026.2.6](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.5...2026.2.6) (2026-02-17)

### Changements

- 🐛 Correction de bug sur la modération des non bloquante

### Corrigé

- 🐛 bug on moderation of already linked members (#1405) (82cdf79c)

## [2026.2.5](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.4...2026.2.5) (2026-02-17)

### Changements

- ♻️ Clarrification du comportement lorsqu'un nouveau membre rejoint une organisation
- ⚡️🐛 Optimisation du filtrage des domaines gratuits et correction du rafraîchissement du tableau des domaines à vérifier

### Modifié

- ⚡️🐛 [domains] Fix table disappearing on refresh and optimize free domain filtering (#1404) (c02bf61a)
- ♻️ remove legacy force join organization (#1393) (78c42a51)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite (#1403) (c8649e11)
- :arrow_upper_right: [patch](deps): Bump type-fest from 5.4.2 to 5.4.4 (#1401) (235cc8bc)
- :arrow_upper_right: [patch](deps): Bump openid-client (#1400) (87d7a892)
- :arrow_upper_right: [patch](deps): Bump pg from 8.17.2 to 8.18.0 (#1399) (db510eb8)
- :arrow_upper_right: [patch](deps): Bump @preact/signals (#1395) (cdb27d2f)
- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator (#1396) (171eb73e)
- :arrow_upper_right: [patch](deps): Bump dotenv from 17.2.3 to 17.2.4 (#1398) (14104183)
- :arrow_upper_right: [patch](deps): Bump @preact/signals-core (#1397) (225dfe73)
- :arrow_upper_right: [patch](deps-dev): Bump drizzle-kit (#1394) (1b583285)
- :arrow_upper_right: [patch](deps): Bump pg from 8.17.2 to 8.18.0 in /e2e (#1385) (a7e85024)
- :arrow_upper_right: [patch](deps): Bump cypress in /e2e (#1388) (112bee0e)
- :arrow_upper_right: [patch](deps): Bump oxc-parser (#1391) (f67b9698)
- :arrow_upper_right: [patch](deps): Bump @types/bun from 1.3.7 to 1.3.8 (#1389) (a68189a3)
- :arrow_upper_right: [patch](deps): Bump preact from 10.28.2 to 10.28.3 (#1387) (5013fbc8)
- :arrow_upper_right: [patch](deps): Bump the sentry group with 2 updates (#1386) (29001121)

### Divers

- 🚥 e2e(mockserver): fix notification verification flakiness (#1392) (b4124b3d)

## [2026.2.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.3...2026.2.4) (2026-02-10)

### Changements

- ✨ Ajout d'un lien de recherche annuaire EHPAD sur la fiche modération

### Modifié

- 🔧 update tailwind config (#1380) (655ba9d1)

### Corrigé

- 🐛 typo in component name (#1374) (0553a4be)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator (#1377) (cd4ce47c)
- :arrow_upper_right: [patch](deps): Bump type-fest from 5.4.1 to 5.4.2 (#1378) (62a00972)
- :arrow_upper_right: [patch](deps): Bump @types/bun from 1.3.6 to 1.3.7 (#1379) (908ae20d)
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action (#1375) (f26a8f9f)
- :arrow_upper_right: [patch](deps): Bump the sentry group with 2 updates (#1376) (dde20550)

### Divers

- feat: add EHPAD link in Investigation actions (#1383) (555c0594)
- ⏪️ e2e: revert build script to use specific database migrator (#1384) (20a74ede)

## [2026.2.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.2...2026.2.3) (2026-02-03)

### Changements

- ✨ use moderation status in moderations table

### Ajouté

- ✨ use moderation status in moderations table (#1372) (88991bf1)

### Corrigé

- 🐛 treat unknown moderation status as exotic moderation type (#1373) (8a19f521)

## [2026.2.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.1...2026.2.2) (2026-02-02)

### Changements

- ✨ Ajoute du tag Domaine d'ordre professionnel lors de l'acceptation de moderations

### Ajouté

- ✨ add ordre_professionnel_domain verification type on accepted moderation (#1370) (49d87602)

### Modifié

- 💄 format the gherkin files with prettier (#1371) (d3ed789f)

## [2026.2.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.2.0...2026.2.1) (2026-02-02)

### Changements

- 🐛 Correction de l'action du bouton "🔄 vérif: verified by coop mediation numerique"

Après confirmation, le bouton "🔄 vérif: verified by coop mediation numerique"
doit bien alterer le champ "verification_type" de la base de données pour y indiquer
"verified_by_coop_mediation_numerique".

### Corrigé

- 🐛 restore verified_by_coop_mediation_numerique action (#1369) (288f88b1)
- 🐛 fix deforestation workflow permissions and scheduled run behavior (#1364) (9b9f667c)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite from 1.4.0 to 1.5.0 (#1368) (f93b1ec4)
- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator from 20.3.7 to 20.3.9 (#1366) (ffbc14d9)
- :arrow_upper_right: [patch](deps): Bump oxc-parser from 0.110.0 to 0.111.0 (#1367) (ff2bf74c)
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite.database from 1.1.0 to 1.2.0 in /e2e (#1365) (fe6373da)

## [2026.2.0](https://github.com/proconnect-gouv/hyyypertool/compare/2026.1.6...2026.2.0) (2026-02-02)

### Changements

- 🐛 Correction d'un problème d'affichage dans la table des membres lorsque le type de vérification n'est pas reconnu

### Corrigé

- 🐛 use safeParse for verification type in members table (#1362) (d3be3b8e)

### Dépendances

- :arrow_upper_right: [patch](deps): Bump zod from 4.3.5 to 4.3.6 (#1354) (30273f38)

### Documentation

- 📝 add release note for verification type fix (#1363) (792f4f6f)

## [2026.1.6](https://github.com/proconnect-gouv/hyyypertool/compare/2026.1.5...2026.1.6) (2026-01-30)

### Changements

- ✨ Ajouter des données partiel FranceConnect sur la page du profile
- 🐛 Autorisation de nom d'utilisateur vide sur les overtures de conversation crisp

### Ajouté

- ✨ add franceconnect section (#1360) (80ad0a3a)

### Corrigé

- 🐛 allow username to be null (#1361) (87a24017)

### Documentation

- 📝 refine the release it changeset examples [skip ci] (#1358) (2b4bec1c)

### Divers

- 🧪 reintroduce hx_url unit tests (#1359) (fdb12ce5)

## [2026.1.5](https://github.com/proconnect-gouv/hyyypertool/compare/2026.1.4...2026.1.5) (2026-01-30)

### Changements

- ✨ Ajouter la possibilité de sélectionner les modérations traitées par chargé de modérations
- 🐛 Correction d'une désynchronisation avec la base de données PCI sur les types de vérifications entre profile et organisation.

### Corrigé

- 🐛 missing extension on changeset files [skip ci] (#1357) (210d6bdc)

## [2026.1.4](https://github.com/proconnect-gouv/hyyypertool/compare/2026.1.3...2026.1.4) (2026-01-30)

### Ajouté

- ✨ use a fixed list of allowed users (#1307) (454b5ea3)

### Modifié

- ⚡ fix lagging script by removing wild intalls (#1356) (40f9c12a)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): Bump @happy-dom/global-registrator (#1355) (92400dda)
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite from 1.2.0 to 1.4.0 (#1352) (13d057d6)
- :arrow_upper_right: [patch](deps): Bump @proconnect-gouv/proconnect.identite.database (#1351) (dec1064b)
- :arrow_upper_right: [patch](deps): Bump @preact/signals (#1350) (3c8bcc43)
- :arrow_upper_right: [patch](deps): Bump actions/checkout (#1345) (c5f6ac50)
- :arrow_upper_right: [patch](deps): Bump cypress-io/github-action (#1346) (32124861)
- :arrow_upper_right: [patch](deps): Bump the sentry group with 2 updates (#1347) (d6f3fabd)
- :arrow_upper_right: [patch](deps-dev): Bump release-it (#1348) (72a7fcdd)
- :arrow_upper_right: [patch](deps-dev): Bump prettier from 3.8.0 to 3.8.1 (#1349) (8e54991d)
- :arrow_upper_right: [patch](deps): bump @gouvfr/dsfr (#1312) (90a742e1)
- :arrow_upper_right: [patch](deps): bump pg from 8.16.3 to 8.17.2 (#1341) (58e0ea68)
- :arrow_upper_right: [patch](deps-dev): bump @happy-dom/global-registrator (#1343) (09bbcf6d)
- :arrow_upper_right: [patch](deps-dev): bump prettier from 3.7.4 to 3.8.0 (#1342) (d69e25cf)
- :arrow_upper_right: [patch](deps): bump @preact/signals-core (#1340) (0050d350)
- :arrow_upper_right: [patch](deps): bump pg from 8.17.1 to 8.17.2 in /e2e (#1331) (4e1dbd44)
- :arrow_upper_right: [patch](deps): bump zod from 4.1.12 to 4.3.5 (#1298) (acfc2a53)
- :arrow_upper_right: [patch](deps-dev): bump @electric-sql/pglite (#1330) (0d7250bf)
- :arrow_upper_right: [patch](deps): bump the sentry group with 2 updates (#1328) (e66cbc78)
- :arrow_upper_right: [patch](deps): bump oxc-parser (#1329) (657ffb1e)
- :arrow_upper_right: [patch](deps): bump preact-render-to-string (#1323) (5769d10f)
- :arrow_upper_right: [patch](deps): bump oxc-parser (#1325) (22dc247b)
- :arrow_upper_right: [patch](deps): bump pg from 8.17.0 to 8.17.1 in /e2e (#1326) (d4413de5)
- :arrow_upper_right: [patch](deps): bump dotenv from 17.2.2 to 17.2.3 (#1324) (270415dc)

### Documentation

- 📝 docs: Update changeset command format in README (7407dcfd)
- 📝 docs: use a fixed list of allowed users [skip ci] (#1344) (9e3fda11)

### Divers

- dependabot: make prettier happy (#1353) (07823b53)
- dependabot: exclude @proconnect-gouv/\* from cooldown (15ba838d)
- chore(deps): bump hono from 4.11.4 to 4.11.7 (#1339) (76f37c74)

## [2026.1.3](https://github.com/proconnect-gouv/hyyypertool/compare/2026.1.2...2026.1.3) (2026-01-23)

### Changements

- Amélioration de l'affichage des commentaires de modération

- Les anciens commentaires s'affichent avec une opacité réduite (50%)
- Le commentaire le plus récent reste à pleine opacité

### Modifié

- :lipstick: improve commentaire section readability with opacity levels (#1317) (9792f739)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): bump release-it (#1321) (0f943b82)
- :arrow_upper_right: [patch](deps): bump the sentry group with 2 updates (#1320) (0373d0a9)
- :arrow_upper_right: [patch](deps): bump cypress-io/github-action (#1318) (13533ed4)
- :arrow_upper_right: [patch](deps): bump pg from 8.16.3 to 8.17.0 in /e2e (#1319) (c549310c)
- :arrow_upper_right: [patch](deps): bump htmx-ext-sse from 2.2.3 to 2.2.4 (#1322) (9201b782)

### Divers

- ↗️ (deps): bump @proconnect-gouv/proconnect.identite.database from 1.1.0 (#1327) (3d46c3da)

## [2026.1.2](https://github.com/proconnect-gouv/hyyypertool/compare/2026.1.1...2026.1.2) (2026-01-21)

### Corrigé

- 🐛 eye icon bug with siblings checkbox (#1316) (e52b98b8)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): bump prettier-plugin-organize-imports (#1314) (02560295)
- :arrow_upper_right: [patch](deps): bump ts-pattern from 5.8.0 to 5.9.0 (#1311) (4b593466)
- :arrow_upper_right: [patch](deps): bump type-fest from 5.3.1 to 5.4.1 (#1315) (0e82ee09)
- :arrow_upper_right: [patch](deps): bump actions/setup-node (#1310) (9cda8d91)
- :arrow_upper_right: [patch](deps): bump cypress in /e2e (#1313) (4beb90cc)
- :arrow_upper_right: [patch](deps): bump oven-sh/setup-bun (#1308) (e3c88ecb)

### Divers

- 🪧 main is the new default branch (142b402a)

## [2026.1.1](https://github.com/proconnect-gouv/hyyypertool/compare/2026.1.0...2026.1.1) (2026-01-21)

### Changements

- Ajout d'un filtre "Filtrer par modérateur" sur la liste des modérations

- Permet de filtrer les modérations par l'adresse email du modérateur (correspondance partielle)
- Coche automatiquement "Voir les demandes traitées" lors de la saisie
- 💄 Utilisation des tags dsfr sur les filtres de la table des modérations

### Ajouté

- ✨ moderations: add moderated by filter (#1293) (39dcb03b)

### Modifié

- 💄 Use DSFR icon size utility classes instead of CSS variable (#1294) (b5688a32)
- 🔧 Add prettier formatting hook to release process (#1292) (c89d0252)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): bump drizzle-kit (#1305) (ecc793b0)
- :arrow_upper_right: [patch](deps-dev): bump @happy-dom/global-registrator (#1303) (f4ae5d34)
- :arrow_upper_right: [patch](deps): bump the sentry group with 2 updates (#1302) (c9086776)
- :arrow_upper_right: [patch](deps): bump @types/bun from 1.2.21 to 1.3.6 (#1304) (ad2f9413)
- :arrow_upper_right: [patch](deps): bump @proconnect-gouv/proconnect.crisp (#1297) (b8e9e3d3)
- :arrow_upper_right: [patch](deps): bump @hono/zod-validator (#1296) (e6ba4cc1)
- :arrow_upper_right: [patch](deps): bump tsx from 4.20.5 to 4.21.0 (#1300) (8573853f)
- :arrow_upper_right: [patch](deps): bump drizzle-orm (#1301) (6575d4a0)
- :arrow_upper_right: [patch](deps): bump cypress in /e2e (#1299) (4db11427)
- ⬆️ Bump hono from 4.10.6 to 4.11.4 (#1291) (a9761d85)

### Divers

- 🚮 did the bun team fixed the duplicat export issue (#1306) (76fc11f8)
- ✅ add missing e2e tests to workflow (#1295) (677fcfc0)
- chore(deps): bump preact from 10.28.0 to 10.28.2 in /sources/web (#1284) (9efba852)

## [2026.1.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.12.4...2026.1.0) (2026-01-09)

### Changements

- Affichage des dates d'ajout et de modification des membres dans le tableau des membres d'une organisation

### Ajouté

- ✨ Add member dates to organization members table (#1283) (6a5b9e75)

### Corrigé

- 🔒️ add cooldown option on dependabot (#1278) (17d644d8)

### Dépendances

- :arrow_upper_right: [patch](deps-dev): bump prettier-plugin-tailwindcss from 0.6.14 to 0.7.2 (#1281) (b411b518)
- :arrow_upper_right: [patch](deps-dev): bump @electric-sql/pglite (#1280) (a38023b3)
- :arrow_upper_right: [patch](deps): bump @hono/node-server (#1275) (9c340d6d)
- :arrow_upper_right: [patch](deps-dev): bump @types/pg (#1276) (2b5a3b71)
- :arrow_upper_right: [patch](deps): bump the tailwindcss group with 2 updates (#1274) (600c823a)
- :arrow_upper_right: [patch](deps): bump drizzle-orm in /e2e (#1273) (883daabd)
- :arrow_upper_right: [patch](deps): bump oven-sh/setup-bun (#1282) (efc61bca)
- :arrow_upper_right: [patch](deps): bump actions/upload-artifact (#1271) (e0a9964f)
- :arrow_upper_right: [patch](deps): bump cypress-io/github-action (#1270) (438e9b05)
- :arrow_upper_right: [patch](deps): bump htmx.ext...chunked-transfer (#1259) (61d4bf24)
- :arrow_upper_right: [patch](deps): bump cypress in /e2e (#1277) (829f2be0)
- :arrow_upper_right: [patch](deps): bump the sentry group with 2 updates (#1272) (9c69b46b)

### Divers

- style: make prettier happy (98ff0780)

## [2025.12.4](https://github.com/proconnect-gouv/hyyypertool/compare/2025.12.3...2025.12.4) (2025-12-11)

### Changements

- Le champs d'ajout de domain est au dessus du tableau

### Modifié

- 🎨 Move add domain component before to add pagination (#1269) (ae8f986c)

## [2025.12.3](https://github.com/proconnect-gouv/hyyypertool/compare/2025.12.2...2025.12.3) (2025-12-11)

### Modifié

- 🔧 fix: remove debug extension from main layout snapshot (52b7022e)
- 🔧 chore: update asset paths to use import map resolution (1029c706)

### Documentation

- 📝 docs: update README and fix asset paths (4d1ccb13)
- 📝 docs: fix CHANGELOG.md formatting (9c98606f)

## [2025.12.2](https://github.com/proconnect-gouv/hyyypertool/compare/2025.12.1...2025.12.2) (2025-12-11)

### Changements

- Un nouveau test de mon release-it changeset

### Modifié

- 🔧 chore: add prettier formatting and improve changeset handling (f06f3a47)

### Documentation

- 📝 docs: add test changeset for release-it (c366e8e4)

## [2025.12.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.12.0...2025.12.1) (2025-12-11)

### Changements

- Nouveau system de collection de changements : release-it-changeset-plugin

### Modifié

- 🔧 fix: move git add to release phase and improve changeset cleanup (8ddc23fb)
- 🔧 fix: update plugin types and changelog extraction logic (d820b5eb)

### Documentation

- 📝 docs: update changelog with recent changes (0ccff78d)

## [2025.12.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.11.2...2025.12.0) (2025-12-11)

### Changements

- Nouveau system de collection de changements : release-it-changeset-plugin

### Ajouté

- ✨ feat: extract release-it plugin types and add gitmoji changelog plugin (#1267) (5fa1ccb1)
- ✨ release-it-changeset-plugin (#1216) (95917842)
- ✨ feat: extract release-it plugin types and add gitmoji changelog plugin (#1267) (efbb6cd9)
- ✨ release-it-changeset-plugin (#1266) (e70f7c9c)
- ✨ feat: add prettier formatting to CI pipeline and apply code formatting (#1265) (f8bc1bba)
- ✨ add Preact notification system with reliable test isolation (#1234) (8b713eb5)
- ✨ add live reload functionality for development (#1230) (b53451f0)
- ✨ Add FranceConnect reset button (#1228) (4c51656e)
- ✨ Client scripts Level Up (#1227) (e3be58f1)

### Modifié

- 🔧 chore(ci): update release workflow and changelog formatting (2ddddb9f)
- 🔧 chore(ci): add build steps for release plugins in CI workflow (7167ce53)
- 🔧 fix: update release workflow and changelog formatting (b45556cc)
- 🔧 test: add deterministic date to gitmoji changelog plugin test (60e365da)
- 🔧 refactor: remove build:tsc script and inline tsc command (#1249) (75f732cd)
- ♻️ use preact moderation filter (#1236) (0ef00fcf)
- 🔧 refactor: replace console.log with consola.trace for better logging (c1a8c097)
- ♻️ use preact notif system for htmx events (#1235) (1b065def)
- ♻️ Consolidate clipboard to CopyButton component (#1231) (fa05616e)
- 🔧 refactor: migrate moderation page from hyperscript to Alpine.js (#1229) (b4323fde)

### Corrigé

- 🐛 Fixes a title that was displayed twice after an action (#1268) (287c298f)
- 🐛 add duplicate export on bun splitting build fix (#1239) (8d7882fd)
- 🐛 add preact/jsx-runtime in production (#1238) (c6f29504)
- 🐛 add retry button if we have an fetching leader error (#1237) (b5366635)
- 🐛 buggy back button (33351add)
- 🐛 correct the live reload hell (#1232) (09482c25)

### Dépendances

- :arrow_upper_right: [patch](deps): bump htmx.org from 2.0.7 to 2.0.8 (#1263) (d675b489)
- :arrow_upper_right: [patch](deps): bump @tsconfig/bun from 1.0.7 to 1.0.10 (#1261) (dd64648c)
- :arrow_upper_right: [patch](deps): bump @proconnect-gouv/proconnect.identite (#1262) (e3acfaaf)
- :arrow_upper_right: [patch](deps): bump tailwind-merge (#1264) (46994247)
- :arrow_upper_right: [patch](deps-dev): bump typescript (#1258) (26a7ef8e)
- :arrow_upper_right: [patch](deps): bump @proconnect-gouv/proconnect.insee (#1260) (3c603293)
- :arrow_upper_right: [patch](deps-dev): bump prettier from 3.6.2 to 3.7.4 (#1257) (e0b2f133)
- :arrow_upper_right: [patch](deps): bump type-fest from 5.2.0 to 5.3.1 (#1254) (61fe2999)
- :arrow_upper_right: [patch](deps): bump drizzle-orm in /e2e (#1250) (0a7e1986)
- :arrow_upper_right: [patch](deps): bump @bahmutov/cypress-esbuild-preprocessor (#1251) (97b57975)
- :arrow_upper_right: [patch](deps): bump the sentry group with 2 updates (#1252) (41dea3c8)
- :arrow_upper_right: [patch](deps): bump drizzle-orm (#1253) (9b0ffcbc)
- :arrow_upper_right: [patch](deps): bump tailwind-variants (#1255) (6a2c8acf)
- :arrow_upper_right: [patch](deps-dev): bump release-it (#1256) (f73de750)
- :arrow_upper_right: [patch](deps): bump actions/checkout (#1240) (e3942ce5)
- :arrow_upper_right: [patch](deps): bump actions/setup-node (#1241) (8f9312f5)
- :arrow_upper_right: [patch](deps): bump cypress in /e2e (#1246) (7078153e)
- :arrow_upper_right: [patch](deps): bump @proconnect-gouv/proconnect.identite.database from 0.1.0 to 1.0.0 (#1206) (f110450d)
- :arrow_upper_right: [patch](deps): remove autoprefixer (#1218) (5ca3865f)
- :arrow_upper_right: [patch](deps): bump @badeball/cypress-cucumber-preprocessor (#1226) (b27ba721)
- :arrow_upper_right: [patch](deps-dev): bump @types/pg (#1219) (2a3c3892)
- :arrow_upper_right: [patch](deps-dev): bump @release-it/conventional-changelog (#1214) (d0251b8c)

### Documentation

- ✍️ Fix little coquille (#1225) (72125e49)

### Divers

- Revert "✨ feat: extract release-it plugin types and add gitmoji changelog plugin (#1267)" (4143d5ff)
- chore(dependabot): update package ecosystem to bun (46658b7a)
- Revert "chore(dependabot): use enable-beta-ecosystems" (12c4b30b)
- chore(lock): update lockfile (dec181be)

## [2025.12.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.11.2...2025.12.0) (2025-12-11)

### Ajouté

- ✨ feat: extract release-it plugin types and add gitmoji changelog plugin (#1267) (5fa1ccb1)
- ✨ release-it-changeset-plugin (#1216) (95917842)
- ✨ feat: extract release-it plugin types and add gitmoji changelog plugin (#1267) (efbb6cd9)
- ✨ release-it-changeset-plugin (#1266) (e70f7c9c)
- ✨ feat: add prettier formatting to CI pipeline and apply code formatting (#1265) (f8bc1bba)
- ✨ add Preact notification system with reliable test isolation (#1234) (8b713eb5)
- ✨ add live reload functionality for development (#1230) (b53451f0)
- ✨ Add FranceConnect reset button (#1228) (4c51656e)
- ✨ Client scripts Level Up (#1227) (e3be58f1)

### Modifié

- 🔧 chore(ci): add build steps for release plugins in CI workflow (7167ce53)
- 🔧 fix: update release workflow and changelog formatting (b45556cc)
- 🔧 test: add deterministic date to gitmoji changelog plugin test (60e365da)
- 🔧 refactor: remove build:tsc script and inline tsc command (#1249) (75f732cd)
- ♻️ use preact moderation filter (#1236) (0ef00fcf)
- 🔧 refactor: replace console.log with consola.trace for better logging (c1a8c097)
- ♻️ use preact notif system for htmx events (#1235) (1b065def)
- ♻️ Consolidate clipboard to CopyButton component (#1231) (fa05616e)
- 🔧 refactor: migrate moderation page from hyperscript to Alpine.js (#1229) (b4323fde)

### Corrigé

- 🐛 Fixes a title that was displayed twice after an action (#1268) (287c298f)
- 🐛 add duplicate export on bun splitting build fix (#1239) (8d7882fd)
- 🐛 add preact/jsx-runtime in production (#1238) (c6f29504)
- 🐛 add retry button if we have an fetching leader error (#1237) (b5366635)
- 🐛 buggy back button (33351add)
- 🐛 correct the live reload hell (#1232) (09482c25)

### Dépendances

- :arrow_upper_right: [patch](deps): bump htmx.org from 2.0.7 to 2.0.8 (#1263) (d675b489)
- :arrow_upper_right: [patch](deps): bump @tsconfig/bun from 1.0.7 to 1.0.10 (#1261) (dd64648c)
- :arrow_upper_right: [patch](deps): bump @proconnect-gouv/proconnect.identite (#1262) (e3acfaaf)
- :arrow_upper_right: [patch](deps): bump tailwind-merge (#1264) (46994247)
- :arrow_upper_right: [patch](deps-dev): bump typescript (#1258) (26a7ef8e)
- :arrow_upper_right: [patch](deps): bump @proconnect-gouv/proconnect.insee (#1260) (3c603293)
- :arrow_upper_right: [patch](deps-dev): bump prettier from 3.6.2 to 3.7.4 (#1257) (e0b2f133)
- :arrow_upper_right: [patch](deps): bump type-fest from 5.2.0 to 5.3.1 (#1254) (61fe2999)
- :arrow_upper_right: [patch](deps): bump drizzle-orm in /e2e (#1250) (0a7e1986)
- :arrow_upper_right: [patch](deps): bump @bahmutov/cypress-esbuild-preprocessor (#1251) (97b57975)
- :arrow_upper_right: [patch](deps): bump the sentry group with 2 updates (#1252) (41dea3c8)
- :arrow_upper_right: [patch](deps): bump drizzle-orm (#1253) (9b0ffcbc)
- :arrow_upper_right: [patch](deps): bump tailwind-variants (#1255) (6a2c8acf)
- :arrow_upper_right: [patch](deps-dev): bump release-it (#1256) (f73de750)
- :arrow_upper_right: [patch](deps): bump actions/checkout (#1240) (e3942ce5)
- :arrow_upper_right: [patch](deps): bump actions/setup-node (#1241) (8f9312f5)
- :arrow_upper_right: [patch](deps): bump cypress in /e2e (#1246) (7078153e)
- :arrow_upper_right: [patch](deps): bump @proconnect-gouv/proconnect.identite.database from 0.1.0 to 1.0.0 (#1206) (f110450d)
- :arrow_upper_right: [patch](deps): remove autoprefixer (#1218) (5ca3865f)
- :arrow_upper_right: [patch](deps): bump @badeball/cypress-cucumber-preprocessor (#1226) (b27ba721)
- :arrow_upper_right: [patch](deps-dev): bump @types/pg (#1219) (2a3c3892)
- :arrow_upper_right: [patch](deps-dev): bump @release-it/conventional-changelog (#1214) (d0251b8c)

### Documentation

- ✍️ Fix little coquille (#1225) (72125e49)

### Divers

- Revert "✨ feat: extract release-it plugin types and add gitmoji changelog plugin (#1267)" (4143d5ff)
- chore(dependabot): update package ecosystem to bun (46658b7a)
- Revert "chore(dependabot): use enable-beta-ecosystems" (12c4b30b)
- chore(lock): update lockfile (dec181be)

## [2025.11.2](https://github.com/proconnect-gouv/hyyypertool/compare/2025.11.1...2025.11.2) (2025-11-26)

## [2025.11.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.11.0...2025.11.1) (2025-11-05)

### Bug Fixes

- add timeout handling to HTTP client functions ([#1163](https://github.com/proconnect-gouv/hyyypertool/issues/1163)) ([d943fec](https://github.com/proconnect-gouv/hyyypertool/commit/d943fec5f09291fd8e3a1907a634bb3a0799d9e7))
- wrong tsconfig at start ([444bb72](https://github.com/proconnect-gouv/hyyypertool/commit/444bb72faaf51894183c2d805c90f43199ab2579))
- wrong tsconfig at start (2) ([47a79bb](https://github.com/proconnect-gouv/hyyypertool/commit/47a79bb495317798df19637c97453db31cae981e))

# [2025.11.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.10.1...2025.11.0) (2025-11-04)

## [2025.10.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.10.0...2025.10.1) (2025-10-30)

# [2025.10.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.9.0...2025.10.0) (2025-10-30)

### Bug Fixes

- **lib:** remove app.\* dependency ([08846fa](https://github.com/proconnect-gouv/hyyypertool/commit/08846fa2a39a72aa26989f296661ced8fad23882))
- **libs:** update imports to use @~/app.middleware compatibility shim ([b435eb8](https://github.com/proconnect-gouv/hyyypertool/commit/b435eb8e30fa68a8ded31247810fe98e3f9b9d3f))
- skip Tailwind build if already built to prevent OOM on Scalingo ([f44bdf7](https://github.com/proconnect-gouv/hyyypertool/commit/f44bdf7783f5ebd47197d91b17c56aef340ee249))
- **web:** correct config import path in moderations context ([6648286](https://github.com/proconnect-gouv/hyyypertool/commit/66482863babac1d3f98fcfd557fdb7eb27ad3874))
- **web:** correct error class names in errors module ([7ceab92](https://github.com/proconnect-gouv/hyyypertool/commit/7ceab9241b39f36277c4ee53197a6131b494b86f))
- **web:** update imports to use #src/middleware patterns ([d19fdb3](https://github.com/proconnect-gouv/hyyypertool/commit/d19fdb3b7a1c0bc82ef017297c8a5dfeb428bf2b))
- **web:** update routes.d.ts imports after middleware migration ([154cc8d](https://github.com/proconnect-gouv/hyyypertool/commit/154cc8db93b7864217d64d33f3873dd549abe0ca))
- **welcome:** overlapping welcome ([#1139](https://github.com/proconnect-gouv/hyyypertool/issues/1139)) ([8ab7f7e](https://github.com/proconnect-gouv/hyyypertool/commit/8ab7f7e7ff25fb1e275431bc5a60451c24c40f4f))
- **welcome:** testable webcomponent ([136c123](https://github.com/proconnect-gouv/hyyypertool/commit/136c123f3f634ce349b53209480eb384b543e42f))
- **welcome:** testable webcomponent (2) ([3351d60](https://github.com/proconnect-gouv/hyyypertool/commit/3351d60562df4b67e3a4684180a2bdb1d5be1ca2))

### Features

- **database:** use @proconnect-gouv/proconnect.identite.database ([#1116](https://github.com/proconnect-gouv/hyyypertool/issues/1116)) ([4e458d1](https://github.com/proconnect-gouv/hyyypertool/commit/4e458d17c9cf90e83e5c7f794a3e867e5b3d51eb))
- **web:** add NotAuthorized and vip_list_guard auth UI components ([4fbcd8c](https://github.com/proconnect-gouv/hyyypertool/commit/4fbcd8cf80d39b5839a84dbda791feb21a431c14))

# [2025.9.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.7.2...2025.9.0) (2025-09-18)

### Bug Fixes

- **moderation:** send notification typo ([#1095](https://github.com/proconnect-gouv/hyyypertool/issues/1095)) ([0d0e480](https://github.com/proconnect-gouv/hyyypertool/commit/0d0e480de5a43a8a92b68776365b827c07ae947c))
- **test:** just avoid using mock.module for now ([#1058](https://github.com/proconnect-gouv/hyyypertool/issues/1058)) ([e50b498](https://github.com/proconnect-gouv/hyyypertool/commit/e50b498859895dc0f4d042d3344f806ff9ce91ff))

### Features

- **moderations:** auto validate pending moderation for same organization and domain ([#1101](https://github.com/proconnect-gouv/hyyypertool/issues/1101)) ([28ec9a0](https://github.com/proconnect-gouv/hyyypertool/commit/28ec9a00f354ef8ba9111d5d50bfe06d862dffbc))
- **moderations:** improve UX with auto go back component ([#1066](https://github.com/proconnect-gouv/hyyypertool/issues/1066)) ([2c3f264](https://github.com/proconnect-gouv/hyyypertool/commit/2c3f2648afd5a32dad4219843eb5fe37b2e8c3fc))
- rename modules to sources ([200772e](https://github.com/proconnect-gouv/hyyypertool/commit/200772e9ab2b29a4508d1a1edc20f035df57208b))

## [2025.7.2](https://github.com/proconnect-gouv/hyyypertool/compare/2025.7.1...2025.7.2) (2025-07-25)

## [2025.7.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.7.0...2025.7.1) (2025-07-24)

# [2025.7.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.6.2...2025.7.0) (2025-07-24)

### Bug Fixes

- **typo:** add accent to vérifier ([#947](https://github.com/proconnect-gouv/hyyypertool/issues/947)) ([e2db914](https://github.com/proconnect-gouv/hyyypertool/commit/e2db914f3d6a081a0fcd6e2a703daca4414fc1a2))

### Features

- migrate from MonComptePro to Identité ProConnect ([#971](https://github.com/proconnect-gouv/hyyypertool/issues/971)) ([48bce06](https://github.com/proconnect-gouv/hyyypertool/commit/48bce0683e771d7aea71f46a0de19871afbe21b8))
- **moderation:** update agent_comcom_comaglo ([#961](https://github.com/proconnect-gouv/hyyypertool/issues/961)) ([734c5f5](https://github.com/proconnect-gouv/hyyypertool/commit/734c5f5cab9e45a3d3763c11425d5921805b4048))

### Reverts

- Revert "🔧 improve dependabot config for bun monorepo support (#975)" (#990) ([8df2db2](https://github.com/proconnect-gouv/hyyypertool/commit/8df2db2121173fa8aa87085fa92ee1d4781c6922)), closes [#975](https://github.com/proconnect-gouv/hyyypertool/issues/975) [#990](https://github.com/proconnect-gouv/hyyypertool/issues/990)

## [2025.6.2](https://github.com/proconnect-gouv/hyyypertool/compare/2025.6.1...2025.6.2) (2025-06-17)

### Bug Fixes

- **app:** redirect_uri missmatch issue ([#927](https://github.com/proconnect-gouv/hyyypertool/issues/927)) ([f99b009](https://github.com/proconnect-gouv/hyyypertool/commit/f99b009e1bba27175c4a300d64eaa777049bf540))
- **readme:** fix error in doc links ([#923](https://github.com/proconnect-gouv/hyyypertool/issues/923)) ([5d0c1c5](https://github.com/proconnect-gouv/hyyypertool/commit/5d0c1c51185227e500df1f3cd67156c41e2b981d))

### Features

- **moderation:** add new verification type ([#937](https://github.com/proconnect-gouv/hyyypertool/issues/937)) ([2334540](https://github.com/proconnect-gouv/hyyypertool/commit/2334540210204aedcaeb9dd50512a7d8f431920b))

## [2025.6.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.6.0...2025.6.1) (2025-06-11)

### Bug Fixes

- **moderation:** add sendNotification component ([#919](https://github.com/proconnect-gouv/hyyypertool/issues/919)) ([c16c108](https://github.com/proconnect-gouv/hyyypertool/commit/c16c108eb2ed56db25281ce1c782da2223830768))

# [2025.6.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.5.2...2025.6.0) (2025-06-10)

## [2025.5.2](https://github.com/proconnect-gouv/hyyypertool/compare/2025.5.1...2025.5.2) (2025-05-28)

## [2025.5.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.5.0...2025.5.1) (2025-05-28)

### Bug Fixes

- **moderation:** improvement ui ([#897](https://github.com/proconnect-gouv/hyyypertool/issues/897)) ([bcf9ad3](https://github.com/proconnect-gouv/hyyypertool/commit/bcf9ad3da4b85ffc729a2ca7973b1ced4b17b6e3))

# [2025.5.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.4.2...2025.5.0) (2025-05-20)

### Bug Fixes

- **moderation:** hide the modal if the request is successful ([#879](https://github.com/proconnect-gouv/hyyypertool/issues/879)) ([6fcf0a3](https://github.com/proconnect-gouv/hyyypertool/commit/6fcf0a3456c35d6a56563afce8072aed52803e4c))

## [2025.4.2](https://github.com/proconnect-gouv/hyyypertool/compare/2025.4.1...2025.4.2) (2025-04-30)

### Bug Fixes

- **moderation:** use keydow and change to detect input changes ([#878](https://github.com/proconnect-gouv/hyyypertool/issues/878)) ([5e7eaac](https://github.com/proconnect-gouv/hyyypertool/commit/5e7eaac6178bd2cd835de56557bfdd85702a6e27))

### Features

- **ui:** add toasters ([#877](https://github.com/proconnect-gouv/hyyypertool/issues/877)) ([5f3c73f](https://github.com/proconnect-gouv/hyyypertool/commit/5f3c73f69e6aa3a71ba3e10e943ae1841d4327a9))

## [2025.4.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.4.0...2025.4.1) (2025-04-30)

### Bug Fixes

- **button:** add type="button" on button to close modal and not submit ([#875](https://github.com/proconnect-gouv/hyyypertool/issues/875)) ([57cb658](https://github.com/proconnect-gouv/hyyypertool/commit/57cb65850b57345e1ffd990c00b6f76503cf65a0))
- **moderation:** replace subject by raison in comments ([#864](https://github.com/proconnect-gouv/hyyypertool/issues/864)) ([7a17836](https://github.com/proconnect-gouv/hyyypertool/commit/7a17836a31f4a8c41de3ebf0d91f435434bf3739))

# [2025.4.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.3.1...2025.4.0) (2025-04-22)

### Features

- **moderation:** design flow 2 💥 ([#832](https://github.com/proconnect-gouv/hyyypertool/issues/832)) ([15b9931](https://github.com/proconnect-gouv/hyyypertool/commit/15b99310e745f7238eb8be716a18492d91cb758a))
- **moderations:** add why its rejected ([#846](https://github.com/proconnect-gouv/hyyypertool/issues/846)) ([1db1ec7](https://github.com/proconnect-gouv/hyyypertool/commit/1db1ec78df6528031383883027dd9e4716e39f49))

## [2025.3.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.3.0...2025.3.1) (2025-03-24)

### Features

- **moderation:** update responses types ([#826](https://github.com/proconnect-gouv/hyyypertool/issues/826)) ([b74541c](https://github.com/proconnect-gouv/hyyypertool/commit/b74541cfe8a36b849c47eee9e5d930a0cb242cc9))

# [2025.3.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.2.5...2025.3.0) (2025-03-07)

### Features

- **moderation:** replace old mcp link with pc link ([#811](https://github.com/proconnect-gouv/hyyypertool/issues/811)) ([2212e40](https://github.com/proconnect-gouv/hyyypertool/commit/2212e4039187f9ac67fa343aceda1c125af0b604))
- **moderation:** update content of mail from user_with_existing_pc_account ([#810](https://github.com/proconnect-gouv/hyyypertool/issues/810)) ([3e16854](https://github.com/proconnect-gouv/hyyypertool/commit/3e16854bb2cb220a7333e197798b13817178fc9c))

## [2025.2.5](https://github.com/proconnect-gouv/hyyypertool/compare/2025.2.4...2025.2.5) (2025-02-27)

### Bug Fixes

- **organization:** list by user id pagination ([#803](https://github.com/proconnect-gouv/hyyypertool/issues/803)) ([546eb58](https://github.com/proconnect-gouv/hyyypertool/commit/546eb58e1e1c42e83ecb05deb3ad7c046c61dea4))

## [2025.2.4](https://github.com/proconnect-gouv/hyyypertool/compare/2025.2.3...2025.2.4) (2025-02-26)

## [2025.2.3](https://github.com/proconnect-gouv/hyyypertool/compare/2025.2.2...2025.2.3) (2025-02-19)

## [2025.2.2](https://github.com/proconnect-gouv/hyyypertool/compare/2025.2.1...2025.2.2) (2025-02-19)

### Features

- **infra:** use @gouvfr-lasuite/proconnect.identite ([#792](https://github.com/proconnect-gouv/hyyypertool/issues/792)) ([8a9272d](https://github.com/proconnect-gouv/hyyypertool/commit/8a9272d88456946eb227d9087d7735f3586d898d))
- **moderation:** list organisation domain in reponse type ([#783](https://github.com/proconnect-gouv/hyyypertool/issues/783)) ([b74138c](https://github.com/proconnect-gouv/hyyypertool/commit/b74138c578d58f22e5216d5ab6f13e9292d49bcb))

## [2025.2.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.2.0...2025.2.1) (2025-02-05)

### Bug Fixes

- **crips:** add CRISP_RESOLVE_DELAY ([#774](https://github.com/proconnect-gouv/hyyypertool/issues/774)) ([cd141b1](https://github.com/proconnect-gouv/hyyypertool/commit/cd141b14d10e6862b1458f786ef73518c40347f1))

# [2025.2.0](https://github.com/proconnect-gouv/hyyypertool/compare/2025.1.7...2025.2.0) (2025-02-03)

### Bug Fixes

- **moderation:** existing email response ([#768](https://github.com/proconnect-gouv/hyyypertool/issues/768)) ([24355a7](https://github.com/proconnect-gouv/hyyypertool/commit/24355a7cd99b899f10041c1f220889b3ddf5f170))

## [2025.1.7](https://github.com/proconnect-gouv/hyyypertool/compare/2025.1.6...2025.1.7) (2025-01-27)

## [2025.1.6](https://github.com/proconnect-gouv/hyyypertool/compare/2025.1.5...2025.1.6) (2025-01-21)

### Features

- **moderation:** delete unused responses type ([#753](https://github.com/proconnect-gouv/hyyypertool/issues/753)) ([52b4170](https://github.com/proconnect-gouv/hyyypertool/commit/52b4170025f2d424f52fddd3f38c8c02439b08a6))

## [2025.1.5](https://github.com/proconnect-gouv/hyyypertool/compare/2025.1.4...2025.1.5) (2025-01-21)

### Features

- **moderation:** Agent “ComCom, ComAgglo, Métropole” —> Communes ([#752](https://github.com/proconnect-gouv/hyyypertool/issues/752)) ([1afe024](https://github.com/proconnect-gouv/hyyypertool/commit/1afe0241a0c8857e7c460153fdb80fd9fbd80d68))

## [2025.1.4](https://github.com/proconnect-gouv/hyyypertool/compare/2025.1.3...2025.1.4) (2025-01-21)

### Bug Fixes

- **moderation:** fix wrong label and describe test on moderation ([#751](https://github.com/proconnect-gouv/hyyypertool/issues/751)) ([77fa403](https://github.com/proconnect-gouv/hyyypertool/commit/77fa4030affa1667ecb38e3efbd5d222d9602598))

### Features

- **moderation:** Agent - departmental e-mail address -> Admin centrale ([#740](https://github.com/proconnect-gouv/hyyypertool/issues/740)) ([aea9285](https://github.com/proconnect-gouv/hyyypertool/commit/aea9285b13981cc3b943217763f2a93a156a03a6))

## [2025.1.3](https://github.com/proconnect-gouv/hyyypertool/compare/2025.1.2...2025.1.3) (2025-01-21)

### Features

- **users:** display totp verified at ([#750](https://github.com/proconnect-gouv/hyyypertool/issues/750)) ([fac20da](https://github.com/proconnect-gouv/hyyypertool/commit/fac20da72475afbbeaefc16a0f6e3299a0d100d8))

## [2025.1.2](https://github.com/proconnect-gouv/hyyypertool/compare/2025.1.1...2025.1.2) (2025-01-20)

### Bug Fixes

- **typo:** replace agentConnect with ProConnect ([#748](https://github.com/proconnect-gouv/hyyypertool/issues/748)) ([f4ad32d](https://github.com/proconnect-gouv/hyyypertool/commit/f4ad32d4ecf16dcf7f4381c177104eea5f883d63))

## [2025.1.1](https://github.com/proconnect-gouv/hyyypertool/compare/2025.1.0...2025.1.1) (2025-01-20)

# [2025.1.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.12.5...2025.1.0) (2025-01-20)

### Bug Fixes

- **user:** typo on sent messages ([10d66f5](https://github.com/proconnect-gouv/hyyypertool/commit/10d66f56330029d7da5b5bdb76816fc26b0764f9))

### Features

- **moderation:** add more precise existing establishment CNRS response ([#733](https://github.com/proconnect-gouv/hyyypertool/issues/733)) ([8f2e803](https://github.com/proconnect-gouv/hyyypertool/commit/8f2e803fa071555232f4c8c24285dba9e3796eb6))
- **moderation:** add university email cnrs response ([#730](https://github.com/proconnect-gouv/hyyypertool/issues/730)) ([d9d48b2](https://github.com/proconnect-gouv/hyyypertool/commit/d9d48b27b692368f02c64751dfbf2274e08d7488))
- **moderation:** add user with existing account moderation ([#729](https://github.com/proconnect-gouv/hyyypertool/issues/729)) ([9242528](https://github.com/proconnect-gouv/hyyypertool/commit/924252893079883b27678bb77d8e59edd5b860c1))
- **moderation:** Agent outside Min Finances -> Chorus Pro ([#743](https://github.com/proconnect-gouv/hyyypertool/issues/743)) ([4866930](https://github.com/proconnect-gouv/hyyypertool/commit/4866930fa55f9aaa98e6e3e896ff6a6561068686))
- **moderation:** association with staff but no domain name : ordinary person ([#736](https://github.com/proconnect-gouv/hyyypertool/issues/736)) ([ca0f95f](https://github.com/proconnect-gouv/hyyypertool/commit/ca0f95ffe70b03d963eed9c85301cc1fe55c1c2a))
- **moderation:** association with staff but no domain name ([#735](https://github.com/proconnect-gouv/hyyypertool/issues/735)) ([615d96a](https://github.com/proconnect-gouv/hyyypertool/commit/615d96aeae975e2f9fb96ba2a42fdbaf0e0eccbe))
- **moderation:** E-mail Public administration - Employing organisation ([#744](https://github.com/proconnect-gouv/hyyypertool/issues/744)) ([29589ce](https://github.com/proconnect-gouv/hyyypertool/commit/29589cea603104215b1df1a5139d001caa813227))
- **moderation:** existing domain name response ([#734](https://github.com/proconnect-gouv/hyyypertool/issues/734)) ([4fb852c](https://github.com/proconnect-gouv/hyyypertool/commit/4fb852c4bde1de706422de772bad9cd9fe1b9d1c))
- **moderation:** presta E-mail Employing organisation or beta.gouv ([#745](https://github.com/proconnect-gouv/hyyypertool/issues/745)) ([3598025](https://github.com/proconnect-gouv/hyyypertool/commit/3598025e72b5fd270848a9726d1f806f4141bd79))
- **moderation:** Reservist or other - Personal e-mail ([#746](https://github.com/proconnect-gouv/hyyypertool/issues/746)) ([6331134](https://github.com/proconnect-gouv/hyyypertool/commit/6331134adea51fa7de80d0445e549f2d7efe3cc3))
- **moderation:** Seconded agent diplomatie.gouv -> Ministry of the Interior ([#739](https://github.com/proconnect-gouv/hyyypertool/issues/739)) ([a980a13](https://github.com/proconnect-gouv/hyyypertool/commit/a980a13c876fc4007de97eee64f3b6b91e276a2b))
- **moderation:** Student - Host organisation ([#741](https://github.com/proconnect-gouv/hyyypertool/issues/741)) ([b91742a](https://github.com/proconnect-gouv/hyyypertool/commit/b91742a284e0cefc3bb04249395427111e916bcd))
- **moderation:** Student - School or training establishment ([#742](https://github.com/proconnect-gouv/hyyypertool/issues/742)) ([6449c3f](https://github.com/proconnect-gouv/hyyypertool/commit/6449c3f3d7fefbb5e21f44398b247e3061b78963))
- **ui:** expect navigator.writeText to exist ([e3c6aa1](https://github.com/proconnect-gouv/hyyypertool/commit/e3c6aa15f4888cd35174a8d1082c5dbcffcc4e92))

## [2024.12.5](https://github.com/proconnect-gouv/hyyypertool/compare/2024.12.4...2024.12.5) (2024-12-17)

### Bug Fixes

- **organization:** correct verified_by_coop_mediation_numerique label ([#701](https://github.com/proconnect-gouv/hyyypertool/issues/701)) ([0fd162b](https://github.com/proconnect-gouv/hyyypertool/commit/0fd162b3d357ac865486a62169da5e3cab628bb4))
- **organization:** eol after domain creation date ([#707](https://github.com/proconnect-gouv/hyyypertool/issues/707)) ([f0d18ff](https://github.com/proconnect-gouv/hyyypertool/commit/f0d18ff7547894ed233946dbc2df24305ad751f2))
- **users:** notify the user of the password reset ([#704](https://github.com/proconnect-gouv/hyyypertool/issues/704)) ([df76994](https://github.com/proconnect-gouv/hyyypertool/commit/df76994d6fd3166a6d99dfae9e485e7e6482670f))

## [2024.12.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.12.3...2024.12.4) (2024-12-11)

### Bug Fixes

- **organization:** always see verified_by_coop_mediation_numerique ([#700](https://github.com/proconnect-gouv/hyyypertool/issues/700)) ([403038c](https://github.com/proconnect-gouv/hyyypertool/commit/403038c155fe93a0f559454b27e217364c406e03))

## [2024.12.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.12.2...2024.12.3) (2024-12-04)

### Features

- **users:** reset user password ([#694](https://github.com/proconnect-gouv/hyyypertool/issues/694)) ([af7a9b1](https://github.com/proconnect-gouv/hyyypertool/commit/af7a9b1801304e0e4c9538586c26f47273d7c08f))

## [2024.12.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.12.1...2024.12.2) (2024-12-04)

### Features

- **organization:** add verified_by_coop_mediation_numerique ([#693](https://github.com/proconnect-gouv/hyyypertool/issues/693)) ([184a4bb](https://github.com/proconnect-gouv/hyyypertool/commit/184a4bbe5f792cc09cca250dcf8b5654f959ca37))

## [2024.12.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.12.0...2024.12.1) (2024-12-04)

### Bug Fixes

- **organization:** add domain count in the title ([#688](https://github.com/proconnect-gouv/hyyypertool/issues/688)) ([29b09d7](https://github.com/proconnect-gouv/hyyypertool/commit/29b09d77639a057ffc83f3e1404549865801dff8))

### Features

- add card in about pages ([#689](https://github.com/proconnect-gouv/hyyypertool/issues/689)) ([8b9f2d5](https://github.com/proconnect-gouv/hyyypertool/commit/8b9f2d5850cc2553ca13d76296b669091ff84989))

# [2024.12.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.11.5...2024.12.0) (2024-12-04)

### Bug Fixes

- **users:** auto close conversation after notification ([#687](https://github.com/proconnect-gouv/hyyypertool/issues/687)) ([46b75a0](https://github.com/proconnect-gouv/hyyypertool/commit/46b75a02b21bf960eca4f1f21f3d327b3cff3530))

### Features

- **infra:** update identite schema ([#683](https://github.com/proconnect-gouv/hyyypertool/issues/683)) ([c1dd743](https://github.com/proconnect-gouv/hyyypertool/commit/c1dd7436d81ab4b6aeb501cfb61a2d6fefc11518))
- **organization:** display verificated at date ([#685](https://github.com/proconnect-gouv/hyyypertool/issues/685)) ([53e127d](https://github.com/proconnect-gouv/hyyypertool/commit/53e127dd5e2f3647acb53c0d1992f572c0be04ee))
- **users:** send crips message to informe the user ([#686](https://github.com/proconnect-gouv/hyyypertool/issues/686)) ([75db022](https://github.com/proconnect-gouv/hyyypertool/commit/75db022cd05bf815c1a17eed11d8e14e7d4722b5))
- **users:** update user page ([#684](https://github.com/proconnect-gouv/hyyypertool/issues/684)) ([c6dad3f](https://github.com/proconnect-gouv/hyyypertool/commit/c6dad3f9f6cc7e2ac49c9f5acdd25f79e8d0968b))

### Reverts

- Revert "chore(database): update dependencies" ([da8449e](https://github.com/proconnect-gouv/hyyypertool/commit/da8449e2e85626275a7a30bf7a6c615fbfdbb83b))
- Revert "chore(lock): update lockfile" ([c1a172d](https://github.com/proconnect-gouv/hyyypertool/commit/c1a172de79470b72c5959ce6fa69dbbbc3bad04d))

## [2024.11.5](https://github.com/proconnect-gouv/hyyypertool/compare/2024.11.4...2024.11.5) (2024-11-27)

### Features

- **organization:** remove free email domains from the table ([#661](https://github.com/proconnect-gouv/hyyypertool/issues/661)) ([7250ed1](https://github.com/proconnect-gouv/hyyypertool/commit/7250ed1fbc744686b4e1c767444c7bec8a322ca7))

## [2024.11.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.11.3...2024.11.4) (2024-11-21)

### Features

- **moderation:** add gendarmerie agent response ([#656](https://github.com/proconnect-gouv/hyyypertool/issues/656)) ([241e7d8](https://github.com/proconnect-gouv/hyyypertool/commit/241e7d89223071a31cc0f26dd8bbb3b022181a29))
- **moderation:** update deprecated [@conseiller-numerique](https://github.com/conseiller-numerique).fr ([#660](https://github.com/proconnect-gouv/hyyypertool/issues/660)) ([6f67195](https://github.com/proconnect-gouv/hyyypertool/commit/6f671956c45b5709e490f8f04bafc627309f8759))

## [2024.11.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.11.2...2024.11.3) (2024-11-19)

### Features

- **moderation:** add invalid teacher email response ([#645](https://github.com/proconnect-gouv/hyyypertool/issues/645)) ([166cf46](https://github.com/proconnect-gouv/hyyypertool/commit/166cf469337d0e3ccf5b604464883d3ad7f495a9))
- **moderation:** add min armee pec response ([#649](https://github.com/proconnect-gouv/hyyypertool/issues/649)) ([2bd0c2f](https://github.com/proconnect-gouv/hyyypertool/commit/2bd0c2f0c7a74ea6dad714ae827d35e2f1989f82))
- **moderation:** add min armee terre marine musee response ([#648](https://github.com/proconnect-gouv/hyyypertool/issues/648)) ([a0eafe9](https://github.com/proconnect-gouv/hyyypertool/commit/a0eafe95530c77aae4e43f62da2d2584a9dfcd5d))
- **moderation:** add non teaching agent response ([#647](https://github.com/proconnect-gouv/hyyypertool/issues/647)) ([ca81079](https://github.com/proconnect-gouv/hyyypertool/commit/ca8107986866cf937bd5c52956f1e523098b5e50))
- **moderation:** add refusal france travail response ([#646](https://github.com/proconnect-gouv/hyyypertool/issues/646)) ([bfb89d1](https://github.com/proconnect-gouv/hyyypertool/commit/bfb89d1a65d785a72ee7463531bd562be3f90360))

## [2024.11.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.11.1...2024.11.2) (2024-11-15)

### Features

- **moderation:** add bad email admin centrale response ([#640](https://github.com/proconnect-gouv/hyyypertool/issues/640)) ([8419722](https://github.com/proconnect-gouv/hyyypertool/commit/8419722079a01a519ff0fe658ab708e5e36aab52))
- **moderation:** add min armee response ([#639](https://github.com/proconnect-gouv/hyyypertool/issues/639)) ([dd40ded](https://github.com/proconnect-gouv/hyyypertool/commit/dd40dedba23f792291d085b8682e41c98de784c7))
- **moderation:** add link with chosen orga response ([#644](https://github.com/proconnect-gouv/hyyypertool/issues/644)) ([e15cbd6](https://github.com/proconnect-gouv/hyyypertool/commit/e15cbd6310129f24d28544939798adaada206510))
- **moderation:** add public or private orga response ([#642](https://github.com/proconnect-gouv/hyyypertool/issues/642)) ([388be47](https://github.com/proconnect-gouv/hyyypertool/commit/388be4764df92dc048a94201b217ecf509522126))
- **ui:** hide the menu when you click elsewhere ([#643](https://github.com/proconnect-gouv/hyyypertool/issues/643)) ([b913f1b](https://github.com/proconnect-gouv/hyyypertool/commit/b913f1b7bfea637f3f70efbfb43fe74297c0be3b))

## [2024.11.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.11.0...2024.11.1) (2024-11-14)

### Bug Fixes

- **moderations:** bold needs spaces ([#632](https://github.com/proconnect-gouv/hyyypertool/issues/632)) ([8081ffa](https://github.com/proconnect-gouv/hyyypertool/commit/8081ffa67fa638da055e2bab9623f79f29a18e51))

### Features

- **moderation:** add occupation incorrectly entered not blocking re… ([#638](https://github.com/proconnect-gouv/hyyypertool/issues/638)) ([e9906d1](https://github.com/proconnect-gouv/hyyypertool/commit/e9906d1096f348fdf41c84d041db53398f637f52))
- **moderation:** add occupation incorrectly entered response ([#637](https://github.com/proconnect-gouv/hyyypertool/issues/637)) ([69df1a4](https://github.com/proconnect-gouv/hyyypertool/commit/69df1a4d3ae736271c6f289794bf01010581a2e7))
- **moderation:** add response name incorrectly entered ([#636](https://github.com/proconnect-gouv/hyyypertool/issues/636)) ([60a1a60](https://github.com/proconnect-gouv/hyyypertool/commit/60a1a60f997f8af73ecb7f9b228b9f99e0a133f9))
- **moderation:** add enseignant agricole response ([#630](https://github.com/proconnect-gouv/hyyypertool/issues/630)) ([c72dd88](https://github.com/proconnect-gouv/hyyypertool/commit/c72dd88d2ce6c9a71e61a3014d5f6781de6d12d2))
- **moderation:** add first name & last name reversed response ([#635](https://github.com/proconnect-gouv/hyyypertool/issues/635)) ([945c9f0](https://github.com/proconnect-gouv/hyyypertool/commit/945c9f0e99482f5a07e1c3489b50336d238b55c8))
- **moderation:** add missing name response ([#633](https://github.com/proconnect-gouv/hyyypertool/issues/633)) ([6ea5bf5](https://github.com/proconnect-gouv/hyyypertool/commit/6ea5bf5312f22feb0978d2c2c2c021e977fe9f1a))

# [2024.11.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.10.8...2024.11.0) (2024-11-05)

### Features

- **moderation:** add deprecated conseiller numerique email ([#624](https://github.com/proconnect-gouv/hyyypertool/issues/624)) ([a78eb04](https://github.com/proconnect-gouv/hyyypertool/commit/a78eb041be4bbe70df98f5c87dc841b8adab52c9))

## [2024.10.8](https://github.com/proconnect-gouv/hyyypertool/compare/2024.10.7...2024.10.8) (2024-10-29)

### Bug Fixes

- **moderations:** rename MonComptePro to ProConnect in responses ([#618](https://github.com/proconnect-gouv/hyyypertool/issues/618)) ([d8286fe](https://github.com/proconnect-gouv/hyyypertool/commit/d8286fe78e2de3fe3536751b957679b85e0dc619))
- **organization:** do not allow domains with @ char ([#609](https://github.com/proconnect-gouv/hyyypertool/issues/609)) ([ab2ce83](https://github.com/proconnect-gouv/hyyypertool/commit/ab2ce83345b054ef8259aadaa71ad387daa3092f))

## [2024.10.7](https://github.com/proconnect-gouv/hyyypertool/compare/2024.10.6...2024.10.7) (2024-10-16)

### Features

- **organization:** remove domain email ([#598](https://github.com/proconnect-gouv/hyyypertool/issues/598)) ([521ac37](https://github.com/proconnect-gouv/hyyypertool/commit/521ac37b72785bb1f80d59d448210ea95e5ce61c))

## [2024.10.6](https://github.com/proconnect-gouv/hyyypertool/compare/2024.10.5...2024.10.6) (2024-10-15)

### Features

- **users:** allow search on family and given name too ([#597](https://github.com/proconnect-gouv/hyyypertool/issues/597)) ([4be0653](https://github.com/proconnect-gouv/hyyypertool/commit/4be06531336901f881aa411efedcd5773bf069a4))

## [2024.10.5](https://github.com/proconnect-gouv/hyyypertool/compare/2024.10.4...2024.10.5) (2024-10-09)

### Bug Fixes

- **moderation:** validate user as internal by default ([#588](https://github.com/proconnect-gouv/hyyypertool/issues/588)) ([68822e0](https://github.com/proconnect-gouv/hyyypertool/commit/68822e0be08e28e4cc5285428dcd2ccb119632cb))

## [2024.10.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.10.3...2024.10.4) (2024-10-08)

### Bug Fixes

- **api:** hx_urls regression ([a31591d](https://github.com/proconnect-gouv/hyyypertool/commit/a31591d6f5511774465c60710db812eb22de35a4))

### Features

- **moderation:** reduce spacing size ([#576](https://github.com/proconnect-gouv/hyyypertool/issues/576)) ([551d1bc](https://github.com/proconnect-gouv/hyyypertool/commit/551d1bc485878b1f38cf326e72d78e1a1f820bcf))
- **moderation:** remove member when reproessing a moderation ([#577](https://github.com/proconnect-gouv/hyyypertool/issues/577)) ([09b9f31](https://github.com/proconnect-gouv/hyyypertool/commit/09b9f313221f77516eac0281a44092e3253fbfb0))
- **ui:** active page indicator ([#573](https://github.com/proconnect-gouv/hyyypertool/issues/573)) ([16792ed](https://github.com/proconnect-gouv/hyyypertool/commit/16792ed0ce46b0bb5a1b5f8a9e911635c3085abd))
- **ui:** move moderation header to ui layeur ([#574](https://github.com/proconnect-gouv/hyyypertool/issues/574)) ([c5ba4d3](https://github.com/proconnect-gouv/hyyypertool/commit/c5ba4d305a6aecbb931b33da9955335ac05262e7))

## [2024.10.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.10.2...2024.10.3) (2024-10-03)

### Bug Fixes

- **organization:** display the libelle of NAF/APE again ([#569](https://github.com/proconnect-gouv/hyyypertool/issues/569)) ([2a442db](https://github.com/proconnect-gouv/hyyypertool/commit/2a442dbd822c39350acf335c80e77ad5f14ba30a))

## [2024.10.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.10.1...2024.10.2) (2024-10-02)

### Features

- **welcome:** proconnect button ([#566](https://github.com/proconnect-gouv/hyyypertool/issues/566)) ([43714e1](https://github.com/proconnect-gouv/hyyypertool/commit/43714e107188041a5825fefe289b81378250203c))

## [2024.10.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.10.0...2024.10.1) (2024-10-02)

### Features

- **welcome:** proconnect button ish ([#565](https://github.com/proconnect-gouv/hyyypertool/issues/565)) ([a23333f](https://github.com/proconnect-gouv/hyyypertool/commit/a23333fbed27d2bcd314862cd871f292e324eaa8))

# [2024.10.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.9.8...2024.10.0) (2024-10-02)

### Bug Fixes

- **organization:** display the libelle of NAF/APE ([#562](https://github.com/proconnect-gouv/hyyypertool/issues/562)) ([797f070](https://github.com/proconnect-gouv/hyyypertool/commit/797f0703551b38dba4784f1459ad6473e3611236))

### Features

- **domains:** add refused verification type ([#553](https://github.com/proconnect-gouv/hyyypertool/issues/553)) ([4726159](https://github.com/proconnect-gouv/hyyypertool/commit/47261591f3c63b7cd3ca10d792c4add39380cf58))
- **moderation:** hide domaines by default ([#564](https://github.com/proconnect-gouv/hyyypertool/issues/564)) ([72bcc5b](https://github.com/proconnect-gouv/hyyypertool/commit/72bcc5b002b79ed167b77f89169a8f91b51cab2e))
- **moderation:** hide exchanges by default ([#563](https://github.com/proconnect-gouv/hyyypertool/issues/563)) ([29b16ed](https://github.com/proconnect-gouv/hyyypertool/commit/29b16edaca0ef1241c28e261d402579e1fdb7e18))
- **users:** gmail gouv users kpi ([#561](https://github.com/proconnect-gouv/hyyypertool/issues/561)) ([881dbde](https://github.com/proconnect-gouv/hyyypertool/commit/881dbdea9015405ef01bb26aa14ae908254ac632))

## [2024.9.8](https://github.com/proconnect-gouv/hyyypertool/compare/2024.9.7...2024.9.8) (2024-09-30)

### Bug Fixes

- **organization:** keep the same ids for table and search ([#551](https://github.com/proconnect-gouv/hyyypertool/issues/551)) ([624d8a7](https://github.com/proconnect-gouv/hyyypertool/commit/624d8a75f47a74703ccd5d895dd8962fca1d6efc))

### Features

- **app:** add set_context_variables middleware ([#547](https://github.com/proconnect-gouv/hyyypertool/issues/547)) ([42d8dbe](https://github.com/proconnect-gouv/hyyypertool/commit/42d8dbef4979f809c2184cc9fab7ddf5c6904e82))
- **domains:** remove free domains from the list ([#541](https://github.com/proconnect-gouv/hyyypertool/issues/541)) ([7fa8c2f](https://github.com/proconnect-gouv/hyyypertool/commit/7fa8c2fafe9efc55b6784db25f51cb2b0a62c18c))
- **organization:** change action wording ([#548](https://github.com/proconnect-gouv/hyyypertool/issues/548)) ([54066f1](https://github.com/proconnect-gouv/hyyypertool/commit/54066f1baf9f498c2b4e44988543d11a25b70851))
- **organization:** change clipboard icon ([#550](https://github.com/proconnect-gouv/hyyypertool/issues/550)) ([7a7efce](https://github.com/proconnect-gouv/hyyypertool/commit/7a7efceb32c4f309797125cf8df8ea3fc1f86a13))

## [2024.9.7](https://github.com/proconnect-gouv/hyyypertool/compare/2024.9.6...2024.9.7) (2024-09-25)

### Bug Fixes

- **users:** sort by id for same created at date ([#528](https://github.com/proconnect-gouv/hyyypertool/issues/528)) ([4c09935](https://github.com/proconnect-gouv/hyyypertool/commit/4c099350d09e5fdd76af92723f10c67ceaa398ad))

### Features

- **organisation:** fold organization members by default ([#539](https://github.com/proconnect-gouv/hyyypertool/issues/539)) ([d8418aa](https://github.com/proconnect-gouv/hyyypertool/commit/d8418aa1255c40fc9b136c048586b23f29a4e8b6))
- **organisation:** share organization info from moderation ([#500](https://github.com/proconnect-gouv/hyyypertool/issues/500)) ([92037e7](https://github.com/proconnect-gouv/hyyypertool/commit/92037e7794c35a6f351baca9cee3f9779255bb8a)), closes [#459](https://github.com/proconnect-gouv/hyyypertool/issues/459)

## [2024.9.6](https://github.com/proconnect-gouv/hyyypertool/compare/2024.9.5...2024.9.6) (2024-09-17)

### Bug Fixes

- **icon:** display icons from dsfr 🤓 ([#526](https://github.com/proconnect-gouv/hyyypertool/issues/526)) ([77f5c31](https://github.com/proconnect-gouv/hyyypertool/commit/77f5c31c9beed94ab410fe6ff389385782850e9f))

## [2024.9.5](https://github.com/proconnect-gouv/hyyypertool/compare/2024.9.4...2024.9.5) (2024-09-17)

### Features

- **moderation:** auto mark as resolved ([#525](https://github.com/proconnect-gouv/hyyypertool/issues/525)) ([1d6301e](https://github.com/proconnect-gouv/hyyypertool/commit/1d6301ee5fbebadb575fb8b3fb244c0f8181ff0f))

## [2024.9.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.9.3...2024.9.4) (2024-09-12)

## [2024.9.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.9.2...2024.9.3) (2024-09-12)

### Features

- **email:** add invalid_job template ([93ca782](https://github.com/proconnect-gouv/hyyypertool/commit/93ca782093fcdb2f05fa9e22a840a5daeb802806))

## [2024.9.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.9.1...2024.9.2) (2024-09-10)

### Bug Fixes

- **organization:** retrict user organization field select query ([#512](https://github.com/proconnect-gouv/hyyypertool/issues/512)) ([83ad426](https://github.com/proconnect-gouv/hyyypertool/commit/83ad426bc9234d6f16308cb8e674eb4518811169))

## [2024.9.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.9.0...2024.9.1) (2024-09-09)

### Bug Fixes

- **organization:** retrict user field select query ([#502](https://github.com/proconnect-gouv/hyyypertool/issues/502)) ([4f9d81a](https://github.com/proconnect-gouv/hyyypertool/commit/4f9d81a9256e5899b1606df76ca2588bbb89a7bd))

# [2024.9.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.8.4...2024.9.0) (2024-09-09)

### Reverts

- Revert "chore(deps): bump @happy-dom/global-registrator from 14.12.3 to 15.7.…" (#496) ([faa1ec6](https://github.com/proconnect-gouv/hyyypertool/commit/faa1ec640216e15dbc64e94208b4b716e6f56584)), closes [#496](https://github.com/proconnect-gouv/hyyypertool/issues/496)

## [2024.8.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.8.3...2024.8.4) (2024-08-29)

### Bug Fixes

- **moderation:** add nickname to new conversatino ([a5337f4](https://github.com/proconnect-gouv/hyyypertool/commit/a5337f43f786aed9282f7815ff652ff72c4ce794))

## [2024.8.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.8.2...2024.8.3) (2024-08-29)

### Features

- **domains:** add copy button next the domain name ([#472](https://github.com/proconnect-gouv/hyyypertool/issues/472)) ([f9bb9bb](https://github.com/proconnect-gouv/hyyypertool/commit/f9bb9bb40cf8d3be2bd1adb08a9b6900cba58473)), closes [#463](https://github.com/proconnect-gouv/hyyypertool/issues/463)
- **domains:** exclude unipersonnelle organizations ([#475](https://github.com/proconnect-gouv/hyyypertool/issues/475)) ([f50c6f2](https://github.com/proconnect-gouv/hyyypertool/commit/f50c6f2eecaba640b121ffbdec19f226eeb72c76)), closes [#457](https://github.com/proconnect-gouv/hyyypertool/issues/457)
- **domains:** order by member_count ([#474](https://github.com/proconnect-gouv/hyyypertool/issues/474)) ([08d7f8b](https://github.com/proconnect-gouv/hyyypertool/commit/08d7f8b905ab225f51fdb1c26a4ef5654ee97946))
- **moderation:** support crisp tickets ([#485](https://github.com/proconnect-gouv/hyyypertool/issues/485)) ([9dfd604](https://github.com/proconnect-gouv/hyyypertool/commit/9dfd604a4b6e9a4042316ee10ce5d2fdcedf20fe))

## [2024.8.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.8.1...2024.8.2) (2024-08-21)

### Bug Fixes

- **domain:** line order and crazy refresh ([#470](https://github.com/proconnect-gouv/hyyypertool/issues/470)) ([cf0b10c](https://github.com/proconnect-gouv/hyyypertool/commit/cf0b10c89a71218a3e3c32f6f8ea8501b3494c7b)), closes [#465](https://github.com/proconnect-gouv/hyyypertool/issues/465)
- **domains:** search not working due to query typo ([#468](https://github.com/proconnect-gouv/hyyypertool/issues/468)) ([e5a0f1f](https://github.com/proconnect-gouv/hyyypertool/commit/e5a0f1fafbf85f82c00f8005ff3c88de1676d480)), closes [#461](https://github.com/proconnect-gouv/hyyypertool/issues/461)

### Features

- **domains:** add verification link on the row ([#471](https://github.com/proconnect-gouv/hyyypertool/issues/471)) ([9505c44](https://github.com/proconnect-gouv/hyyypertool/commit/9505c4430132304dc0a5ef3304ca324fb6a82e37)), closes [#464](https://github.com/proconnect-gouv/hyyypertool/issues/464)

## [2024.8.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.8.0...2024.8.1) (2024-08-06)

### Bug Fixes

- **domains:** list null verification_type ([7556c83](https://github.com/proconnect-gouv/hyyypertool/commit/7556c83b9140343d5f1b7223bada6f0fd4a68e93))

### Features

- **domains:** autorized if null ([ed417e0](https://github.com/proconnect-gouv/hyyypertool/commit/ed417e067fba4871f8e6fab82ce20fe48095b3b6))

# [2024.8.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.7.6...2024.8.0) (2024-08-01)

### Bug Fixes

- **ui:** use fr-FR rules ([#429](https://github.com/proconnect-gouv/hyyypertool/issues/429)) ([6a57496](https://github.com/proconnect-gouv/hyyypertool/commit/6a574968cc7eb8d50c9726a527b57a1d54307dfd))

### Features

- **moderation:** use details on organization members ([#424](https://github.com/proconnect-gouv/hyyypertool/issues/424)) ([a0dbaec](https://github.com/proconnect-gouv/hyyypertool/commit/a0dbaecafc725b573f7f0294d96ace6741ded3e7))
- **users:** add confirm before deleting a user account ([#423](https://github.com/proconnect-gouv/hyyypertool/issues/423)) ([72177da](https://github.com/proconnect-gouv/hyyypertool/commit/72177dac4c010a876d7694f03d4aefa3dc0e733e))

## [2024.7.6](https://github.com/proconnect-gouv/hyyypertool/compare/2024.7.5...2024.7.6) (2024-07-29)

### Bug Fixes

- **database:** uncomment migration script ([02719b6](https://github.com/proconnect-gouv/hyyypertool/commit/02719b6cbd8aedf9b19e801097ebbc74fa29a742))
- **organization:** update the updated_at ([#410](https://github.com/proconnect-gouv/hyyypertool/issues/410)) ([dd4e95d](https://github.com/proconnect-gouv/hyyypertool/commit/dd4e95d56f728851dd6c257373fa5b1f8a115776))

### Features

- **moderation:** use identite sdk ([2ccca91](https://github.com/proconnect-gouv/hyyypertool/commit/2ccca9102a74f8f33f66310b0b940794affd3b0a))
- **identite:** refactor moderations ([#411](https://github.com/proconnect-gouv/hyyypertool/issues/411)) ([f193b79](https://github.com/proconnect-gouv/hyyypertool/commit/f193b7934690d79e884c16477995e66d34300d53))

## [2024.7.5](https://github.com/proconnect-gouv/hyyypertool/compare/2024.7.4...2024.7.5) (2024-07-19)

### Bug Fixes

- **organization:** keep page after row action ([#409](https://github.com/proconnect-gouv/hyyypertool/issues/409)) ([47c2008](https://github.com/proconnect-gouv/hyyypertool/commit/47c20081981b56be8e751a36503c896279083c6a)), closes [#347](https://github.com/proconnect-gouv/hyyypertool/issues/347)

### Features

- **moderations:** add profile detail section ([#407](https://github.com/proconnect-gouv/hyyypertool/issues/407)) ([445c84e](https://github.com/proconnect-gouv/hyyypertool/commit/445c84ef94a41110fe609eb8d711c0cc11f93769)), closes [#330](https://github.com/proconnect-gouv/hyyypertool/issues/330) [#84](https://github.com/proconnect-gouv/hyyypertool/issues/84)

### Performance Improvements

- **user:** exact column user query ([#405](https://github.com/proconnect-gouv/hyyypertool/issues/405)) ([a8b5f23](https://github.com/proconnect-gouv/hyyypertool/commit/a8b5f23c7377a7d932b3d51c4829a5fbf193b76e))

## [2024.7.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.7.3...2024.7.4) (2024-07-18)

### Bug Fixes

- **app:** do not overwrite existing env variables ([#402](https://github.com/proconnect-gouv/hyyypertool/issues/402)) ([cc404f6](https://github.com/proconnect-gouv/hyyypertool/commit/cc404f6613e9d47f0622caa54d0182658ea3555f))

## [2024.7.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.7.2...2024.7.3) (2024-07-17)

### Features

- **organisations:** add google search per domain ([#401](https://github.com/proconnect-gouv/hyyypertool/issues/401)) ([1142674](https://github.com/proconnect-gouv/hyyypertool/commit/1142674b8e877b9e75acb5a75676ffe2266402f0)), closes [#377](https://github.com/proconnect-gouv/hyyypertool/issues/377)
- **organisations:** add no_validation_means_available ([#400](https://github.com/proconnect-gouv/hyyypertool/issues/400)) ([99c9605](https://github.com/proconnect-gouv/hyyypertool/commit/99c9605eb0b062dd3ec2163160575d7de159c277)), closes [#21](https://github.com/proconnect-gouv/hyyypertool/issues/21) [#378](https://github.com/proconnect-gouv/hyyypertool/issues/378)

## [2024.7.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.7.1...2024.7.2) (2024-07-04)

### Bug Fixes

- **sentry:** use global scope on HEAD and OPTIONS requests ([#386](https://github.com/proconnect-gouv/hyyypertool/issues/386)) ([4c58d0b](https://github.com/proconnect-gouv/hyyypertool/commit/4c58d0b13546caa9520215acf7aca716af843b24))

### Features

- **organizations:** preview unverified domaines in the table ([#385](https://github.com/proconnect-gouv/hyyypertool/issues/385)) ([9249283](https://github.com/proconnect-gouv/hyyypertool/commit/92492830299ef313956d73bd8dd98a92071ef567))

## [2024.7.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.7.0...2024.7.1) (2024-07-03)

### Bug Fixes

- **organization:** wrong moderated member calc ([#379](https://github.com/proconnect-gouv/hyyypertool/issues/379)) ([b00b804](https://github.com/proconnect-gouv/hyyypertool/commit/b00b804ecb5175daf78f39e72a510bfcbf57ea3c))

# [2024.7.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.6.4...2024.7.0) (2024-07-03)

### Features

- **organizations:** new /organizations/domaines page ([#366](https://github.com/proconnect-gouv/hyyypertool/issues/366)) ([a9e3c9a](https://github.com/proconnect-gouv/hyyypertool/commit/a9e3c9a64f467d9e9eb207825b6996fd526523a4))

## [2024.6.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.6.3...2024.6.4) (2024-06-27)

### Features

- **moderation:** add chorus pro error response ([#365](https://github.com/proconnect-gouv/hyyypertool/issues/365)) ([4b65294](https://github.com/proconnect-gouv/hyyypertool/commit/4b652947fcb39580df4343fd4289ec37e726a609))
- **moderation:** remove chorus pro response ([#364](https://github.com/proconnect-gouv/hyyypertool/issues/364)) ([56afda6](https://github.com/proconnect-gouv/hyyypertool/commit/56afda6c6540071998746fb25ca2206a3a488eb1))

## [2024.6.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.6.2...2024.6.3) (2024-06-27)

## [2024.6.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.6.1...2024.6.2) (2024-06-26)

### Features

- **moderation:** only list email of user with the same family name ([#342](https://github.com/proconnect-gouv/hyyypertool/issues/342)) ([84c9e15](https://github.com/proconnect-gouv/hyyypertool/commit/84c9e15e490ca37ff8c195c127ce47100e62da8b))
- **moderations:** remoe datapass link ([#361](https://github.com/proconnect-gouv/hyyypertool/issues/361)) ([ed30786](https://github.com/proconnect-gouv/hyyypertool/commit/ed30786cbd2ca9f3e146e451fe13e7c63c54f564))

## [2024.6.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.6.0...2024.6.1) (2024-06-21)

### Bug Fixes

- **moderations:** leader list link use siren ([#344](https://github.com/proconnect-gouv/hyyypertool/issues/344)) ([9e84b1e](https://github.com/proconnect-gouv/hyyypertool/commit/9e84b1ec36ee550562294baba27046320499df39))

### Features

- **moderation:** replace id by adresse ([#341](https://github.com/proconnect-gouv/hyyypertool/issues/341)) ([7cdad68](https://github.com/proconnect-gouv/hyyypertool/commit/7cdad685c3b0881e521c2c0cc6cb8aa76ee11803))
- **moderations:** add see leader list link ([#343](https://github.com/proconnect-gouv/hyyypertool/issues/343)) ([78c486e](https://github.com/proconnect-gouv/hyyypertool/commit/78c486e66d90fecb1c8f65b68f64a57879618068))

# [2024.6.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.5.0...2024.6.0) (2024-06-17)

### Bug Fixes

- **zammad:** no more immutable errors ([#294](https://github.com/proconnect-gouv/hyyypertool/issues/294)) ([1b4f5f3](https://github.com/proconnect-gouv/hyyypertool/commit/1b4f5f3847eea0aa639e11e655e81b2a375c6efe))

# [2024.5.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.4.3...2024.5.0) (2024-05-21)

### Bug Fixes

- **app:** typo on error page ([5397afa](https://github.com/proconnect-gouv/hyyypertool/commit/5397afaea10fe936c3bcfdbf8bda07cf3bcdeed3))
- **pkg:** update dependencies ([#276](https://github.com/proconnect-gouv/hyyypertool/issues/276)) ([fb35235](https://github.com/proconnect-gouv/hyyypertool/commit/fb352355feedbe62470f6da4a5acd7b257b31dff))

### Features

- **identite:** update database schema ([#284](https://github.com/proconnect-gouv/hyyypertool/issues/284)) ([4f1fea1](https://github.com/proconnect-gouv/hyyypertool/commit/4f1fea1e33eb3fa76500121902c62e0c69f17629))

### Reverts

- Revert "chore(deps-dev): bump drizzle-kit from 0.20.17 to 0.21.1 (#270)" ([5054e51](https://github.com/proconnect-gouv/hyyypertool/commit/5054e5184f130680ee4e1fc23e61a8a89082a522)), closes [#270](https://github.com/proconnect-gouv/hyyypertool/issues/270)

## [2024.4.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.4.2...2024.4.3) (2024-04-26)

## [2024.4.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.4.1...2024.4.2) (2024-04-25)

### Features

- **app:** allow sentry tracing ([#233](https://github.com/proconnect-gouv/hyyypertool/issues/233)) ([184f9a3](https://github.com/proconnect-gouv/hyyypertool/commit/184f9a326805cd4b4ca7f7c882ee984a6bd7abe3))

## [2024.4.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.4.0...2024.4.1) (2024-04-22)

### Features

- **app:** try attachStacktrace on sentry ([e932238](https://github.com/proconnect-gouv/hyyypertool/commit/e9322382fb568cae9a242445f240d9f4c6007f65))
- **app:** use hono/compress ([#191](https://github.com/proconnect-gouv/hyyypertool/issues/191)) ([16e3013](https://github.com/proconnect-gouv/hyyypertool/commit/16e301397abe84e3f5dede129a51f8817076d7b7))

# [2024.4.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.14...2024.4.0) (2024-04-15)

### Features

- **moderation:** add reponse for Chorus Pro ([#190](https://github.com/proconnect-gouv/hyyypertool/issues/190)) ([4c532f9](https://github.com/proconnect-gouv/hyyypertool/commit/4c532f90eb3ee247a3ebd527fba7290de4ede839))

## [2024.3.14](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.13...2024.3.14) (2024-03-28)

### Features

- **moderation:** list the family similar user ([#171](https://github.com/proconnect-gouv/hyyypertool/issues/171)) ([b0cccf9](https://github.com/proconnect-gouv/hyyypertool/commit/b0cccf9594f776b7089d3a050773df1516ce9af8))

## [2024.3.13](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.12...2024.3.13) (2024-03-28)

### Bug Fixes

- **organization:** ensure to remove unknow depot date form the document list ([#169](https://github.com/proconnect-gouv/hyyypertool/issues/169)) ([590b88a](https://github.com/proconnect-gouv/hyyypertool/commit/590b88a4cd86715904624b9c535b8338b7053255))

## [2024.3.12](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.11...2024.3.12) (2024-03-28)

### Features

- **moderation:** detect same user name ([#167](https://github.com/proconnect-gouv/hyyypertool/issues/167)) ([fe49d69](https://github.com/proconnect-gouv/hyyypertool/commit/fe49d690677362bffefcd91c7c328a96ea4af61a))

## [2024.3.11](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.10...2024.3.11) (2024-03-27)

### Bug Fixes

- **moderation:** go back after mark as processed ([#164](https://github.com/proconnect-gouv/hyyypertool/issues/164)) ([8cacecd](https://github.com/proconnect-gouv/hyyypertool/commit/8cacecdda3c15b7ff1e6c1bd8ea260e8118bdd15)), closes [#161](https://github.com/proconnect-gouv/hyyypertool/issues/161)
- **moderations:** force autoreload on load ([#165](https://github.com/proconnect-gouv/hyyypertool/issues/165)) ([431b3dc](https://github.com/proconnect-gouv/hyyypertool/commit/431b3dc23636bcd2aefc0aab3ff3e9554b7bbdb0))

## [2024.3.10](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.9...2024.3.10) (2024-03-27)

### Bug Fixes

- **moderation:** allow to refuse without notifying the user ([#162](https://github.com/proconnect-gouv/hyyypertool/issues/162)) ([dda6df2](https://github.com/proconnect-gouv/hyyypertool/commit/dda6df2ecf4f6bb16fbe56568b46ae5f4913cc9b))

## [2024.3.9](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.8...2024.3.9) (2024-03-27)

### Features

- **moderation:** guess if already member ([#157](https://github.com/proconnect-gouv/hyyypertool/issues/157)) ([a1a7a72](https://github.com/proconnect-gouv/hyyypertool/commit/a1a7a72b49852877fb599d748fb31da1712f2022))

## [2024.3.8](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.7...2024.3.8) (2024-03-26)

### Features

- **app:** update api pattern ([#155](https://github.com/proconnect-gouv/hyyypertool/issues/155)) ([169eab8](https://github.com/proconnect-gouv/hyyypertool/commit/169eab806cd49b7c85abfdc516af26bce0cd1300))
- **moderation:** send notification with a checkbox ([#156](https://github.com/proconnect-gouv/hyyypertool/issues/156)) ([5ff96da](https://github.com/proconnect-gouv/hyyypertool/commit/5ff96da77a7b0383f8deea1bafa2641bd7f66525))

## [2024.3.7](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.6...2024.3.7) (2024-03-25)

### Features

- **moderation:** use comment field as history ([#154](https://github.com/proconnect-gouv/hyyypertool/issues/154)) ([5136473](https://github.com/proconnect-gouv/hyyypertool/commit/5136473060fe0db957b5d7ef3e18e57540ef230a))

## [2024.3.6](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.5...2024.3.6) (2024-03-25)

### Bug Fixes

- **app:** do not change header of finalized context ([f303930](https://github.com/proconnect-gouv/hyyypertool/commit/f30393099a8f46f5e79df316774642b92b06eeb6))
- **app:** type error immutable header ([1f1f8ad](https://github.com/proconnect-gouv/hyyypertool/commit/1f1f8ada8f4a4ce4115e93b52179403ec34d73f3))
- **ui:** Rrrr typo ([831bd46](https://github.com/proconnect-gouv/hyyypertool/commit/831bd460acb9e51db389e94a949e2456d8f39c56))
- **users:** false empty organization ([#146](https://github.com/proconnect-gouv/hyyypertool/issues/146)) ([1ed11c2](https://github.com/proconnect-gouv/hyyypertool/commit/1ed11c2df5357936916e0e45cb9a8ef934d14b5b))

### Features

- **infra:** use join to concat path ([41262fa](https://github.com/proconnect-gouv/hyyypertool/commit/41262fa99ca3728fe4962591e799ed727f925d2a))
- **moderation:** add domain through the action panel ([#142](https://github.com/proconnect-gouv/hyyypertool/issues/142)) ([a4ffcdc](https://github.com/proconnect-gouv/hyyypertool/commit/a4ffcdc96c4d00ea6123b9fad5e9f44774b5b150))
- **moderation:** add extra reject fields ([3e92517](https://github.com/proconnect-gouv/hyyypertool/commit/3e925172249128062799d376469b6738ead1ab2c))
- **moderation:** desicison section first iteration ([#141](https://github.com/proconnect-gouv/hyyypertool/issues/141)) ([5d43bba](https://github.com/proconnect-gouv/hyyypertool/commit/5d43bba2b604bae36293cfa73e6fadeb580a3786))
- **moderation:** each response is a file ([8dcd263](https://github.com/proconnect-gouv/hyyypertool/commit/8dcd26388aab90326c9c1decf6fa9e202f787136))
- **moderation:** refresh user oganization table ([#136](https://github.com/proconnect-gouv/hyyypertool/issues/136)) ([11767b6](https://github.com/proconnect-gouv/hyyypertool/commit/11767b6947059596bdcf214f7b4533b915c5ac25))
- **moderation:** rejected behavior ([#148](https://github.com/proconnect-gouv/hyyypertool/issues/148)) ([f114e92](https://github.com/proconnect-gouv/hyyypertool/commit/f114e92d90c09104c817fce740e2999e6e60b892))
- **moderation:** use checkbox too add member ([#153](https://github.com/proconnect-gouv/hyyypertool/issues/153)) ([b8b6606](https://github.com/proconnect-gouv/hyyypertool/commit/b8b66067a4b4ac19689ea0770d7cddc73019518a))
- **ui:** add copy_to_clipboard script ([#143](https://github.com/proconnect-gouv/hyyypertool/issues/143)) ([f325046](https://github.com/proconnect-gouv/hyyypertool/commit/f3250467f2fe7cb80bbd795b7b1f416879ad2464))
- **user:** change job label ([384ac9c](https://github.com/proconnect-gouv/hyyypertool/commit/384ac9cf9838bbc991de12b6dfdad831954cf176))
- **user:** change job label (2) ([04c444c](https://github.com/proconnect-gouv/hyyypertool/commit/04c444c9b627bed0e928121c885d850b9a642277))

### Reverts

- Revert "chore(deps): update dependencies" ([5148feb](https://github.com/proconnect-gouv/hyyypertool/commit/5148febe00ba47faecdf3531899b2f9cdda88768))

## [2024.3.5](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.4...2024.3.5) (2024-03-12)

### Bug Fixes

- **moderation:** safe parse pagination ([27ee0ec](https://github.com/proconnect-gouv/hyyypertool/commit/27ee0ece52372e0c4f4095740b13ee816f2eeb73))
- **moderation:** to is undefined for tsx ([3442486](https://github.com/proconnect-gouv/hyyypertool/commit/34424860ed17fb13894ef4a55c1f19b579312f35))

## [2024.3.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.3...2024.3.4) (2024-03-12)

### Bug Fixes

- **scalingo:** use bun v1.0.21 ([5d7c875](https://github.com/proconnect-gouv/hyyypertool/commit/5d7c875f42544cea55cf8a275c3c6f25d296fc73))
- **scalingo:** use bun v1.0.22 ([668d3db](https://github.com/proconnect-gouv/hyyypertool/commit/668d3dbdd5916ef0e3f2ba2f816a596ef6c548f9))
- **scalingo:** use bun v1.0.23 ([56e7615](https://github.com/proconnect-gouv/hyyypertool/commit/56e7615e251a5c5d38e8d82a3a9f0cb8c32c5c2d))

### Features

- **ui:** add refresh button ([#138](https://github.com/proconnect-gouv/hyyypertool/issues/138)) ([8d1ba3d](https://github.com/proconnect-gouv/hyyypertool/commit/8d1ba3d9ce09c50dbb5f79f86f865c0763802649))

### Reverts

- **scalingo:** node id needed now ([61d714f](https://github.com/proconnect-gouv/hyyypertool/commit/61d714f70a6946cba69d473f7c81ecfaa7347011))
- **scalingo:** use bun v1.0.30 ([1f5905d](https://github.com/proconnect-gouv/hyyypertool/commit/1f5905daa29b906f2d71a9c0f8ea2ebaed5cfb89))

## [2024.3.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.2...2024.3.3) (2024-03-08)

### Bug Fixes

- **moderation:** include the day in page request ([#137](https://github.com/proconnect-gouv/hyyypertool/issues/137)) ([9c217b4](https://github.com/proconnect-gouv/hyyypertool/commit/9c217b445ed8573d2198c3ae8a82ab83e5ed930c))

## [2024.3.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.1...2024.3.2) (2024-03-08)

### Bug Fixes

- **moderation:** ensure to use the current page on refresh ([#135](https://github.com/proconnect-gouv/hyyypertool/issues/135)) ([f7ea811](https://github.com/proconnect-gouv/hyyypertool/commit/f7ea8112632b2186d09ccbfbd558346e0f1ee89f))
- **moderation:** organization member stays empty ([#133](https://github.com/proconnect-gouv/hyyypertool/issues/133)) ([177f8ca](https://github.com/proconnect-gouv/hyyypertool/commit/177f8ca2a6d94907a36fbe72019073adb7a245a4))

### Features

- **moderation:** popover menu ([#129](https://github.com/proconnect-gouv/hyyypertool/issues/129)) ([788f664](https://github.com/proconnect-gouv/hyyypertool/commit/788f6640fb1aa24b909b490eed5036c8e9bac610))
- **moderation:** trigger reload user in organization ([#134](https://github.com/proconnect-gouv/hyyypertool/issues/134)) ([106e34c](https://github.com/proconnect-gouv/hyyypertool/commit/106e34cefa24a1ea8a95c9d8c1055da6ea0cd2e8))
- **ui:** share menu item style ([#130](https://github.com/proconnect-gouv/hyyypertool/issues/130)) ([434bb29](https://github.com/proconnect-gouv/hyyypertool/commit/434bb29b97fa75726696773aa25a4946b00d1a7c))

## [2024.3.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.3.0...2024.3.1) (2024-03-05)

### Features

- **hono-slotify:** initialisation ([#127](https://github.com/proconnect-gouv/hyyypertool/issues/127)) ([a5a461b](https://github.com/proconnect-gouv/hyyypertool/commit/a5a461bf6bdad55363c16c05a214358a46f08a84))
- **moderation:** add reponse for existing account ([#128](https://github.com/proconnect-gouv/hyyypertool/issues/128)) ([04b9cfd](https://github.com/proconnect-gouv/hyyypertool/commit/04b9cfddc96a5858e6f5f9e15ebdc5b63c7a60aa)), closes [#126](https://github.com/proconnect-gouv/hyyypertool/issues/126)

# [2024.3.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.9...2024.3.0) (2024-03-05)

### Bug Fixes

- **moderation:** parsed search query can't be nullish ([#119](https://github.com/proconnect-gouv/hyyypertool/issues/119)) ([fb8ce3f](https://github.com/proconnect-gouv/hyyypertool/commit/fb8ce3f85c14b1f406db0a491a660861ed764d5f))
- **moderation:** wrong day filter timezone ([4f05b6c](https://github.com/proconnect-gouv/hyyypertool/commit/4f05b6cfb078591369d263de7ccdfc54eebc239c)), closes [#120](https://github.com/proconnect-gouv/hyyypertool/issues/120) [#117](https://github.com/proconnect-gouv/hyyypertool/issues/117)
- **scalingo:** use bun v1.0.24 ([#118](https://github.com/proconnect-gouv/hyyypertool/issues/118)) ([474e99d](https://github.com/proconnect-gouv/hyyypertool/commit/474e99d622a94a608c51498c26c6856eecb0fec3))

### Features

- **moderation:** change organization members table ([#124](https://github.com/proconnect-gouv/hyyypertool/issues/124)) ([7d9132c](https://github.com/proconnect-gouv/hyyypertool/commit/7d9132cfd9a775b012dbc98789d3a92ce0132134))
- **moderation:** isolate action button ([#125](https://github.com/proconnect-gouv/hyyypertool/issues/125)) ([1288aeb](https://github.com/proconnect-gouv/hyyypertool/commit/1288aebe5ff8dfe57b391fa7dada2e8067918dc2))

## [2024.2.9](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.8...2024.2.9) (2024-02-29)

### Bug Fixes

- **moderation:** typo missing e to plateforme ([#113](https://github.com/proconnect-gouv/hyyypertool/issues/113)) ([c44eb76](https://github.com/proconnect-gouv/hyyypertool/commit/c44eb76e96f65cd12425268c3425e964517700cc))
- **scalingo:** use bun v1.0.25 ([#108](https://github.com/proconnect-gouv/hyyypertool/issues/108)) ([71fc4a4](https://github.com/proconnect-gouv/hyyypertool/commit/71fc4a4e6966a7d64387c38c8a83ee452b3ebdae))

### Features

- **moderations:** add day filter ([#109](https://github.com/proconnect-gouv/hyyypertool/issues/109)) ([81cb54e](https://github.com/proconnect-gouv/hyyypertool/commit/81cb54e3354bd0f926878bc44b2b89886d1c3014))

## [2024.2.8](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.7...2024.2.8) (2024-02-27)

### Bug Fixes

- **moderation:** scroll to latest message ([#104](https://github.com/proconnect-gouv/hyyypertool/issues/104)) ([0c498e6](https://github.com/proconnect-gouv/hyyypertool/commit/0c498e6872340b7a36537b786c71d27d3ba9cb7e))

## [2024.2.7](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.6...2024.2.7) (2024-02-27)

### Features

- **app:** introduce hx_urls ([#96](https://github.com/proconnect-gouv/hyyypertool/issues/96)) ([45f6461](https://github.com/proconnect-gouv/hyyypertool/commit/45f646115b7be8fc4890fb8f411994e9fe77b24f))
- **app:** upgrade ui internal code ([88eec80](https://github.com/proconnect-gouv/hyyypertool/commit/88eec80dc3588aec8db150c5bc9836c5710d1af1))
- **moderation:** add not found page ([#95](https://github.com/proconnect-gouv/hyyypertool/issues/95)) ([4f87e33](https://github.com/proconnect-gouv/hyyypertool/commit/4f87e3300579506cbad57892c6e82c793a67548e))
- **moderation:** auto go back after marked as proceseed ([#98](https://github.com/proconnect-gouv/hyyypertool/issues/98)) ([62b2fd2](https://github.com/proconnect-gouv/hyyypertool/commit/62b2fd227ecf32ff5301017d4220086f6da0a999)), closes [#12](https://github.com/proconnect-gouv/hyyypertool/issues/12)
- **moderation:** better action button behaviour ([#94](https://github.com/proconnect-gouv/hyyypertool/issues/94)) ([a05ec29](https://github.com/proconnect-gouv/hyyypertool/commit/a05ec29f678024974f797eca0a964c5138dc05e2))
- **moderation:** force check show processed requests on search ([#97](https://github.com/proconnect-gouv/hyyypertool/issues/97)) ([af4ec3e](https://github.com/proconnect-gouv/hyyypertool/commit/af4ec3ee6ebf350702f4babe4ccc7ac8f3d56cc2))

## [2024.2.6](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.5...2024.2.6) (2024-02-20)

### Features

- **moderation:** add moderation type emoji in header ([#70](https://github.com/proconnect-gouv/hyyypertool/issues/70)) ([e0037a0](https://github.com/proconnect-gouv/hyyypertool/commit/e0037a04a37ccf0bc6b9e8b72aef12be3fbe4fda))
- **moderation:** add refus comptable response ([#72](https://github.com/proconnect-gouv/hyyypertool/issues/72)) ([d20803e](https://github.com/proconnect-gouv/hyyypertool/commit/d20803ec4d6d7af8e1bfc2ed4b46d4a34fcd9f26))
- **moderation:** inline filter form ([#74](https://github.com/proconnect-gouv/hyyypertool/issues/74)) ([49969e7](https://github.com/proconnect-gouv/hyyypertool/commit/49969e70990e32eed3a278f49a7abf2813b906a2))
- **moderations:** show the processed moderation on search ([#75](https://github.com/proconnect-gouv/hyyypertool/issues/75)) ([9a36f74](https://github.com/proconnect-gouv/hyyypertool/commit/9a36f7404d2f2405e6c441443ab2cc492f97e124))

## [2024.2.5](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.4...2024.2.5) (2024-02-16)

### Features

- **moderation:** add search organization and email domaine ([#69](https://github.com/proconnect-gouv/hyyypertool/issues/69)) ([7e2113f](https://github.com/proconnect-gouv/hyyypertool/commit/7e2113f08f1c76ae641c5d7916bf242042615d0b))

## [2024.2.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.3...2024.2.4) (2024-02-14)

### Bug Fixes

- **moderation:** duplicate_warning not found ([#66](https://github.com/proconnect-gouv/hyyypertool/issues/66)) ([dd252d1](https://github.com/proconnect-gouv/hyyypertool/commit/dd252d182cbe9400a244a01aefab88a42a823010))

## [2024.2.3](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.2...2024.2.3) (2024-02-12)

### Bug Fixes

- **database:** use new Date(0) ([1c9339f](https://github.com/proconnect-gouv/hyyypertool/commit/1c9339febc5844ca11d44d80d9193b587daef579))

### Features

- **database:** update identite schema ([#58](https://github.com/proconnect-gouv/hyyypertool/issues/58)) ([2814b0b](https://github.com/proconnect-gouv/hyyypertool/commit/2814b0bf27d0be3798040d45c456336ea0219272))
- **moderation:** create ticket from moderation reponse ([#61](https://github.com/proconnect-gouv/hyyypertool/issues/61)) ([3812f2b](https://github.com/proconnect-gouv/hyyypertool/commit/3812f2b9b1d60b7f4f3e0d873c3a2adcd599a8d4)), closes [#45](https://github.com/proconnect-gouv/hyyypertool/issues/45)

## [2024.2.2](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.1...2024.2.2) (2024-02-09)

### Bug Fixes

- **organization:** use common pagination schema ([#41](https://github.com/proconnect-gouv/hyyypertool/issues/41)) ([5799d4d](https://github.com/proconnect-gouv/hyyypertool/commit/5799d4d68b1d65feedb5c5b1f5d5d9acd56233ae))

### Features

- **moderation:** add refus prestataires response ([#50](https://github.com/proconnect-gouv/hyyypertool/issues/50)) ([ade5c49](https://github.com/proconnect-gouv/hyyypertool/commit/ade5c498a710330004b4d283c3a55af4a460b950))

### Reverts

- **deps:** hono dependency update ([9ea5638](https://github.com/proconnect-gouv/hyyypertool/commit/9ea5638534b11d5080b442b58c8a3b7468ffe538))

## [2024.2.1](https://github.com/proconnect-gouv/hyyypertool/compare/2024.2.0...2024.2.1) (2024-02-01)

### Features

- **moderation:** add livreurs / mobilic response ([#37](https://github.com/proconnect-gouv/hyyypertool/issues/37)) ([be490cc](https://github.com/proconnect-gouv/hyyypertool/commit/be490cc72a834d1d91c1672d7f3261965aaa816c))

# [2024.2.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.22...2024.2.0) (2024-02-01)

### Features

- allow case-insensitive search ([379c64f](https://github.com/proconnect-gouv/hyyypertool/commit/379c64ffb23b7cbb079f3f1b3474b2ec5c1ebdf0))
- **users:** display iso string ([7fbbc6b](https://github.com/proconnect-gouv/hyyypertool/commit/7fbbc6b5bbc72568fc1563118f91fc486a5ca009))

## [2024.1.22](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.21...2024.1.22) (2024-01-31)

### Bug Fixes

- link icon is just to tiny ([#34](https://github.com/proconnect-gouv/hyyypertool/issues/34)) ([57fcfaa](https://github.com/proconnect-gouv/hyyypertool/commit/57fcfaa435aa0ed3027eb19c43c9b19274ff6a34))

### Features

- **moderation:** try to guest the owner of the ticket ([#33](https://github.com/proconnect-gouv/hyyypertool/issues/33)) ([1982e35](https://github.com/proconnect-gouv/hyyypertool/commit/1982e3568f78f7d50450fe05191f9cbac87a9b14))

## [2024.1.21](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.20...2024.1.21) (2024-01-30)

### Features

- **auth:** add unauthorized page ([#30](https://github.com/proconnect-gouv/hyyypertool/issues/30)) ([49a10a7](https://github.com/proconnect-gouv/hyyypertool/commit/49a10a728c304da978733864e5718289fcc83514))

## [2024.1.20](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.19...2024.1.20) (2024-01-30)

### Features

- **moderations:** add hide join organization filter the table ([#27](https://github.com/proconnect-gouv/hyyypertool/issues/27)) ([58051ed](https://github.com/proconnect-gouv/hyyypertool/commit/58051ed930cc6d97f66321e916987a08defec7dc))

## [2024.1.19](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.18...2024.1.19) (2024-01-29)

### Bug Fixes

- **moderation:** ensure zammad send an email ([#26](https://github.com/proconnect-gouv/hyyypertool/issues/26)) ([a1a05bb](https://github.com/proconnect-gouv/hyyypertool/commit/a1a05bb9a23a553f0fcffc3f081ad475ced1a483))
- **moderations:** refresh the table when visible ([#19](https://github.com/proconnect-gouv/hyyypertool/issues/19)) ([e5a3b04](https://github.com/proconnect-gouv/hyyypertool/commit/e5a3b048e036b84fa17ccaef8533003bd4f8a0e8))
- **moderations:** the table pagination starts at 1 ([#23](https://github.com/proconnect-gouv/hyyypertool/issues/23)) ([0ae26c8](https://github.com/proconnect-gouv/hyyypertool/commit/0ae26c80432adf6cacf7de0291a522c385f0a296))
- **users:** organization member pathname bug in user routes ([8b20f41](https://github.com/proconnect-gouv/hyyypertool/commit/8b20f41fdb33acd778ec512f58c52970c0ee8ba5))

### Features

- add background activity indicator ([#22](https://github.com/proconnect-gouv/hyyypertool/issues/22)) ([8989e3f](https://github.com/proconnect-gouv/hyyypertool/commit/8989e3f9cf1434c23c47f91853f151329af6499e))
- **moderations:** make the whole moderation line clickable ([#24](https://github.com/proconnect-gouv/hyyypertool/issues/24)) ([8482d1e](https://github.com/proconnect-gouv/hyyypertool/commit/8482d1e20371f910bdd11c6efbc2e61d5af24b61))

### Reverts

- **legacy:** add confirm prompt on mark as processed buttons ([#25](https://github.com/proconnect-gouv/hyyypertool/issues/25)) ([6c6cf3d](https://github.com/proconnect-gouv/hyyypertool/commit/6c6cf3db6fc23ffec91025b615a40428182fd219))

## [2024.1.18](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.17...2024.1.18) (2024-01-26)

### Bug Fixes

- **moderation:** pathname bug in organization routes ([b319edf](https://github.com/proconnect-gouv/hyyypertool/commit/b319edfc287ba06b934b46f6b55c2180f4630672))

## [2024.1.17](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.16...2024.1.17) (2024-01-26)

### Bug Fixes

- **moderation:** extract members email in reponse ([b7e4430](https://github.com/proconnect-gouv/hyyypertool/commit/b7e443040104428cbd8f79fa1b292cec9b72ed42))
- **moderation:** list authorized_email_domains in reponse template ([8d264d0](https://github.com/proconnect-gouv/hyyypertool/commit/8d264d081139f8d25f9b48ab1e0c52225588cfb8))

### Features

- **ui:** activate globalViewTransitions ([3df9eaf](https://github.com/proconnect-gouv/hyyypertool/commit/3df9eaf995870680c33f450bb0d67336cc92fc08))

## [2024.1.16](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.15...2024.1.16) (2024-01-25)

### Bug Fixes

- **moderation:** next page ignore part of the filter ([ef326bd](https://github.com/proconnect-gouv/hyyypertool/commit/ef326bd000b767cc6f468c65f4c98a9fec16c10b))
- **moderation:** next page ignore part of the filter (2) ([50d5e31](https://github.com/proconnect-gouv/hyyypertool/commit/50d5e317532e834d0f22ee738cc76964e8641621))

## [2024.1.15](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.14...2024.1.15) (2024-01-25)

### Bug Fixes

- **moderation:** typo on moderation type label ([220d7e6](https://github.com/proconnect-gouv/hyyypertool/commit/220d7e6b930b625a977c72bd8073d6f97652ff3d))

## [2024.1.14](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.13...2024.1.14) (2024-01-25)

### Features

- **moderations:** add hide non_verified_domain ([101046d](https://github.com/proconnect-gouv/hyyypertool/commit/101046df6d021f413749266084d2107a553e75e5))

## [2024.1.13](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.12...2024.1.13) (2024-01-25)

### Bug Fixes

- **moderation:** change magic color number ([302645d](https://github.com/proconnect-gouv/hyyypertool/commit/302645d697f32b34c1b3777ef40524d4ea87007b))

### Features

- **welcome:** auto redirect to /moderation if already logged ([58973a6](https://github.com/proconnect-gouv/hyyypertool/commit/58973a678415d242a211eb602bfbcb7b447b1dcd))

## [2024.1.12](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.11...2024.1.12) (2024-01-25)

### Bug Fixes

- **common:** rename UserError to HTTPError ([2928c7e](https://github.com/proconnect-gouv/hyyypertool/commit/2928c7edf1fdde505d309788c0af28e291784bab))
- **services:** ensure to log the method on error ([ef837f3](https://github.com/proconnect-gouv/hyyypertool/commit/ef837f39ca627cede226729d0ff88bd36028403f))

- feat(moderations)!: move /legacy to /moderations (#9) ([f3aa797](https://github.com/proconnect-gouv/hyyypertool/commit/f3aa797ba0caa0abedc29b42cbf3bbe30022ab51)), closes [#9](https://github.com/proconnect-gouv/hyyypertool/issues/9)
- feat(legacy)!: change moderation navigation (#8) ([86af83e](https://github.com/proconnect-gouv/hyyypertool/commit/86af83e4183ad124c6ef23b9ccb858f1e87a57d2)), closes [#8](https://github.com/proconnect-gouv/hyyypertool/issues/8)

### Features

- **legacy:** add confirm prompt on mark as processed buttons ([f75e864](https://github.com/proconnect-gouv/hyyypertool/commit/f75e8648190ef6bc553267bf87beb6ea19ae15d4))
- **legacy:** centrelize moderation id name ([1b6f889](https://github.com/proconnect-gouv/hyyypertool/commit/1b6f8895d9a5b5c51c11b6186f3131ffa17a4476))

### BREAKING CHANGES

- the `/legacy` is no more `/moderations`
- the `/legacy?id=xxxx` is no more `/legacy/moderations/xxxx`

## [2024.1.11](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.10...2024.1.11) (2024-01-24)

### Features

- **legacy:** display latest users and organizations first ([3c2d76b](https://github.com/proconnect-gouv/hyyypertool/commit/3c2d76b5a84292256b3228454c17fb18966cb28f))
- **legacy:** separate row and links ([d8010a4](https://github.com/proconnect-gouv/hyyypertool/commit/d8010a4243c5e9f648b2fb31d0574765dbc2a4a0))

## [2024.1.10](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.9...2024.1.10) (2024-01-24)

### Features

- **legacy:** show more moderations ([c8e3532](https://github.com/proconnect-gouv/hyyypertool/commit/c8e3532fe6459a1599014e89efe5fefdf734ea72))

## [2024.1.9](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.8...2024.1.9) (2024-01-24)

### Features

- **legacy:** mark rejected moderations ([226343b](https://github.com/proconnect-gouv/hyyypertool/commit/226343bba888d7f2c04794b8a8eb13e04c8677a5))

## [2024.1.8](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.7...2024.1.8) (2024-01-24)

### Features

- **legacy:** add comment field in the shadow ([53b84d3](https://github.com/proconnect-gouv/hyyypertool/commit/53b84d37209e72a0d96f411e27186a518e5f3ce3))
- **legacy:** durty dsfr hack for the 01 section ([bffb204](https://github.com/proconnect-gouv/hyyypertool/commit/bffb204281dd13fea53355fafe3257e312d52e80))
- **legacy:** hold the session userinfo in a context through the stream ([b7218f3](https://github.com/proconnect-gouv/hyyypertool/commit/b7218f36a4ee7d26c6277333a6413440ea20370c))
- **legacy:** smooth markers ([4b55378](https://github.com/proconnect-gouv/hyyypertool/commit/4b55378bb00e92aed86862fa8b6688145d1447db))
- **legacy:** wait 2s for the input to change ([3a3dd18](https://github.com/proconnect-gouv/hyyypertool/commit/3a3dd18a55124e3aa2d385fda0c5c839d1e9b554))
- **ui:** add input group hint ([c8e238e](https://github.com/proconnect-gouv/hyyypertool/commit/c8e238e271160d32345387b3f1c8053ca10eea1d))

## [2024.1.7](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.6...2024.1.7) (2024-01-23)

### Features

- **legacy:** duplicate warning list the moderation with state ([ce89ebb](https://github.com/proconnect-gouv/hyyypertool/commit/ce89ebbbe5da34ff95302c5985b63ab482520c5b))
- **legacy:** isolate duplicate warning ([c461944](https://github.com/proconnect-gouv/hyyypertool/commit/c461944e86083248eb4717e56fa2b5a272f8e4c3))

## [2024.1.6](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.5...2024.1.6) (2024-01-22)

### Bug Fixes

- **legacy:** display moderation created_at not user's ([40ad9ca](https://github.com/proconnect-gouv/hyyypertool/commit/40ad9ca09dc8f87b4dc92da078a47a7367897dbb))

## [2024.1.5](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.4...2024.1.5) (2024-01-22)

### Features

- **health:** add zammad me check ([c92bcb1](https://github.com/proconnect-gouv/hyyypertool/commit/c92bcb156a1df80c1d1bad3b0cd0c856d8296e42))

## [2024.1.4](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.3...2024.1.4) (2024-01-22)

# [2024.2.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.1.2...2024.2.0) (2024-01-22)

### Features

- **sentry:** better sentry tags ([7220125](https://github.com/proconnect-gouv/hyyypertool/commit/72201253871ac1aa7cca3d88c4f9c0693d8014eb))

# [2024.2.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.01.18.0...2024.2.0) (2024-01-22)

### Features

- **legacy:** major zammad power ([8a58122](https://github.com/proconnect-gouv/hyyypertool/commit/8a581228693ba42c7cf17fb53e0c8c1cca910c53))
- restrict users ([49d7b2c](https://github.com/proconnect-gouv/hyyypertool/commit/49d7b2c62af5d8399018619bc0fdd3e6d9e22e20))

## [2024.1.22-0.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.01.18.0...null) (2024-01-22)

### Features

- **legacy:** major zammad power ([8a58122](https://github.com/proconnect-gouv/hyyypertool/commit/8a581228693ba42c7cf17fb53e0c8c1cca910c53))
- restrict users ([49d7b2c](https://github.com/proconnect-gouv/hyyypertool/commit/49d7b2c62af5d8399018619bc0fdd3e6d9e22e20))

# [2024.01.18.0](https://github.com/proconnect-gouv/hyyypertool/compare/2024.01.11.0...2024.01.18.0) (2024-01-22)

### Bug Fixes

- **legacy:** inversed is_external action ([e81e3bd](https://github.com/proconnect-gouv/hyyypertool/commit/e81e3bda6b9094cb9b30aa14870266801df88c69))
- **legacy:** remove host prefixes from action buttons ([7d10cdd](https://github.com/proconnect-gouv/hyyypertool/commit/7d10cddb4e0007e444fc5209696fa3101f56b06d))
- make email and name required by default ([b604606](https://github.com/proconnect-gouv/hyyypertool/commit/b604606eb3d5ecd009ac4c2ffa2d181c54b35e9c))
- **organizations:** add verified route ([0da5c0a](https://github.com/proconnect-gouv/hyyypertool/commit/0da5c0a509df8e0fa2e7ce0772a5e6bbed99df54))
- use AGENTCONNECT_OIDC_SCOPE as scope ([b411e25](https://github.com/proconnect-gouv/hyyypertool/commit/b411e259f589c5abc4881514148edcf80d9ee59d))
- use direct env version number ([a0ca6b4](https://github.com/proconnect-gouv/hyyypertool/commit/a0ca6b404c35ec4559144d3da02e586aaff93eda))

### Features

- add reel 404 page ([5211d7d](https://github.com/proconnect-gouv/hyyypertool/commit/5211d7d6ebabf0833cb048ac8c4e64ad1867fbe3))
- dummy orange buttons ([83743a8](https://github.com/proconnect-gouv/hyyypertool/commit/83743a8fd2c50141a807671045cc81c2d67ca0b2))
- force major version update ([b23c390](https://github.com/proconnect-gouv/hyyypertool/commit/b23c390868739657dc33fe9d054c89fcf685829f))
- introduce sentry error catcher ([3525d0c](https://github.com/proconnect-gouv/hyyypertool/commit/3525d0caa5d20584032c90692b1dc08c8b2cee46))
- **legacy:** major zammad power ([8a58122](https://github.com/proconnect-gouv/hyyypertool/commit/8a581228693ba42c7cf17fb53e0c8c1cca910c53))
- **legacy:** remove 4th section ([79bda07](https://github.com/proconnect-gouv/hyyypertool/commit/79bda071340bacc050dabffae3c26ad369d8f69e))
- **legacy:** sort by last created at by default ([4a85a9c](https://github.com/proconnect-gouv/hyyypertool/commit/4a85a9c876bbcfa70b760838e85a972e386ba21e))
- **moderations:** display is_external if defined ([371b4ea](https://github.com/proconnect-gouv/hyyypertool/commit/371b4ead59f4fe52d8634634562358ae2c4c5b48))
- **moderations:** share type to emoji ([bc15afa](https://github.com/proconnect-gouv/hyyypertool/commit/bc15afa59f54256d04d391707fca2403375fb52a))
- **moderations:** support legacy types ([d22e8e9](https://github.com/proconnect-gouv/hyyypertool/commit/d22e8e97721f2f60523198ccf25d9c0fd312136a))
- **organizations:** add join_organization ([8f10142](https://github.com/proconnect-gouv/hyyypertool/commit/8f10142560e6e38cce5ad59c729c315c39ebfc40))
- **organizations:** add link to organization ([9c9f8fc](https://github.com/proconnect-gouv/hyyypertool/commit/9c9f8fc78ab92a2a02298230d15d037f9300f83e))
- **organizations:** add remove verified button ([8f2ed28](https://github.com/proconnect-gouv/hyyypertool/commit/8f2ed284f95da28a8e2b3a57c8e0853a1b832185))
- **organizations:** add see annuaire fiche link ([1e7b126](https://github.com/proconnect-gouv/hyyypertool/commit/1e7b126c8dde0dd1b531d2b6dc7c1173ac896a7b))
- **organizations:** add verified route ([6c7b437](https://github.com/proconnect-gouv/hyyypertool/commit/6c7b437a2ddf5fb794e7a377a77d26b427790a6e))
- **organizations:** call mark-domain-as-verified ([71d7b75](https://github.com/proconnect-gouv/hyyypertool/commit/71d7b758281e52a8e643b6ac0338d842243de0c2))
- **organizations:** share events ([736ca45](https://github.com/proconnect-gouv/hyyypertool/commit/736ca451fe46fefc319feec5cbd70c5ae4c0380f))
- **organizations:** share events using z.enum ([341f325](https://github.com/proconnect-gouv/hyyypertool/commit/341f325867c5ea0c24c3bb32f10a48e153774244))
- **organizations:** use members updated event ([a9224eb](https://github.com/proconnect-gouv/hyyypertool/commit/a9224eb465123a53177daec2450b8ad68105e2cc))
- **proxy:** ensure to proxy before the legacy guard route ([aaed65e](https://github.com/proconnect-gouv/hyyypertool/commit/aaed65ee1382a088b76241f4d1b92e0c1e6d4593))
- **proxy:** ensure to set the guard on legacy routes only ([7d0612a](https://github.com/proconnect-gouv/hyyypertool/commit/7d0612aaa12578f99f65016c557244c3339193f4))
- restrict users ([49d7b2c](https://github.com/proconnect-gouv/hyyypertool/commit/49d7b2c62af5d8399018619bc0fdd3e6d9e22e20))
- **sentry:** add dummy sentry endpoint test ([d4dad64](https://github.com/proconnect-gouv/hyyypertool/commit/d4dad64b027ff85c66c9e65a5da184cc830372b5))
- share the nonce ([86b9be6](https://github.com/proconnect-gouv/hyyypertool/commit/86b9be67306911e1810884470b9db61b55846de5))
- share the nonce (2) ([c9d9d39](https://github.com/proconnect-gouv/hyyypertool/commit/c9d9d39bd3280123fd21d3845ec7f79a7203fabb))
- share the nonce (3) ([cd7149b](https://github.com/proconnect-gouv/hyyypertool/commit/cd7149b82c2e2e884246dc3f896e516cedcccf60))
- share the nonce (4) ([b9a3a52](https://github.com/proconnect-gouv/hyyypertool/commit/b9a3a5208dcafc57b2fe8dedade424de285b0b60))
- **users:** link to moderations ([ab9bebf](https://github.com/proconnect-gouv/hyyypertool/commit/ab9bebf5a8a85563097d07a1018df48c38ee1951))
- **users:** remove and reset button ([5c98475](https://github.com/proconnect-gouv/hyyypertool/commit/5c984750806b738c530f7540628dd28ebf3952d0))

### Reverts

- Revert "ci(github): zdd incremental flag to release-it command" ([916449b](https://github.com/proconnect-gouv/hyyypertool/commit/916449bbcff24dd4465ca7df9b6066e003efde51))

## [2024.1.18](https://github.com/proconnect-gouv/hyyypertool/compare/2024.01.11.0...null) (2024-01-18)

### Bug Fixes

- **legacy:** inversed is_external action ([e81e3bd](https://github.com/proconnect-gouv/hyyypertool/commit/e81e3bda6b9094cb9b30aa14870266801df88c69))
- **legacy:** remove host prefixes from action buttons ([7d10cdd](https://github.com/proconnect-gouv/hyyypertool/commit/7d10cddb4e0007e444fc5209696fa3101f56b06d))
- make email and name required by default ([b604606](https://github.com/proconnect-gouv/hyyypertool/commit/b604606eb3d5ecd009ac4c2ffa2d181c54b35e9c))
- **organizations:** add verified route ([0da5c0a](https://github.com/proconnect-gouv/hyyypertool/commit/0da5c0a509df8e0fa2e7ce0772a5e6bbed99df54))
- use AGENTCONNECT_OIDC_SCOPE as scope ([b411e25](https://github.com/proconnect-gouv/hyyypertool/commit/b411e259f589c5abc4881514148edcf80d9ee59d))
- use direct env version number ([a0ca6b4](https://github.com/proconnect-gouv/hyyypertool/commit/a0ca6b404c35ec4559144d3da02e586aaff93eda))

### Features

- add reel 404 page ([5211d7d](https://github.com/proconnect-gouv/hyyypertool/commit/5211d7d6ebabf0833cb048ac8c4e64ad1867fbe3))
- dummy orange buttons ([83743a8](https://github.com/proconnect-gouv/hyyypertool/commit/83743a8fd2c50141a807671045cc81c2d67ca0b2))
- force major version update ([b23c390](https://github.com/proconnect-gouv/hyyypertool/commit/b23c390868739657dc33fe9d054c89fcf685829f))
- introduce sentry error catcher ([3525d0c](https://github.com/proconnect-gouv/hyyypertool/commit/3525d0caa5d20584032c90692b1dc08c8b2cee46))
- **legacy:** remove 4th section ([79bda07](https://github.com/proconnect-gouv/hyyypertool/commit/79bda071340bacc050dabffae3c26ad369d8f69e))
- **legacy:** sort by last created at by default ([4a85a9c](https://github.com/proconnect-gouv/hyyypertool/commit/4a85a9c876bbcfa70b760838e85a972e386ba21e))
- **moderations:** display is_external if defined ([371b4ea](https://github.com/proconnect-gouv/hyyypertool/commit/371b4ead59f4fe52d8634634562358ae2c4c5b48))
- **moderations:** share type to emoji ([bc15afa](https://github.com/proconnect-gouv/hyyypertool/commit/bc15afa59f54256d04d391707fca2403375fb52a))
- **moderations:** support legacy types ([d22e8e9](https://github.com/proconnect-gouv/hyyypertool/commit/d22e8e97721f2f60523198ccf25d9c0fd312136a))
- **organizations:** add join_organization ([8f10142](https://github.com/proconnect-gouv/hyyypertool/commit/8f10142560e6e38cce5ad59c729c315c39ebfc40))
- **organizations:** add link to organization ([9c9f8fc](https://github.com/proconnect-gouv/hyyypertool/commit/9c9f8fc78ab92a2a02298230d15d037f9300f83e))
- **organizations:** add remove verified button ([8f2ed28](https://github.com/proconnect-gouv/hyyypertool/commit/8f2ed284f95da28a8e2b3a57c8e0853a1b832185))
- **organizations:** add see annuaire fiche link ([1e7b126](https://github.com/proconnect-gouv/hyyypertool/commit/1e7b126c8dde0dd1b531d2b6dc7c1173ac896a7b))
- **organizations:** add verified route ([6c7b437](https://github.com/proconnect-gouv/hyyypertool/commit/6c7b437a2ddf5fb794e7a377a77d26b427790a6e))
- **organizations:** call mark-domain-as-verified ([71d7b75](https://github.com/proconnect-gouv/hyyypertool/commit/71d7b758281e52a8e643b6ac0338d842243de0c2))
- **organizations:** share events ([736ca45](https://github.com/proconnect-gouv/hyyypertool/commit/736ca451fe46fefc319feec5cbd70c5ae4c0380f))
- **organizations:** share events using z.enum ([341f325](https://github.com/proconnect-gouv/hyyypertool/commit/341f325867c5ea0c24c3bb32f10a48e153774244))
- **organizations:** use members updated event ([a9224eb](https://github.com/proconnect-gouv/hyyypertool/commit/a9224eb465123a53177daec2450b8ad68105e2cc))
- **proxy:** ensure to proxy before the legacy guard route ([aaed65e](https://github.com/proconnect-gouv/hyyypertool/commit/aaed65ee1382a088b76241f4d1b92e0c1e6d4593))
- **proxy:** ensure to set the guard on legacy routes only ([7d0612a](https://github.com/proconnect-gouv/hyyypertool/commit/7d0612aaa12578f99f65016c557244c3339193f4))
- **sentry:** add dummy sentry endpoint test ([d4dad64](https://github.com/proconnect-gouv/hyyypertool/commit/d4dad64b027ff85c66c9e65a5da184cc830372b5))
- share the nonce ([86b9be6](https://github.com/proconnect-gouv/hyyypertool/commit/86b9be67306911e1810884470b9db61b55846de5))
- share the nonce (2) ([c9d9d39](https://github.com/proconnect-gouv/hyyypertool/commit/c9d9d39bd3280123fd21d3845ec7f79a7203fabb))
- share the nonce (3) ([cd7149b](https://github.com/proconnect-gouv/hyyypertool/commit/cd7149b82c2e2e884246dc3f896e516cedcccf60))
- share the nonce (4) ([b9a3a52](https://github.com/proconnect-gouv/hyyypertool/commit/b9a3a5208dcafc57b2fe8dedade424de285b0b60))
- **users:** link to moderations ([ab9bebf](https://github.com/proconnect-gouv/hyyypertool/commit/ab9bebf5a8a85563097d07a1018df48c38ee1951))
- **users:** remove and reset button ([5c98475](https://github.com/proconnect-gouv/hyyypertool/commit/5c984750806b738c530f7540628dd28ebf3952d0))

### Reverts

- Revert "ci(github): zdd incremental flag to release-it command" ([916449b](https://github.com/proconnect-gouv/hyyypertool/commit/916449bbcff24dd4465ca7df9b6066e003efde51))

## [2023.11.12](https://github.com/proconnect-gouv/hyyypertool/compare/2023.11.11...2023.11.12) (2024-01-11)

### Reverts

- Revert "ci(github): force no increment version every release" ([90c40ca](https://github.com/proconnect-gouv/hyyypertool/commit/90c40ca32bcb627afc2725a5883c34b88784b64f))

## [2023.11.11](https://github.com/proconnect-gouv/hyyypertool/compare/8fc248ad305391b85d7d96f25ce07d1336180481...2023.11.11) (2024-01-11)

### Bug Fixes

- broken jsx ([c575889](https://github.com/proconnect-gouv/hyyypertool/commit/c5758892c7fe7fa2e2e1253d789ecdaa03e6d807))
- display empty moderation section ([3f2192f](https://github.com/proconnect-gouv/hyyypertool/commit/3f2192f334dd4b019dba67529503b8424ba91d0d))
- **env:** no default host ([19f3b69](https://github.com/proconnect-gouv/hyyypertool/commit/19f3b69c61f17996af0eaec88ab8b96bae254be2))
- fixed auth calls ([c14dc62](https://github.com/proconnect-gouv/hyyypertool/commit/c14dc62f92b3a585b410e757442b1e595993f5b8))
- **layout:** logout ([04d68f0](https://github.com/proconnect-gouv/hyyypertool/commit/04d68f08717a24a56048e63d1f19def9c09fb559))
- **legacy:** remove duplicate info ([287a54c](https://github.com/proconnect-gouv/hyyypertool/commit/287a54c55e23cb23ead9c3fc28634839e3cf80d9))
- **proxy:** use req.url ([ff4ff11](https://github.com/proconnect-gouv/hyyypertool/commit/ff4ff1141563459b74bd29a0ee72a72185a88fff))
- **proxy:** use req.url (2) ([bf653f8](https://github.com/proconnect-gouv/hyyypertool/commit/bf653f8c652db5e395dfa3cc1a40745ed6750228))
- **proxy:** use req.url (3) ([c0ce829](https://github.com/proconnect-gouv/hyyypertool/commit/c0ce829c6ad99e02f4cc7d1407aa410f4e773173))
- **scalingo:** write the GIT_SHA ([c5260f0](https://github.com/proconnect-gouv/hyyypertool/commit/c5260f048a8a8d6be8dba2523cbea9d1892d69da))
- **users:** organizations authorized_email_domains display ([0e0a228](https://github.com/proconnect-gouv/hyyypertool/commit/0e0a228314c5c1058454f555ccebc3f0d7f0f194))

### Features

- dummy pages ([8fc248a](https://github.com/proconnect-gouv/hyyypertool/commit/8fc248ad305391b85d7d96f25ce07d1336180481))
- extra fields ([af4856c](https://github.com/proconnect-gouv/hyyypertool/commit/af4856c28630ca92d51c4530883aa6698e1f7079))
- **legacy:** add users explorer page ([ddc097c](https://github.com/proconnect-gouv/hyyypertool/commit/ddc097c2129ea20fa8b9ecceb1df340643592dd0))
- **legacy:** better decision part ([24fd645](https://github.com/proconnect-gouv/hyyypertool/commit/24fd645b18e24e049939caa08e0d9d47e257d7d8))
- **legacy:** better navigation between pages ([9c5baf0](https://github.com/proconnect-gouv/hyyypertool/commit/9c5baf0550e198094724beb95607cfbb22e9b515))
- **legacy:** bulk section page update ([6da4433](https://github.com/proconnect-gouv/hyyypertool/commit/6da4433e8f495320ec1edf379953686a086a3d0e))
- **legacy:** bulk section page update (2) ([3b0eabf](https://github.com/proconnect-gouv/hyyypertool/commit/3b0eabf8a01ef8d918cd7bd731f77ebd4f282495))
- **legacy:** bulk section page update (3) ([ecc2ec7](https://github.com/proconnect-gouv/hyyypertool/commit/ecc2ec72fcf43bcc527c649f32cf1075ec54d263))
- **legacy:** show archived moderations ([15acbe8](https://github.com/proconnect-gouv/hyyypertool/commit/15acbe8b3634a7a7900b100f6d1c4e319b5fd15a))
- make it better ([8aa35e2](https://github.com/proconnect-gouv/hyyypertool/commit/8aa35e286509679209a8c2635be6b6b53161f97f))
- **organizations:** add organizations pages ([7382340](https://github.com/proconnect-gouv/hyyypertool/commit/7382340fc0adadde16c19dc1e3228b1d1a2c5329))
- use lit as client component provider ([f67301c](https://github.com/proconnect-gouv/hyyypertool/commit/f67301cf7de664b0b7f90dc09f3c7950d62642df))
- **www:** add cache control ([3c80886](https://github.com/proconnect-gouv/hyyypertool/commit/3c80886ffea250f234ca4b360bad2f40a1cb5011))
- **www:** add localhost proxy ([5ccee4c](https://github.com/proconnect-gouv/hyyypertool/commit/5ccee4c11d2193472597c82a1dcde25d3693ad55))
- **www:** dummy flagged agentconnect login ([9a930fb](https://github.com/proconnect-gouv/hyyypertool/commit/9a930fb80403b5ecbc11dd4c6d0a8a9de906aea4))
- **www:** make agentconnect work :) ([a9c897b](https://github.com/proconnect-gouv/hyyypertool/commit/a9c897b4c2fe501e9425c083fc7f1ba9be8b080f))

### Performance Improvements

- **legacy:** delay database calls ([15ea123](https://github.com/proconnect-gouv/hyyypertool/commit/15ea123053b9b91563b80d1df87516ad5d31e549))

### Reverts

- Revert "debug(www): redirect uri" ([2c2ce3c](https://github.com/proconnect-gouv/hyyypertool/commit/2c2ce3c62dba845f976dffc62f575f5a80088e15))
- Revert "debug(scalingo): SIGSEGV (5)" ([6d18cf7](https://github.com/proconnect-gouv/hyyypertool/commit/6d18cf724dbe6bbc65b2e9be031b71aab143d398))
- Revert "debug(scalingo): test multi-buildpack" ([1451111](https://github.com/proconnect-gouv/hyyypertool/commit/14511116a505b12a4619f1e61215642ce5b778d8))
- Revert "debug(scalingo): test multi-buildpack (2)" ([17d7d0d](https://github.com/proconnect-gouv/hyyypertool/commit/17d7d0d16a25273ad8c43ae805dceced8b7050b2))

## 2023.11.11 (2024-01-11)

### Bug Fixes

- broken jsx ([c575889](https://github.com/proconnect-gouv/hyyypertool/commit/c5758892c7fe7fa2e2e1253d789ecdaa03e6d807))
- display empty moderation section ([3f2192f](https://github.com/proconnect-gouv/hyyypertool/commit/3f2192f334dd4b019dba67529503b8424ba91d0d))
- **env:** no default host ([19f3b69](https://github.com/proconnect-gouv/hyyypertool/commit/19f3b69c61f17996af0eaec88ab8b96bae254be2))
- fixed auth calls ([c14dc62](https://github.com/proconnect-gouv/hyyypertool/commit/c14dc62f92b3a585b410e757442b1e595993f5b8))
- **layout:** logout ([04d68f0](https://github.com/proconnect-gouv/hyyypertool/commit/04d68f08717a24a56048e63d1f19def9c09fb559))
- **legacy:** remove duplicate info ([287a54c](https://github.com/proconnect-gouv/hyyypertool/commit/287a54c55e23cb23ead9c3fc28634839e3cf80d9))
- **proxy:** use req.url ([ff4ff11](https://github.com/proconnect-gouv/hyyypertool/commit/ff4ff1141563459b74bd29a0ee72a72185a88fff))
- **proxy:** use req.url (2) ([bf653f8](https://github.com/proconnect-gouv/hyyypertool/commit/bf653f8c652db5e395dfa3cc1a40745ed6750228))
- **proxy:** use req.url (3) ([c0ce829](https://github.com/proconnect-gouv/hyyypertool/commit/c0ce829c6ad99e02f4cc7d1407aa410f4e773173))
- **scalingo:** write the GIT_SHA ([c5260f0](https://github.com/proconnect-gouv/hyyypertool/commit/c5260f048a8a8d6be8dba2523cbea9d1892d69da))
- **users:** organizations authorized_email_domains display ([0e0a228](https://github.com/proconnect-gouv/hyyypertool/commit/0e0a228314c5c1058454f555ccebc3f0d7f0f194))

### Features

- dummy pages ([8fc248a](https://github.com/proconnect-gouv/hyyypertool/commit/8fc248ad305391b85d7d96f25ce07d1336180481))
- extra fields ([af4856c](https://github.com/proconnect-gouv/hyyypertool/commit/af4856c28630ca92d51c4530883aa6698e1f7079))
- **legacy:** add users explorer page ([ddc097c](https://github.com/proconnect-gouv/hyyypertool/commit/ddc097c2129ea20fa8b9ecceb1df340643592dd0))
- **legacy:** better decision part ([24fd645](https://github.com/proconnect-gouv/hyyypertool/commit/24fd645b18e24e049939caa08e0d9d47e257d7d8))
- **legacy:** better navigation between pages ([9c5baf0](https://github.com/proconnect-gouv/hyyypertool/commit/9c5baf0550e198094724beb95607cfbb22e9b515))
- **legacy:** bulk section page update ([6da4433](https://github.com/proconnect-gouv/hyyypertool/commit/6da4433e8f495320ec1edf379953686a086a3d0e))
- **legacy:** bulk section page update (2) ([3b0eabf](https://github.com/proconnect-gouv/hyyypertool/commit/3b0eabf8a01ef8d918cd7bd731f77ebd4f282495))
- **legacy:** bulk section page update (3) ([ecc2ec7](https://github.com/proconnect-gouv/hyyypertool/commit/ecc2ec72fcf43bcc527c649f32cf1075ec54d263))
- **legacy:** show archived moderations ([15acbe8](https://github.com/proconnect-gouv/hyyypertool/commit/15acbe8b3634a7a7900b100f6d1c4e319b5fd15a))
- make it better ([8aa35e2](https://github.com/proconnect-gouv/hyyypertool/commit/8aa35e286509679209a8c2635be6b6b53161f97f))
- **organizations:** add organizations pages ([7382340](https://github.com/proconnect-gouv/hyyypertool/commit/7382340fc0adadde16c19dc1e3228b1d1a2c5329))
- use lit as client component provider ([f67301c](https://github.com/proconnect-gouv/hyyypertool/commit/f67301cf7de664b0b7f90dc09f3c7950d62642df))
- **www:** add cache control ([3c80886](https://github.com/proconnect-gouv/hyyypertool/commit/3c80886ffea250f234ca4b360bad2f40a1cb5011))
- **www:** add localhost proxy ([5ccee4c](https://github.com/proconnect-gouv/hyyypertool/commit/5ccee4c11d2193472597c82a1dcde25d3693ad55))
- **www:** dummy flagged agentconnect login ([9a930fb](https://github.com/proconnect-gouv/hyyypertool/commit/9a930fb80403b5ecbc11dd4c6d0a8a9de906aea4))
- **www:** make agentconnect work :) ([a9c897b](https://github.com/proconnect-gouv/hyyypertool/commit/a9c897b4c2fe501e9425c083fc7f1ba9be8b080f))

### Performance Improvements

- **legacy:** delay database calls ([15ea123](https://github.com/proconnect-gouv/hyyypertool/commit/15ea123053b9b91563b80d1df87516ad5d31e549))

### Reverts

- Revert "debug(www): redirect uri" ([2c2ce3c](https://github.com/proconnect-gouv/hyyypertool/commit/2c2ce3c62dba845f976dffc62f575f5a80088e15))
- Revert "debug(scalingo): SIGSEGV (5)" ([6d18cf7](https://github.com/proconnect-gouv/hyyypertool/commit/6d18cf724dbe6bbc65b2e9be031b71aab143d398))
- Revert "debug(scalingo): test multi-buildpack" ([1451111](https://github.com/proconnect-gouv/hyyypertool/commit/14511116a505b12a4619f1e61215642ce5b778d8))
- Revert "debug(scalingo): test multi-buildpack (2)" ([17d7d0d](https://github.com/proconnect-gouv/hyyypertool/commit/17d7d0d16a25273ad8c43ae805dceced8b7050b2))
