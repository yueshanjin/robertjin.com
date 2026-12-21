# Credits

The 747-8 Intercontinental web model derives from Robert Jin’s Blender v003 aircraft. The photographs are Robert Jin’s work.

## Folio 2025

Copyright (c) 2025 Bruno Simon. [Folio 2025](https://github.com/brunosimon/folio-2025/tree/70764a94756cc4de564e493c8ba46c4b5fe03ed1), [MIT license](./folio/license.md).

- Oak, birch and cherry tree models, foliage SDF, fences, benches and lanterns include the upstream meshes and embedded palette. Some meshes were decompressed for browser delivery.
- LineGeometry and WindLineGeometry use the WebGL build of Three.js. The port adjusts curve amplitude and the last tangent.
- The car is Folio's vehicle model (vehicle/default.glb, unchanged). Its physics copies Folio's PhysicsVehicle tuning: chassis mass and centre of mass, suspension, friction, engine, brakes and steering. The camera follows Folio's View in a three-quarter angle.
- The landscape, lighting and lens effects adapt World/Trees, World/Foliage, World/Grass, World/WindLines, Cycles/DayCycles, Rendering and Passes/cheapDOF to the flight scene.

## Libraries and fonts

- [Three.js](https://github.com/mrdoob/three.js) 0.187.0, [MIT license](./three-license.txt).
- [Rapier](https://rapier.rs) (@dimforge/rapier3d-compat 0.21.0) for car physics, [Apache License 2.0](./rapier-license.txt).
- Amatic SC (Vernon Adams, Ben Nathan) and Nunito (Vernon Adams, Jacques Le Bailly) Latin subsets via Fontsource, the same pairing Bruno Simon's Folio uses. Both are under the SIL Open Font License 1.1: see the [Amatic SC license](./fonts/amaticsc-OFL.txt) and the [Nunito license](./fonts/nunito-OFL.txt).

## Spa-Francorchamps

The circuit centreline is adapted from Tomislav Bacinger’s [F1 circuits dataset](https://github.com/bacinger/f1-circuits) under the [MIT licence](/spa-license.txt). The approximate elevation profile uses the [2024 circuit plan](https://porsche-carrera-cup-france.fr/wp-content/uploads/2024/05/PCCF24_Plan_Spa-Francorchamps.pdf). The surrounding island is fictional.

## Downloadable vehicle editions

The edited GLB models and vehicle thumbnails below retain their original [CC BY 4.0 licence](https://creativecommons.org/licenses/by/4.0/). Edits include fitting the models to the simulator, regrouping moving parts, and simplifying geometry for the browser.

- Air China · based on [Boeing 747-8i](https://sketchfab.com/3d-models/boeing-747-8i-cd1977bedc32412fa1ce2cda23520b84) by [AF267](https://sketchfab.com/jsong.js.us).
- Cathay Pacific · based on [Cathay Pacific Airbus A350-1041](https://sketchfab.com/3d-models/cathay-pacific-airbus-a350-1041-09293a29a52846b9ae07048d6e588480) by [car66254](https://sketchfab.com/car66254).
- Airbus demonstrator · based on [A350 V3](https://sketchfab.com/3d-models/a350-v3-674d4d95a43e40ac809a36724d3ba308) by [Newbie99999993](https://sketchfab.com/Newbie99999993).
- Maybach · based on [Mercedes-Benz W222 S650 Maybach](https://sketchfab.com/3d-models/mercedes-benz-w222-s650-maybach-826120c1976947b6ad308dafb92ef41d) by [DR1KING100K](https://sketchfab.com/DR1KING100K). This edition uses the original FBX mesh and UVs, with materials retuned for the browser.

The site uses the following two editions with additional authorization. The adapted assets remain under the source models’ [CC BY-NC-SA 4.0 licence](https://creativecommons.org/licenses/by-nc-sa/4.0/).

- Boeing Sunrise · based on [Boeing 747-8i](https://sketchfab.com/3d-models/boeing-747-8i-61b531546bb242f690f87028e333aa5c) by [OUTPISTON](https://sketchfab.com/outpiston).
- White livery · based on [Airbus A350-1000](https://sketchfab.com/3d-models/airbus-a350-1000-97577f60b81140e995d27dbb0ca36181) by [OUTPISTON](https://sketchfab.com/outpiston).

## Additional vehicles

Scale, articulation, geometry optimization and thumbnails were adapted for the simulator. “Additional permission” identifies source works used with the site owner’s confirmed permission.

- Vc25 · [Air Force One - Boeing 747 VC-25A/B](https://sketchfab.com/3d-models/air-force-one-boeing-747-vc-25ab-327154ad78154f8f9c0ec7169fd4820c) by [bohmerang](https://sketchfab.com/bohmerang) · [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/) · Additional permission.
- Airbus Bwb · [Airbus Blended Wing Body](https://sketchfab.com/3d-models/airbus-blended-wing-body-e576c9b9c7154e698605f761c7753267) by [Raakesh.Madan](https://sketchfab.com/Raakesh.Madan) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Sa 787 · [Boeing 787-9 Singapore Airlines](https://sketchfab.com/3d-models/boeing-787-9-singapore-airlines-d383b7e3b858407e8cff7365820cc4dd) by [mudkipz321](https://sketchfab.com/mudkipz321) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Qantas 787 · [Boeing 787-9 Qantas Centenary](https://sketchfab.com/3d-models/boeing-787-9-qantas-centenary-4b061566dc5a4495bff5e8c7e911ec4e) by [mudkipz321](https://sketchfab.com/mudkipz321) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- White 787 · [Boeing 787-9](https://sketchfab.com/3d-models/boeing-787-9-95967154ac554bd88b5620613a7c85b3) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/) · Additional permission.
- B777 300 · [Boeing 777-300ER Model](https://sketchfab.com/3d-models/boeing-777-300er-model-322e7961d2024bba834887878d2d49a2) by [hakai315](https://sketchfab.com/hakai315) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Ba Concorde · [Concorde_-_ British_ Arways_-](https://sketchfab.com/3d-models/concorde----british--arways-9be01d58f2064d74ab160d910acd0bf1) by [CloudHub](https://sketchfab.com/cloudhub) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Vtol · [vtol helicopter](https://sketchfab.com/3d-models/vtol-helicopter-557fe80d94cb4a45b19d13070662ac48) by [VertaScan](https://sketchfab.com/VertaScan) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Escursion · [Escursion- Air Support Platform](https://sketchfab.com/3d-models/escursion-air-support-platform-7ca3a89a08fb40739197780dc5b14fd7) by [VertaScan](https://sketchfab.com/VertaScan) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Mc20 · [2020 Maserati MC20](https://sketchfab.com/3d-models/2020-maserati-mc20-7d8f1c2a3b3b4809bdd85f2eb8b23ff5) by [supercarmodels](https://sketchfab.com/supercarmodels) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Mc20 Club · [Maserati MC20](https://sketchfab.com/3d-models/maserati-mc20-013ce35092394d328dc2099fe2841ac0) by [Car2022](https://sketchfab.com/Car2022) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Revuelto Factory · [2024 Lamborghini Revuelto](https://sketchfab.com/3d-models/2024-lamborghini-revuelto-6b1217debc3449eabd993c5af8b4a7e5) by [HYPR:IMPS 3D](https://sketchfab.com/HYPRIMPS3D) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Revuelto Duke · [2024 Lamborghini Revuelto Duke Dynamics Bodykit](https://sketchfab.com/3d-models/2024-lamborghini-revuelto-duke-dynamics-bodykit-ab2c18de082e414394597a8fb9314012) by [HYPR:IMPS 3D](https://sketchfab.com/HYPRIMPS3D) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Revuelto Studio · [Lamborghini Revuelto](https://sketchfab.com/3d-models/lamborghini-revuelto-099b60042519463ead19ce054d479724) by [Anatolian Studios](https://sketchfab.com/AnatolianStudios) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Revuelto Outlaw · [Lamborghini Revuelto](https://sketchfab.com/3d-models/lamborghini-revuelto-4258ff5b559c45f2a470344f0e04c8cd) by [Outlaw Games™](https://sketchfab.com/Outlaw_Games) · [CC-BY-NC-4.0](http://creativecommons.org/licenses/by-nc/4.0/) · Additional permission.
- Mazda Vision · [Mazda LM Vision | www.vecarz.com](https://sketchfab.com/3d-models/mazda-lm-vision-wwwvecarzcom-f5af3811d7e64eb0b897ec6d4dad984f) by [vecarz](https://sketchfab.com/heynic) · [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/) · Additional permission.
- Rb19 Oracle · [Oracle Red Bull F1 Car RB19 2023](https://sketchfab.com/3d-models/oracle-red-bull-f1-car-rb19-2023-e4afe46f3aab4b23a418da06fc163821) by [Redgrund](https://sketchfab.com/redgrund) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Rb19 Vecarz · [Redbull RB19 Oracle | www.vecarz.com](https://sketchfab.com/3d-models/redbull-rb19-oracle-wwwvecarzcom-9789fd7386ee4924bf8e7ed54577f8cf) by [vecarz](https://sketchfab.com/heynic) · [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/) · Additional permission.

Both imported Maybach editions share the original FBX exterior and interior geometry and the supplied DDS textures. The 2020 S 650 edition adds its own 3D grille, bonnet ornament and three-band headlamps based on the [2020 Mercedes-Maybach brochure](https://www.mbusa.com/content/dam/mb-nafta/us/brochures/pdf/MY20_S-Class_Maybach_WebPDF_011320_Optimized.pdf#page=4).

The Airbus BWB edition uses the blue, white and green ZEROe concept scheme and animates the eight fans from the source geometry.

The Maybach mesh uses [Draco](https://github.com/google/draco), [Apache 2.0 license](./fleet/draco/LICENSE.txt).
