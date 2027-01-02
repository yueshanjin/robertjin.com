# Credits

The 747-8 Intercontinental web model derives from Robert Jin’s Blender v003 aircraft. The photographs are Robert Jin’s work.

## Folio 2025

Copyright (c) 2025 Bruno Simon. [Folio 2025](https://github.com/brunosimon/folio-2025/tree/70764a94756cc4de564e493c8ba46c4b5fe03ed1), [MIT license](./folio/license.md).

- Oak, birch and cherry tree models, foliage SDF, fences, benches and lanterns include the upstream meshes and embedded palette. Some meshes were decompressed for browser delivery.
- LineGeometry and WindLineGeometry use the WebGL build of Three.js. The port adjusts curve amplitude and the last tangent.
- The car is Folio's vehicle model (vehicle/default.glb, unchanged). Its physics copies Folio's PhysicsVehicle tuning: chassis mass and centre of mass, suspension, friction, engine, brakes and steering. The camera follows Folio's View in a three-quarter angle.
- The landscape, lighting and lens effects adapt World/Trees, World/Foliage, World/Grass, World/WindLines, Cycles/DayCycles, Rendering and Passes/cheapDOF to the flight scene.

## Libraries and fonts

- [PeerJS](https://peerjs.com/) for multiplayer signaling and WebRTC connections, [licenses](./peerjs-license.txt).

- [Three.js](https://github.com/mrdoob/three.js) 0.187.0, [MIT license](./three-license.txt).
- [Rapier](https://rapier.rs) (@dimforge/rapier3d-compat 0.21.0) for car physics, [Apache License 2.0](./rapier-license.txt).
- Amatic SC (Vernon Adams, Ben Nathan) and Nunito (Vernon Adams, Jacques Le Bailly) Latin subsets via Fontsource, the same pairing Bruno Simon's Folio uses. Both are under the SIL Open Font License 1.1: see the [Amatic SC license](./fonts/amaticsc-OFL.txt) and the [Nunito license](./fonts/nunito-OFL.txt).

## Spa-Francorchamps

The circuit centreline is adapted from Tomislav Bacinger’s [F1 circuits dataset](https://github.com/bacinger/f1-circuits) under the [MIT licence](/spa-license.txt). The approximate elevation profile uses the [2024 circuit plan](https://porsche-carrera-cup-france.fr/wp-content/uploads/2024/05/PCCF24_Plan_Spa-Francorchamps.pdf). The surrounding island is fictional.

The sky and surface maps use [CC0 assets from Poly Haven](https://polyhaven.com/license). [Kloppenheim 03](https://polyhaven.com/a/kloppenheim_03) by Greg Zaal supplies the skyline and reflections. Pavement and gravel use [Clean Asphalt](https://polyhaven.com/a/clean_asphalt) by Dimitrios Savva and [Floor Pebbles 01](https://polyhaven.com/a/floor_pebbles_01) by Rob Tuytel. The verges use [Grass Ground](https://polyhaven.com/a/grass_ground) by Charlotte Baglioni and [Forest Ground 01](https://polyhaven.com/a/forrest_ground_01) by Rob Tuytel. Cuttings use [Rock Face 03](https://polyhaven.com/a/rock_face_03) by Dario Barresi and Rico Cilliers.

The tree atlas was generated for this project. The pit buildings, grandstands, crowd and night lighting are artistic interpretations.

## Downloadable vehicle editions

The edited GLB models and vehicle thumbnails below retain their original [CC BY 4.0 licence](https://creativecommons.org/licenses/by/4.0/). Edits include fitting the models to the simulator, regrouping moving parts, and simplifying geometry for the browser.

- Air China · based on [Boeing 747-8i](https://sketchfab.com/3d-models/boeing-747-8i-cd1977bedc32412fa1ce2cda23520b84) by [AF267](https://sketchfab.com/jsong.js.us).
- Cathay Pacific · based on [Cathay Pacific Airbus A350-1041](https://sketchfab.com/3d-models/cathay-pacific-airbus-a350-1041-09293a29a52846b9ae07048d6e588480) by [car66254](https://sketchfab.com/car66254).
- Airbus demonstrator · based on [A350 V3](https://sketchfab.com/3d-models/a350-v3-674d4d95a43e40ac809a36724d3ba308) by [Newbie99999993](https://sketchfab.com/Newbie99999993).
- Maybach · based on [Mercedes-Benz W222 S650 Maybach](https://sketchfab.com/3d-models/mercedes-benz-w222-s650-maybach-826120c1976947b6ad308dafb92ef41d) by [DR1KING100K](https://sketchfab.com/DR1KING100K). This edition uses the original FBX mesh and UVs, with materials retuned for the browser.

The following two adapted assets remain under the source models’ [CC BY-NC-SA 4.0 licence](https://creativecommons.org/licenses/by-nc-sa/4.0/).

- Boeing Sunrise · based on [Boeing 747-8i](https://sketchfab.com/3d-models/boeing-747-8i-61b531546bb242f690f87028e333aa5c) by [OUTPISTON](https://sketchfab.com/outpiston).
- White livery · based on [Airbus A350-1000](https://sketchfab.com/3d-models/airbus-a350-1000-97577f60b81140e995d27dbb0ca36181) by [OUTPISTON](https://sketchfab.com/outpiston).

## Additional vehicles

Scale, articulation, geometry optimization and thumbnails were adapted for the simulator. Adapted assets and previews retain the licences listed below.

- Vc25 · [Air Force One - Boeing 747 VC-25A/B](https://sketchfab.com/3d-models/air-force-one-boeing-747-vc-25ab-327154ad78154f8f9c0ec7169fd4820c) by [bohmerang](https://sketchfab.com/bohmerang) · [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- Airbus Bwb · [Airbus Blended Wing Body](https://sketchfab.com/3d-models/airbus-blended-wing-body-e576c9b9c7154e698605f761c7753267) by [Raakesh.Madan](https://sketchfab.com/Raakesh.Madan) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Sa 787 · [Boeing 787-9 Singapore Airlines](https://sketchfab.com/3d-models/boeing-787-9-singapore-airlines-d383b7e3b858407e8cff7365820cc4dd) by [mudkipz321](https://sketchfab.com/mudkipz321) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Qantas 787 · [Boeing 787-9 Qantas Centenary](https://sketchfab.com/3d-models/boeing-787-9-qantas-centenary-4b061566dc5a4495bff5e8c7e911ec4e) by [mudkipz321](https://sketchfab.com/mudkipz321) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- White 787 · [Boeing 787-9](https://sketchfab.com/3d-models/boeing-787-9-95967154ac554bd88b5620613a7c85b3) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- B777 300 · [Boeing 777-300ER Model](https://sketchfab.com/3d-models/boeing-777-300er-model-322e7961d2024bba834887878d2d49a2) by [hakai315](https://sketchfab.com/hakai315) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Ba Concorde · [Concorde_-_ British_ Arways_-](https://sketchfab.com/3d-models/concorde----british--arways-9be01d58f2064d74ab160d910acd0bf1) by [CloudHub](https://sketchfab.com/cloudhub) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Vtol · [vtol helicopter](https://sketchfab.com/3d-models/vtol-helicopter-557fe80d94cb4a45b19d13070662ac48) by [VertaScan](https://sketchfab.com/VertaScan) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Escursion · [Escursion- Air Support Platform](https://sketchfab.com/3d-models/escursion-air-support-platform-7ca3a89a08fb40739197780dc5b14fd7) by [VertaScan](https://sketchfab.com/VertaScan) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Mc20 · [2020 Maserati MC20](https://sketchfab.com/3d-models/2020-maserati-mc20-7d8f1c2a3b3b4809bdd85f2eb8b23ff5) by [supercarmodels](https://sketchfab.com/supercarmodels) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Mc20 Club · [Maserati MC20](https://sketchfab.com/3d-models/maserati-mc20-013ce35092394d328dc2099fe2841ac0) by [Car2022](https://sketchfab.com/Car2022) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Revuelto Factory · [2024 Lamborghini Revuelto](https://sketchfab.com/3d-models/2024-lamborghini-revuelto-6b1217debc3449eabd993c5af8b4a7e5) by [HYPR:IMPS 3D](https://sketchfab.com/HYPRIMPS3D) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Revuelto Duke · [2024 Lamborghini Revuelto Duke Dynamics Bodykit](https://sketchfab.com/3d-models/2024-lamborghini-revuelto-duke-dynamics-bodykit-ab2c18de082e414394597a8fb9314012) by [HYPR:IMPS 3D](https://sketchfab.com/HYPRIMPS3D) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Revuelto Studio · [Lamborghini Revuelto](https://sketchfab.com/3d-models/lamborghini-revuelto-099b60042519463ead19ce054d479724) by [Anatolian Studios](https://sketchfab.com/AnatolianStudios) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Revuelto Outlaw · [Lamborghini Revuelto](https://sketchfab.com/3d-models/lamborghini-revuelto-4258ff5b559c45f2a470344f0e04c8cd) by [Outlaw Games™](https://sketchfab.com/Outlaw_Games) · [CC-BY-NC-4.0](http://creativecommons.org/licenses/by-nc/4.0/).
- Mazda Vision · [Mazda LM Vision | www.vecarz.com](https://sketchfab.com/3d-models/mazda-lm-vision-wwwvecarzcom-f5af3811d7e64eb0b897ec6d4dad984f) by [vecarz](https://sketchfab.com/heynic) · [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- Rb19 Oracle · [Oracle Red Bull F1 Car RB19 2023](https://sketchfab.com/3d-models/oracle-red-bull-f1-car-rb19-2023-e4afe46f3aab4b23a418da06fc163821) by [Redgrund](https://sketchfab.com/redgrund) · [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Rb19 Vecarz · [Redbull RB19 Oracle | www.vecarz.com](https://sketchfab.com/3d-models/redbull-rb19-oracle-wwwvecarzcom-9789fd7386ee4924bf8e7ed54577f8cf) by [vecarz](https://sketchfab.com/heynic) · [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).

Both S 650 editions use the original FBX body, visible interior and supplied DDS textures for the exterior view. The 2020 S 650 edition adds its own 3D grille, bonnet ornament and three-band headlamps based on the [2020 Mercedes-Maybach brochure](https://www.mbusa.com/content/dam/mb-nafta/us/brochures/pdf/MY20_S-Class_Maybach_WebPDF_011320_Optimized.pdf#page=4).

The Airbus BWB edition uses the blue, white and green ZEROe concept scheme and animates the eight fans from the source geometry.

The Maybach mesh uses [Draco](https://github.com/google/draco), [Apache 2.0 license](./fleet/draco/LICENSE.txt).

## Second vehicle collection

The following noncommercial adaptations and their previews retain the licences shown below. Changes include mesh cleanup and compression, texture and paint adjustments, lights, moving wheels, rotors, flaps and landing gear.

### Aircraft and hover carrier

- [Airbus A380 - 841 Lufthansa 100th Year](https://sketchfab.com/models/0de836a0d2b04fdf92f0d56c7886c82b) by [Nobilis 2](https://sketchfab.com/nobilishornet2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Airbus A380-841 Lufthansa](https://sketchfab.com/3d-models/airbus-a380-841-lufthansa-edbffac71f88480c82f5690b777e7416) by [Nobilis 2](https://sketchfab.com/nobilishornet2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Airbus-A380](https://sketchfab.com/3d-models/airbus-a380-49687e726121405d96c7d5be03b5673a) by [davidmarton1987](https://sketchfab.com/davidmarton1987) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Boeing 747 830İ Lufthansa](https://sketchfab.com/3d-models/boeing-747-830i-lufthansa-934101c4f36b4ecab6242a13507954a8) by [Nobilis 2](https://sketchfab.com/nobilishornet2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Boeing 747-830İ Lufthansa 100th Year](https://sketchfab.com/models/df2aa3fd3af94f55af798816c3a0f0ae) by [Nobilis 2](https://sketchfab.com/nobilishornet2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Lockheed Martin SR72 Darkstar · TopGun: Maverick](https://sketchfab.com/3d-models/lockheed-martin-sr72-darkstar-topgun-maverick-3578c297f98e403aa4c079e0c884953b) by [Cem Gürbüz](https://sketchfab.com/cemgurbuz) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Lufthansa Airbus A340-600](https://sketchfab.com/models/499ae6227c734f59a54c101a537ca6c7) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [The X Bow Hover Craft Carrier](https://sketchfab.com/3d-models/the-x-bow-hover-craft-carrier-1946896a3022464f971d774c0454d4ca) by [VertaScan](https://sketchfab.com/VertaScan) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [airbus a340](https://sketchfab.com/3d-models/airbus-a340-fc8be80c20224f799429a2dd49847e14) by [zairiqzairiq](https://sketchfab.com/zairiqzairiq) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [airbus a340-200 klm](https://sketchfab.com/3d-models/airbus-a340-200-klm-1f6aa1430f2a4358866a780d1672c346) by [zairiqzairiq](https://sketchfab.com/zairiqzairiq) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

### Road and racing cars

- [2016 Bugatti Chiron](https://sketchfab.com/3d-models/2016-bugatti-chiron-065129f73f2849029909d8beeea760ff) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2017 Bugatti Chiron](https://sketchfab.com/models/fcb1596fcbd844369d4571c7c6377460) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2018 mercedes-benz s63 amg coupe](https://sketchfab.com/3d-models/2018-mercedes-benz-s63-amg-coupe-b6305dd644f6464ea51232b45329d7d9) by [007](https://sketchfab.com/tangwang920) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- `maybach-2020` and `maybach-studio` driver view · Steering wheel, paddles, mirrors and dashboard adapted from 007’s S 63 AMG Coupé above, with new S 650 finishes and working dual displays. This adaptation retains CC BY 4.0.
- [2020 Mercedes-Benz AMG GT3](https://sketchfab.com/3d-models/2020-mercedes-benz-amg-gt3-758daf8084624e8faefa509e845607bd) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2021 Bugatti Chiron Pur Sport](https://sketchfab.com/3d-models/2021-bugatti-chiron-pur-sport-f791c209b88249e9856a552672b64fea) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2021 Bugatti Chiron Pur Sport Grand Prix Edition](https://sketchfab.com/3d-models/2021-bugatti-chiron-pur-sport-grand-prix-edition-e84e004668784b86b826baead4f50d97) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2021 Cadillac escalade premium luxury](https://sketchfab.com/models/3a63c01d768840aaacbd22cfc5885583) by [Es-star kings](https://sketchfab.com/KINGSLEY_king) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [2021 Mercedes-Benz AMG GT Black Series](https://sketchfab.com/3d-models/2021-mercedes-benz-amg-gt-black-series-df992f65277e4865a2531408a6f7c096) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2021 Mercedes-Benz S-Class Maybach](https://sketchfab.com/3d-models/2021-mercedes-benz-s-class-maybach-53c739ff5512413e8d6c373c65b95047) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
- [2021 cadillac escalade premium](https://sketchfab.com/3d-models/2021-cadillac-escalade-premium-68aeb9f47afd44158e9cdddc38cc1ca2) by [007](https://sketchfab.com/tangwang920) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [2022 Bugatti Chiron Profilee](https://sketchfab.com/3d-models/2022-bugatti-chiron-profilee-b28d46d8d28649729b81472969e35397) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2022 Bugatti Chiron Super Sport](https://sketchfab.com/3d-models/2022-bugatti-chiron-super-sport-6a7520f6853f433eb200ed10fef96f94) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2023 Bugatti Chiron Profilee](https://sketchfab.com/3d-models/2023-bugatti-chiron-profilee-6da5092ee455446cb050e4c6b4a3ac05) by [DisneyCars](https://sketchfab.com/supercarmodels) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [2026 Audi R26](https://sketchfab.com/3d-models/2026-audi-r26-32bf228264b047669b100b0f1b8769ac) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [2026 Mercedes W17](https://sketchfab.com/3d-models/2026-mercedes-w17-b806f1e70aa343219e7158169549b97b) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [2026 Redbull RB22](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Bugatti Chiron 3D Model](https://sketchfab.com/3d-models/bugatti-chiron-3d-model-7e22b98c801f4acb8bead55ecaeb0f71) by [TechFusion](https://sketchfab.com/ha1525207) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Bugatti Chiron Mansory](https://sketchfab.com/models/1bad4302097e41dc9b9e04794dd20108) by [VTX](https://sketchfab.com/VTX_car) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [Cadillac Escalade 2021](https://sketchfab.com/3d-models/cadillac-escalade-2021-22e8707798f54d00904805482f771a65) by [Nieve5677](https://sketchfab.com/niev) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Free Lamborghini Revuelto](https://sketchfab.com/3d-models/free-lamborghini-revuelto-cf52245eb68f48daa909c7ad2a8deaa3) by [ALIEEEN](https://sketchfab.com/ALIEEEN) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Lamborghini Countach LPI 800-4](https://sketchfab.com/models/73af43bab25c41d88b80b88ee651b7c8) by [VTX](https://sketchfab.com/VTX_car) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [Lamborghini Countach LPI 800-4](https://sketchfab.com/models/c2e38c488f02448e91bdf2c507ecf78a) by [VTX](https://sketchfab.com/VTX_car) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [Lamborghini Fenomeno 2026](https://sketchfab.com/models/e0cba33b773c4ce58fce3ae67421e62d) by [VTX](https://sketchfab.com/VTX_car) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2024 Lamborghini Revuelto](https://sketchfab.com/3d-models/2024-lamborghini-revuelto-9128ccf717f641b9bcdaa5f06a613f01) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Mercedes-Benz AMG ONE](https://sketchfab.com/3d-models/mercedes-benz-amg-one-026d65d979174b4d8c71cad156282cf5) by [DRIVER-FIRE](https://sketchfab.com/DRIVER-FIRE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Mercedes-Benz S-Class Maybach](https://sketchfab.com/models/9c8dd357d9c149bcbe799c0f3b9b3a10) by [Belmihoub](https://sketchfab.com/belmihoubm1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Mercedes-Benz s63 Coupe Brabus 800](https://sketchfab.com/3d-models/mercedes-benz-s63-coupe-brabus-800-1b79ffa597de49d188537b3f40aa8b50) by [Black Snow](https://sketchfab.com/BlackSnow02) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Mersedes- Benz Maybach GLS 600](https://sketchfab.com/3d-models/mersedes-benz-maybach-gls-600-34c4687ba8204efaa7551afea9f5689f) by [Black Snow](https://sketchfab.com/BlackSnow02) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Mersedes  Benz  Maybach  Gl S 600](https://sketchfab.com/3d-models/mersedes--benz--maybach--gl-s-600-eef6f8804ca04ca4bca0385abf2d056f) by [rexrain studio](https://sketchfab.com/akamujoshua) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Range Rover (L405)](https://sketchfab.com/3d-models/range-rover-l405-69710b943776432b9f7b9f75842c15ff) by [SLB](https://sketchfab.com/SLBofficial) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Third vehicle collection

These noncommercial adaptations and preview images retain the individual licences below. Changes include scale, mesh and texture compression, wheel separation, steering and lighting.

- [( FREE ) Lamborghini Terzo Millennio](https://sketchfab.com/3d-models/free-lamborghini-terzo-millennio-7ad3dffa9d344c3c978eafcc220cb709) by [SDC PERFORMANCE™️](https://sketchfab.com/3Duae) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
- [2019 McLaren Senna](https://sketchfab.com/3d-models/2019-mclaren-senna-6924eb7b4dde44b19d87c8c31edc74b4) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [2020 Mercedes-Benz G-Class AMG G 63](https://sketchfab.com/3d-models/2020-mercedes-benz-g-class-amg-g-63-64db1862be754722bbf4f23695bf06a5) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2020 Mercedes-Benz G-Class AMG G63](https://sketchfab.com/3d-models/2020-mercedes-benz-g-class-amg-g63-52296f1a65d54a85a2ed7cb67604e554) by [Outlaw Games™](https://sketchfab.com/Outlaw_Games) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
- [2022 Rolls-Royce Phantom Extended Series II](https://sketchfab.com/3d-models/2022-rolls-royce-phantom-extended-series-ii-1923bdcbc32f442e97dd49201aa2c928) by [ig.ghazigfx](https://sketchfab.com/ig.ghazigfx) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [2025 McLaren W1](https://sketchfab.com/3d-models/2025-mclaren-w1-519ee6f9089b4d548cd4384ef159f62e) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2025 Mercedes-Benz G-Class AMG G 63](https://sketchfab.com/3d-models/2025-mercedes-benz-g-class-amg-g-63-f583b5bfc17346c08573dc4f1edebefe) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [Aquaris](https://sketchfab.com/3d-models/aquaris-536c520fbba247029cce4e1ee26891b6) by [Arty Locksmith](https://sketchfab.com/artylocksmith) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [FREE - McLaren P1 MSO](https://sketchfab.com/3d-models/free-mclaren-p1-mso-c7687064e08c4be9a0af88e98bcf0a8e) by [bohmerang](https://sketchfab.com/bohmerang) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [Mclaren P1 | www.vecarz.com](https://sketchfab.com/3d-models/mclaren-p1-wwwvecarzcom-adae2edc721e4ce7b31c1d06a581e30a) by [vecarz](https://sketchfab.com/heynic) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Mclaren-765lt  ( With Windows ) V2](https://sketchfab.com/3d-models/mclaren-765lt-with-windows-v2-cc1876d0179b42aeb31e004c01a857da) by [Sloftm_Carz](https://sketchfab.com/SLBofficial) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Rolls Royce Cullinan](https://sketchfab.com/3d-models/rolls-royce-cullinan-61f16a1d5be2403abcdd8fa552f730f7) by [NewViStudios](https://sketchfab.com/newvistudios) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Rolls Royce Cullinan](https://sketchfab.com/3d-models/rolls-royce-cullinan-3dd0e7e7a65b4b2b8830eea5a7949cbd) by [Nieve5677](https://sketchfab.com/niev) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Rolls-Royce Ghost](https://sketchfab.com/3d-models/rolls-royce-ghost-4a590f4afa094fa8b407a14db77a63a8) by [Black Snow](https://sketchfab.com/BlackSnow02) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Gallery render only · [Rolls Royce BoatTail](https://sketchfab.com/3d-models/rolls-royce-boattail-a43a8ba1f0bc404494468abea2523823) by [MojoLeeDa](https://sketchfab.com/moco80) · [Sketchfab Standard](https://sketchfab.com/licenses).

## Harbour

- [Yacht](https://sketchfab.com/3d-models/yacht-5d8bd8b42bbc4cb1ad42d5ae68a63794) by [Gman The Cruise Dude](https://sketchfab.com/gmanisdabossatbeastmode), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Reoriented, rescaled, compressed and adjusted hull and glass materials.
- [Celebrity Cruise](https://sketchfab.com/3d-models/celebrity-cruise-0a14e351a87c476b89b25cc343f924df) by [Gman The Cruise Dude](https://sketchfab.com/gmanisdabossatbeastmode), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Removed an off-ship reference figure, reoriented and compressed the mesh, adjusted surface materials and waterline.

## Flight deck and radio

- V1 from the supplied *Airbus V1 Callout* by FoxtrotYT. Radio heights from *Freakishly High Quality Boeing GPWS Callouts* by EASsirenVids 01.
- English and Mandarin radio dialogue and the “Retard” cue were synthesized with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) using sherpa-onnx. The simulated airport and its procedures are for play only.

## Terminal and vehicle previews

- [low poly airport](https://sketchfab.com/3d-models/low-poly-airport-c90d33875c824a1884a1dc936db405a3) by [pilotcandle5470](https://sketchfab.com/runzew68), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The passenger hall was extracted, scaled, reoriented and given new glazing. New jet bridges follow the stand positions.
- The vehicle previews are renders of the models credited above. The Lufthansa A340 is fitted as a -300. The Airbus and fictional KLM versions are fitted as -600s.
- Bugatti, Lamborghini, Mercedes-Benz, McLaren and Rolls-Royce emblems from [Car Logos Dataset](https://github.com/filippofilip95/car-logos-dataset), sourced from Carlogos.org, cropped for the directory. The [Mercedes-AMG logo](https://www.mercedes-amg.com/amg-logo.svg) uses a dark fill for the light background. The Overture uses the [Boom mark](https://boomsupersonic.com/assets/svg/logo.svg) adapted to the fin. Trademarks belong to their respective owners.

## Additional vehicles from collection three

Vehicle conversions include scale, materials, compression, wheel or aircraft controls and lights. Adaptations retain the respective source licenses. SC20 and Disney Wish are supplied as the original GLB files, with placement and controls handled at runtime.

- [2011 Bugatti Veyron 16.4 Super Sport](https://sketchfab.com/3d-models/2011-bugatti-veyron-164-super-sport-a05711401f484a749674c1314bf7ef20) by OUTPISTON (https://sketchfab.com/outpiston), [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2011 Lamborghini Aventador LB★WORKS Limited](https://sketchfab.com/3d-models/2011-lamborghini-aventador-lbworks-limited-94a4c0fcd6e2456dbe6d4f10b872b828) by Ddiaz Design (https://sketchfab.com/ddiaz-design), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- 2011 Lamborghini Aventador LP700-4 — supplied model, no embedded author or license credit.
- [2012 Bugatti Veyron Super Sport - Patrol](https://sketchfab.com/3d-models/2012-bugatti-veyron-super-sport-patrol-6b43ac3a3aac432da07c8667cdb64cb6) by Ddiaz Design (https://sketchfab.com/ddiaz-design), [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2019 Bugatti Divo](https://sketchfab.com/3d-models/2019-bugatti-divo-7849e9f9cf2347c28fb5e41b1629991c) by Ddiaz Design (https://sketchfab.com/ddiaz-design), [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2019 Bugatti Divo 110 Ans](https://sketchfab.com/3d-models/2019-bugatti-divo-110-ans-ece4243c5b4249169988a95a5e744a16) by Ddiaz Design (https://sketchfab.com/ddiaz-design), [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2019 Bugatti La Voiture Noire](https://sketchfab.com/3d-models/2019-bugatti-la-voiture-noire-5a4f0bad5ecb4fccafa2ea36f9bfaeea) by Ddiaz Design (https://sketchfab.com/ddiaz-design), [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2019 Lamborghini Aventador SVJ 63](https://sketchfab.com/3d-models/2019-lamborghini-aventador-svj-63-b020b83d9b7848949557a4036819ff1b) by 007 (https://sketchfab.com/tangwang920), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- 2020 Bugatti Centodieci — supplied model, no embedded author or license credit.
- 2020 Bugatti La Voiture Noire — supplied model, no embedded author or license credit.
- [2020 Lamborghini Sian](https://sketchfab.com/3d-models/2020-lamborghini-sian-df1917d8890d454d9cb72347729efd2d) by Tiaan.Pretorius (https://sketchfab.com/Tiaan.Pretorius), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [2020 Lamborghini Siàn FKP 37](https://sketchfab.com/3d-models/2020-lamborghini-sian-fkp-37-89edbaddc2fe49cd95a189ddb71f1826) by DisneyCars (https://sketchfab.com/supercarmodels), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [2020 Lamborghini Síán FKP 37 Ad Personam](https://sketchfab.com/3d-models/2020-lamborghini-sian-fkp-37-ad-personam-ccc09690ad574630bc5f26d77ed4f467) by Ddiaz Design (https://sketchfab.com/ddiaz-design), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [2023 Bugatti Chiron Profilee](https://sketchfab.com/3d-models/2023-bugatti-chiron-profilee-6da5092ee455446cb050e4c6b4a3ac05) by DisneyCars (https://sketchfab.com/supercarmodels), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [2025 Bugatti Bolide](https://sketchfab.com/3d-models/2025-bugatti-bolide-76e2690a8baf4850a6baeaa245e468eb) by Ddiaz Design (https://sketchfab.com/ddiaz-design), [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- [2026 Bugatti Tourbillon](https://sketchfab.com/3d-models/2026-bugatti-tourbillon-4f63f5a74611477989cefd9861b9784a) by Ddiaz Design (https://sketchfab.com/ddiaz-design), [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- Air New Zealand Boeing 777-300 — supplied model, no embedded author or license credit.
- Boeing 777-200ER American Airlines — supplied model, no embedded author or license credit.
- [Boeing 777-306 klm orange](https://sketchfab.com/3d-models/boeing-777-306-klm-orange-4f8982baead44e7fb2bacea96a4f2322) by zairiqzairiq (https://sketchfab.com/zairiqzairiq), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Bugatti - La Voiture Noire](https://sketchfab.com/3d-models/bugatti-la-voiture-noire-b713f2e7c48842c194084cf42b0b7a5f) by SINNIK (https://sketchfab.com/sinnik), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Bugatti Bolide](https://sketchfab.com/3d-models/bugatti-bolide-bbbb83ffd9ec4619b8d51b32a1c677cd) by DRIVER-FIRE (https://sketchfab.com/DRIVER-FIRE), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Bugatti Bolide 2024 · www.vecarz.com — supplied model, no embedded author or license credit.
- [Bugatti Destrier](https://sketchfab.com/3d-models/bugatti-destrier-40f60b384cdb44858983d60151397179) by let's not care abt it (https://sketchfab.com/Pie-The-destroyer-of-the-World), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Bugatti Divo](https://sketchfab.com/3d-models/bugatti-divo-15bd6652488e450ab4a0ca34c8d57579) by GT Cars: Hyperspeed (https://sketchfab.com/Car2022), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Bugatti Divo](https://sketchfab.com/3d-models/bugatti-divo-77c0448b1f68438a826ad1c0594d49a1) by SLB (https://sketchfab.com/SLBofficial), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Bugatti EB110 SS ️🤍💙](https://sketchfab.com/3d-models/bugatti-eb110-ss-c8834280effb4b578e6ecbe10aeb5798) by ᗩᒪE᙭. Kᗩ.🚗 (https://sketchfab.com/Alex.Ka.), [CC-BY-NC-4.0](http://creativecommons.org/licenses/by-nc/4.0/).
- [Bugatti Mistral W16](https://sketchfab.com/3d-models/bugatti-mistral-w16-8150db6ea3e04e1ab57b6675cf70a476) by VTDAT23 (https://sketchfab.com/VTDAT23), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Bugatti Tourbillon 2024](https://sketchfab.com/3d-models/bugatti-tourbillon-2024-c992c9bc9ba8427197d5fe380eaa2b31) by MdMahib (https://sketchfab.com/MdMahib), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Bugatti Tourbillon 2026 | www.vecarz.com](https://sketchfab.com/3d-models/bugatti-tourbillon-2026-wwwvecarzcom-c18b3cc96c6342d5a22315289f901706) by vecarz (https://sketchfab.com/heynic), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Bugatti W16 Mistral](https://sketchfab.com/3d-models/bugatti-w16-mistral-7e2e68144e6c49a0bef8f887886be8b9) by kevin (ケビン) (https://sketchfab.com/sohyalebret), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- Emirates Boeing 777-200 — supplied model, no embedded author or license credit.
- [2019 Lamborghini Aventador SVJ](https://sketchfab.com/3d-models/2019-lamborghini-aventador-svj-1910d24bbad34fdda0c4fe30f01b3cc1) by Ddiaz Design (https://sketchfab.com/ddiaz-design), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Lamborghini Aventador SVJ Mansory Twin Turbo PBR](https://sketchfab.com/3d-models/lamborghini-aventador-svj-mansory-twin-turbo-pbr-7fc25aa2e7a24e28be35829d635e93fa) by VTX (https://sketchfab.com/VTX_car), [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- Lamborghini Aventador SVJ Roadster — supplied model, no embedded author or license credit.
- [Lamborghini Aventador](https://sketchfab.com/3d-models/lamborghini-aventador-888e37a3641d4f7b94bc1a39396e2441) by Arion Digital (https://sketchfab.com/andrewswihart), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Lamborghini Aventador](https://sketchfab.com/3d-models/lamborghini-aventador-2263b49846d840618046538012720c59) by BlackCube (https://sketchfab.com/blackcube4), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Lamborghini Sian FKP 37 Custom](https://sketchfab.com/3d-models/lamborghini-sian-fkp-37-custom-d3e826e00ad14187b77ea2dcc0a20360) by Jumping Jax (https://sketchfab.com/JumpingJax), [CC-BY-NC-4.0](http://creativecommons.org/licenses/by-nc/4.0/).
- Scania Touring (2026) — supplied model, no embedded author or license credit.
- [Susan G Komen American Airlines Boeing 777-200ER](https://sketchfab.com/3d-models/susan-g-komen-american-airlines-boeing-777-200er-89cc3d664506493f8148d0e02727a5fb) by OUTPISTON (https://sketchfab.com/outpiston), [CC-BY-NC-SA-4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/).
- [Wallpaper 7680x2160 - Lamborghini Aventador SVJ](https://sketchfab.com/3d-models/wallpaper-7680x2160-lamborghini-aventador-svj-f6d4d022071143ebac411c8304061ac6) by SDC PERFORMANCE™️ (https://sketchfab.com/3Duae), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [bugatti centodieci](https://sketchfab.com/3d-models/bugatti-centodieci-e6512e977ec2446da50e4c2e732b6b0b) by amogusstrikesback2 (https://sketchfab.com/amogusstrikesback2), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [lamborghini sian fkp 37](https://sketchfab.com/3d-models/lamborghini-sian-fkp-37-d0ee571a961d4a6badc0739e4e0c26da) by amogusstrikesback2 (https://sketchfab.com/amogusstrikesback2), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Cruise Ship](https://sketchfab.com/3d-models/cruise-ship-c5b81544306e43fe93aaebdde02fef62) by Gman The Cruise Dude (https://sketchfab.com/gmanisdabossatbeastmode), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Lamborghini Aventador SVJ - SC20 EDITION - SDC™️](https://sketchfab.com/3d-models/lamborghini-aventador-svj-sc20-edition-sdctm-f5200e2c564a4ebab12c7e0f606a1303) by SDC PERFORMANCE™️ (https://sketchfab.com/3Duae), [CC-BY-NC-ND-4.0](http://creativecommons.org/licenses/by-nc-nd/4.0/).
- [Cruise Ship](https://sketchfab.com/3d-models/cruise-ship-bb782326932e4c179e34f3d6c8e36b86) by farhad.Guli (https://sketchfab.com/farhad.Guli), [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- [Disney Wish Cruise Ship](https://sketchfab.com/3d-models/disney-wish-cruise-ship-83b8669acb0040c69e536942d091a504) by Gman The Cruise Dude (https://sketchfab.com/gmanisdabossatbeastmode), [CC-BY-ND-4.0](http://creativecommons.org/licenses/by-nd/4.0/).


## Apron services

The following equipment was scaled, re-centred and compressed for display under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

- [Airport Catering Truck](https://sketchfab.com/3d-models/airport-catering-truck-289f4e2cfa3f4722b0476b1fc37681d8) by spot1studios (https://sketchfab.com/spot1studios)
- [Fuel Truck](https://sketchfab.com/3d-models/fuel-truck-443da3cd0f4547c980e52168bfbe7b76) by simonthedigger (https://sketchfab.com/abdullahjavedyo90)
- [Lowpoly Cartoon Mobile Gangway](https://sketchfab.com/3d-models/lowpoly-cartoon-mobile-gangway-2a316532ba1e4fe79e2904ae3e3d5b89) by Lukman Adhitio (https://sketchfab.com/lukmanadhitio)

- [Aerobridge](https://sketchfab.com/3d-models/aerobridge-7d132f9ad9444a4bac674ba8269de5cf) by [killer456](https://sketchfab.com/killer456), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Repainted and articulated as telescoping galleries, stairs and a swivelling cab.

- [Airport Baggage Tractor & Cart – Free Sample](https://sketchfab.com/3d-models/airport-baggage-tractor-cart-free-sample-fe59d72c444c4812a48df894803185ec) by [PromptKettle](https://sketchfab.com/promptkettle). Simplified, with separate tractors and coupled trailers.
- [Naftal truck Algeria](https://sketchfab.com/3d-models/naftal-truck-algeria-e4a31d45250a4922a8753c4f4b12c862) by [Belmihoub](https://sketchfab.com/belmihoubm1). Rescaled with reduced geometry and revised paint.

The [Airport pushback tug](https://sketchfab.com/3d-models/airport-pushback-tug-d165180208494a90a604d3811c94a1a6) by [Pilot_WL](https://sketchfab.com/Pilot_WL) is used under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Adaptations include the terminal livery, axle pivots and towbar animation.

The [GameAsset – Airport Pushback](https://sketchfab.com/3d-models/gameasset-airport-pushback-b7fce88407db486fa9a082042424c15f) by [Loïc ALIX](https://sketchfab.com/loic.alix) is used under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The towbarless variant uses one detail level, revised glazing and animated axles and wheel clamps.

Formula 1 logo via [Simple Icons](https://simpleicons.org/icons/f1.svg).

## Ferrari models

Both models by [vecarz](https://sketchfab.com/heynic) have been scaled, compressed and adapted with separate wheels and projected lamp guides.

- [Daytona SP3](https://sketchfab.com/3d-models/ferrari-daytona-sp3-2022-wwwvecarzcom-ce0844ab396143f69628188fc39fa8bf) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [LaFerrari](https://sketchfab.com/3d-models/ferrari-laferrari-wwwvecarzcom-979f7085012e4d6399f38de3f9c39012) — the model and its adaptation are available under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

## RJ Airport · 2026-12-29

- [Concrete Floor Worn 001](https://polyhaven.com/a/concrete_floor_worn_001) and [Kloofendal 48d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) from [Poly Haven, CC0](https://polyhaven.com/license). The scene uses WebP versions of the slab colour and OpenGL normal maps and the equirectangular sky. The grass and asphalt share the existing circuit textures.
- The lounge and service-level surfaces use original AI-generated architectural reference textures. The [airport release notes](/airport/) show real-time browser captures.
- The apron draws instances of the existing liveries listed above. Each model keeps its original attribution and license. Stand assignments, structures and lighting are part of the fictional RJ airfield.

## Race grids and replay cars

The Formula and GT fields use [Oracle Red Bull F1 Car RB19 2023](https://sketchfab.com/3d-models/oracle-red-bull-f1-car-rb19-2023-e4afe46f3aab4b23a418da06fc163821) by [Redgrund](https://sketchfab.com/redgrund) and [Free Lamborghini Revuelto](https://sketchfab.com/3d-models/free-lamborghini-revuelto-cf52245eb68f48daa909c7ad2a8deaa3) by [ALIEEEN](https://sketchfab.com/ALIEEEN). Both adaptations retain [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The racing versions simplify the meshes at three distances, adjust wheel placement and add team colours, race numbers and lights. The GT also carries a rear wing.

## New York and the south-eastern circuits

New York uses map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via [OpenFreeMap](https://openfreemap.org/) and [OpenMapTiles](https://openmaptiles.org/). The [derived map database, source and conversion notes](/atlas/new-york/README.txt) are available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Elevations were sampled and smoothed from [Mapzen Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/), including terrain data courtesy of the U.S. Geological Survey. The outer coastline, individual landmarks and lighting are adaptations for the game.

The six new circuit centrelines are projected and resampled from Tomislav Bacinger’s [F1 circuits](https://github.com/bacinger/f1-circuits) under the [MIT licence](/spa-license.txt). The game adjusts start positions, corner radii and track sections. Elevations, pit lanes, buildings, scenery and connecting roads are interpretations. Reference layouts include [Monaco](https://www.formula1.com/en/racing/2025/monaco), [Baku](https://www.formula1.com/en/racing/2025/azerbaijan), [Silverstone](https://www.formula1.com/en/racing/2025/great-britain), [Imola](https://www.formula1.com/en/racing/2025/emiliaromagna), [Yas Marina](https://www.formula1.com/en/racing/2025/united-arab-emirates) and [Spielberg](https://www.formula1.com/en/racing/2025/austria).

## Shanghai, Hong Kong and Guangzhou

[Map data © OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via [OpenFreeMap](https://openfreemap.org/) and [OpenMapTiles](https://openmaptiles.org/). The [derived databases and conversion notes](/atlas/deltas/README.txt) are available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Terrain is sampled and smoothed from [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) with elevation data courtesy of the U.S. Geological Survey.

[Land-cover data](https://esa-worldcover.org/en/data-access) © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Resampled for vegetation, relief and estimated development on unmapped plots.

## World circuits and the Turini stage

Albert Park, Shanghai International Circuit, Marina Bay, Circuit Gilles-Villeneuve, Miami and the Las Vegas Strip use centrelines from [F1 circuits](https://github.com/bacinger/f1-circuits) by Tomislav Bacinger under the [MIT licence](https://robertjin.com/spa-license.txt). The game recalibrates distance and direction, rounds selected corners and models grades, pits and trackside architecture. Shorelines, land cover and building footprints use [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via [OpenFreeMap](https://openfreemap.org/) and [OpenMapTiles](https://openmaptiles.org/). [Map data and conversion notes under ODbL 1.0](https://robertjin.com/atlas/racing/README.txt).

Monza, Suzuka, Interlagos and Mugello use [F1 circuits](https://github.com/bacinger/f1-circuits) by Tomislav Bacinger, adapted under the [MIT licence](/spa-license.txt). Their surroundings and the Nürburgring Nordschleife use [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via [OpenFreeMap](https://openfreemap.org/) and [OpenMapTiles](https://openmaptiles.org/). [Derived databases, ODbL 1.0 and full credits](/atlas/racing/README.txt) include terrain credits for Mapzen, USGS, NASA/NGA and EU-DEM. T13 timing line cross-check © GeoBasis-DE / LVermGeoRP 2026, [dl-de/by-2-0](https://www.govdata.de/dl-de/by-2-0), [www.lvermgeo.rlp.de](https://www.lvermgeo.rlp.de), Daten bearbeitet.

Le Mans and Col de Turini use adapted IGN France road, relief and building data from BD ORTHO®, BD TOPO® and RGE ALTI®, retrieved on 29 December 2026 through Géoplateforme under the [Licence Ouverte 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/).

## World GP · fifth vehicle collection

The following 3D models were scaled, fitted with moving wheel assemblies, prepared for lighting, compressed for the browser and rendered for the garage cards. Each model and its adaptation retain the terms linked below.

- `f1-gtr-fina` · [1995 McLaren F1 GTR Fina](https://sketchfab.com/3d-models/1995-mclaren-f1-gtr-fina-9bfec98a70ee4e06b4c4d27075024186) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `diablo-gt` · [2000 Lamborghini Diablo GT](https://sketchfab.com/3d-models/2000-lamborghini-diablo-gt-adf40447a32c49e9a382a56bc5c89797) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `m3-gtr-nfs` · [2005 BMW M3 E46 GTR - NFS Most Wanted](https://sketchfab.com/3d-models/2005-bmw-m3-e46-gtr-nfs-most-wanted-2999936a393340c0a389c6bd31961a63) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `r34-nismo` · [2005 Nismo Nissan Skyline R34 GTR Z Tune](https://sketchfab.com/3d-models/2005-nismo-nissan-skyline-r34-gtr-z-tune-6a0e311f8c404fbaad783ed587014c1d) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `zonda-f` · [2005 Pagani Zonda F](https://sketchfab.com/3d-models/2005-pagani-zonda-f-708ee246211244a88aa3c36f0f21f4df) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `q7-v12` · [2009 Audi Q7 V12 TDI](https://sketchfab.com/3d-models/2009-audi-q7-v12-tdi-22f4d1348e464023a3f383d4327d917d) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `q7-v12-ii` · [2009 Audi Q7 V12 TDI](https://sketchfab.com/3d-models/2009-audi-q7-v12-tdi-fb78f278a774418ebb3cc53a995adddc) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `zonda-cinque` · [2009 Pagani Zonda Cinque](https://sketchfab.com/3d-models/2009-pagani-zonda-cinque-4f1b029b380f48c097dc294b8a98fe96) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `zonda-roadster` · [2010 Pagani Zonda Cinque Roadster](https://sketchfab.com/3d-models/2010-pagani-zonda-cinque-roadster-b9c91454535f4709981e9c0fc58df7ba) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `918-rsr` · [2010 Porsche 918 RSR](https://sketchfab.com/3d-models/2010-porsche-918-rsr-5c2f1ffce8ab4e01b05fb8d3f17a9ea0) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `veneno-roadster` · [2014 Lamborghini Veneno Roadster](https://sketchfab.com/3d-models/2014-lamborghini-veneno-roadster-73aa3eac51fc4b59a51a5cca0eb24b01) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `huayra-bc` · [2016 Pagani Huayra BC](https://sketchfab.com/3d-models/2016-pagani-huayra-bc-013a102992cb4dda9035e018b7a6addb) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `centenario-roadster` · [2017 Lamborghini Centenario Roadster](https://sketchfab.com/3d-models/2017-lamborghini-centenario-roadster-d00e1300f0e54454b35c868c76ede002) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `r8-lms` · [2019 Audi R8 LMS GT3](https://sketchfab.com/3d-models/2019-audi-r8-lms-gt3-026a2639ecce4f0ea23f0264bd5cc243) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `i8-roadster` · [2019 BMW i8 Roadster](https://sketchfab.com/3d-models/2019-bmw-i8-roadster-57f9d1de23534a80878d048684c0e60f) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `urus-19` · [2019 Lamborghini Urus](https://sketchfab.com/3d-models/2019-lamborghini-urus-9ef2fd625ba54ea39226ea5d043c0e13) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `svj-63` · [2020 Lamborghini Aventador SVJ 63 Roadster](https://sketchfab.com/3d-models/2020-lamborghini-aventador-svj-63-roadster-3a1191226c534574bf00f491d0deea0d) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `r8-green` · [2021 Audi R8 Green Hell Edition](https://sketchfab.com/3d-models/2021-audi-r8-green-hell-edition-8ab3e0f5f18b46508fd9caefbf0f9b33) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `er9` · [2021 — Lotus E-R9 Concept](https://sketchfab.com/3d-models/2021-lotus-e-r9-concept-e7509b33992c4e82a4f4057d6f96efbc) by [kevin (ケビン)](https://sketchfab.com/sohyalebret) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `lykan-halloween` · [2022 W Motors Lykan Hypersport Asphalt Halloween](https://sketchfab.com/3d-models/2022-w-motors-lykan-hypersport-asphalt-halloween-58b2ec3ab10d41388801889b1197594d) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `urus-performante` · [2023 Lamborghini Urus Performante](https://sketchfab.com/3d-models/2023-lamborghini-urus-performante-cfa6d080a50745a98774fbb582892766) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `911-rennsport` · [2023 Porsche 911 GT3 R rennsport](https://sketchfab.com/3d-models/2023-porsche-911-gt3-r-rennsport-68444f37bfa144c4b0d5afbe8c5f6968) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `dbx707` · [2023_aston_martin_dbx707](https://sketchfab.com/3d-models/2023-aston-martin-dbx707-fdc9f47299bd49c08e4c628171a60111) by [007](https://sketchfab.com/tangwang920) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `imola-roadster` · [2024 Pagani Imola Roadster](https://sketchfab.com/3d-models/2024-pagani-imola-roadster-ee19c8732a3e42c99725a51ba5f01a7f) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `9x8` · [2024 Peugeot 9X8 Hybrid Hypercar LMH](https://sketchfab.com/3d-models/2024-peugeot-9x8-hybrid-hypercar-lmh-0f86d9080f9a4ae891f6361dd72b34ea) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `urus-se` · [2025 Lamborghini Urus SE](https://sketchfab.com/3d-models/2025-lamborghini-urus-se-cc113385b7e34481af5e50a2fb8b6b2e) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `huayra-evo` · [2025 Pagani Huayra R Evo Roadster](https://sketchfab.com/3d-models/2025-pagani-huayra-r-evo-roadster-4950e65962044c8b90d0e1b140ca9868) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `a8-custom` · [Audi A8 Custom 2018](https://sketchfab.com/3d-models/audi-a8-custom-2018-cd094d03f7684809900a929a9c88c8db) by [everhard](https://sketchfab.com/everhard) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `a8-d2` · [Audi A8 D2](https://sketchfab.com/3d-models/audi-a8-d2-72dc36675c51403da28444ec76ee8a11) by [🇷🇴シRuletăシ🇷🇴](https://sketchfab.com/romanian_guy_0069) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `audi-novulari` · [Audi Novulari](https://sketchfab.com/3d-models/audi-novulari-e957da9a57d5453493e8c44a0cb62d93) by [hartwelkisaka](https://sketchfab.com/hartwelkisaka) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `m3-ac` · [BMW M3 GTR E46 Street ACschnitzer BlackEdition](https://sketchfab.com/3d-models/bmw-m3-gtr-e46-street-acschnitzer-blackedition-7f060f9d44b74c34a5184399a6cfc6d7) by [ᗩᒪE᙭. Kᗩ.🚗](https://sketchfab.com/Alex.Ka.) · [CC-BY-NC-4.0](https://creativecommons.org/licenses/by-nc/4.0/)
- `veneno-custom` · [Custom Lamborghini Veneno (2014)](https://sketchfab.com/3d-models/custom-lamborghini-veneno-2014-1fec18efea6c478bb066b7ce2a1d8887) by [Jumping Jax](https://sketchfab.com/JumpingJax) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `fxx-k` · [Ferrari Fxx K 2015 — www.vecarz.com](https://sketchfab.com/3d-models/ferrari-fxx-k-2015-wwwvecarzcom-0ede942688584219ac035ab097f3dfee) by [vecarz](https://sketchfab.com/heynic) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `venom-f5` · [2023 Hennessey Venom F5 Roadster](https://sketchfab.com/3d-models/2023-hennessey-venom-f5-roadster-9f1ec855da754503b06fbb84dfffcbfe) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `centenario-blue` · [Lamborghini Centenario LP-770 Baby Blue SDC](https://sketchfab.com/3d-models/lamborghini-centenario-lp-770-baby-blue-sdc-f15037dd5fcd4f09b13fb9f2ce9e21cc) by [SDC PERFORMANCE™️](https://sketchfab.com/3Duae) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `veneno-13` · [Lamborghini Veneno 2013 3D Model](https://sketchfab.com/3d-models/lamborghini-veneno-2013-3d-model-13e3590d9cc440f28d03bc02512f37e4) by [IPfuentes](https://sketchfab.com/IPfuentes) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `brabus-850` · [Mersedes-Benz S-class W223 \[BRABUS 850\]](https://sketchfab.com/3d-models/mersedes-benz-s-class-w223-brabus-850-297e1da45b874276aae24c4a8ec10982) by [Black Snow](https://sketchfab.com/BlackSnow02) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `r34-ztune` · [Nissan GTR R34 Z -Tune](https://sketchfab.com/3d-models/nissan-gtr-r34-z-tune-a28e46832be346a88ed7f0b323eb9c75) by [シRuletăシ](https://sketchfab.com/romanian_guy_0069) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `huayra` · [Pagani Huayra \[Free\]](https://sketchfab.com/3d-models/pagani-huayra-free-c2d61a9f53a54a229547bb76e4b71e25) by [Black Snow](https://sketchfab.com/BlackSnow02) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `utopia` · [Pagani Utopia 2023](https://sketchfab.com/3d-models/pagani-utopia-2023-a8a0264c80714a21b6f3e2ab4b538b0b) by [DFLEX](https://sketchfab.com/DFLEX) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `992-rexy` · [Porsche 992 GT3 R "Rexy"](https://sketchfab.com/3d-models/porsche-992-gt3-r-rexy-2febf6b976e147b391f96ae471dfc598) by [VTX](https://sketchfab.com/VTX_car) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `488-evo` · [ferrari 488 challenge evo](https://sketchfab.com/3d-models/ferrari-488-challenge-evo-ecd56e1ef7aa4d3ca842b6bf09c6bb4e) by [amogusstrikesback2](https://sketchfab.com/amogusstrikesback2) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `urus-carbone` · [( FREE ) Lamborghini Urus - SDC Carbone Edition](https://sketchfab.com/3d-models/free-lamborghini-urus-sdc-carbone-edition-647849f2b10e42a39365a0f572968f5e) by [SDC PERFORMANCE™️](https://sketchfab.com/3Duae) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `veneno-vecarz` · [2013 Lamborghini Veneno](https://sketchfab.com/3d-models/2013-lamborghini-veneno-d0cb32a70c3d4aa6b6036122f4924667) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `lambo-vgt` · [Lamborghini Vision Gran Turismo - Special studio](https://sketchfab.com/3d-models/lamborghini-vision-gran-turismo-special-studio-aae1487efe0e4a2c88a218eb1d897607) by [SDC PERFORMANCE™️](https://sketchfab.com/3Duae) · [CC-BY-NC-4.0](https://creativecommons.org/licenses/by-nc/4.0/)
- `gtr-r35` · [Nissan GTR R35](https://sketchfab.com/3d-models/nissan-gtr-r35-51c912a8310c4e00a82ad7673d84228a) by [Ciasny](https://sketchfab.com/Ciasny) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `gtr-nismo` · [Nissan GTR R35 Nismo](https://sketchfab.com/3d-models/nissan-gtr-r35-nismo-3ada6685647f46d99f53e3d41251d2d4) by [DRIVER-FIRE](https://sketchfab.com/DRIVER-FIRE) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `gtr-max` · [Nissan GTRs - Max (NFS Most Wanted BMW Version)](https://sketchfab.com/3d-models/nissan-gtrs-max-nfs-most-wanted-bmw-version-1d4a30cf127c426b9e8d8a46aded19df) by [Allay Design](https://sketchfab.com/Alister.Dsa) · [SKETCHFAB Standard](https://sketchfab.com/licenses)
- `huayra-r` · [pagani huayra r](https://sketchfab.com/3d-models/pagani-huayra-r-079e89c7a4ef4f4f8733e4a8887114cb) by [amogusstrikesback2](https://sketchfab.com/amogusstrikesback2) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `cybertruck` · [Tesla Cybertruck Foundation Series (2024)](https://sketchfab.com/3d-models/tesla-cybertruck-foundation-series-2024-b33f210c060d4bb1bdc73512e84c722e) by [geyges](https://sketchfab.com/geyges) · [Sketchfab Free Standard](https://sketchfab.com/licenses)
- `model-s` · [Tesla Model S (2020)](https://sketchfab.com/3d-models/tesla-model-s-2020-5fc004265dbf400b907f7c0e4e32459b) by [geyges](https://sketchfab.com/geyges) · [Sketchfab Free Standard](https://sketchfab.com/licenses)
- `model-x` · [Tesla Model X (2015-2020)](https://sketchfab.com/3d-models/tesla-model-x-2015-2020-b19485b7dbaa4e248c82f3cdb3b275ba) by [geyges](https://sketchfab.com/geyges) · [Sketchfab Free Standard](https://sketchfab.com/licenses)
- `roadster-20` · [Tesla Roadster 2020](https://sketchfab.com/3d-models/tesla-roadster-2020-1fbf29e297bd4a17ac39a00a378441d8) by [metarex.4d](https://sketchfab.com/metarex.4d) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `roadster-vecarz` · [Tesla Roadster 2020 — www.vecarz.com](https://sketchfab.com/3d-models/tesla-roadster-2020-wwwvecarzcom-fac3d813620f4c4a95da1933c2592069) by [vecarz](https://sketchfab.com/heynic) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `ford-gt-66` · [2017 — Ford GT ’66 Heritage Edition](https://sketchfab.com/3d-models/2017-ford-gt-66-heritage-edition-39158dfbad454759b117835972e47cde) by [kevin (ケビン)](https://sketchfab.com/sohyalebret) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)

## World GP · seventh vehicle collection

The models below were scaled and aligned, fitted with moving wheels, adapted for real-time rendering and compressed for the browser. Each model and its adaptation retain the terms linked below.

- `458-patrol` · [2013 Ferrari 458 Italia - Patrol](https://sketchfab.com/3d-models/2013-ferrari-458-italia-patrol-96400dd251b340b2b0d001eae4ddcec5) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `458-speciale` · [2014 Ferrari 458 Speciale](https://sketchfab.com/3d-models/2014-ferrari-458-speciale-dd0b0a79ec7e4a44906cd54a43d0b364) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `488-gte` · [2018 Ferrari 488 GTE](https://sketchfab.com/3d-models/2018-ferrari-488-gte-c57b4e6d3551404aa1696ef536198118) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `488-pista-19` · [2019 Ferrari 488 Pista](https://sketchfab.com/3d-models/2019-ferrari-488-pista-1d1344847d8540e9a6a7f21184ab7769) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `488-pista-2` · [Ferrari 488 Pista](https://sketchfab.com/3d-models/ferrari-488-pista-d0ca9aca1d2d41a3a17689656239af89) by [giuliofinardi1](https://sketchfab.com/giuliofinardi1) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `488-pista-3` · [Ferrari 488 Pista](https://sketchfab.com/3d-models/ferrari-488-pista-7f2f15ee7e224dbc94d40bf2481bb65f) by [Tiaan Pretorius](https://sketchfab.com/LSxSEPTIC) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `488-spider` · [2019 Ferrari 488 Pista Spider](https://sketchfab.com/3d-models/2019-ferrari-488-pista-spider-e542a8f3cf274ba9805ec2b09bee6567) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `488-widebody` · [Ferrari 488 Pista Widebody](https://sketchfab.com/3d-models/ferrari-488-pista-widebody-16c28f5b3ed24991ac3d1208f4a8bc1f) by [Dev365TH](https://sketchfab.com/dec365th) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `849-testarossa` · [ferrari 849 testarossa](https://sketchfab.com/3d-models/ferrari-849-testarossa-9b641a6de3fb497c9d1dd862f3d8a36a) by [amogusstrikesback2](https://sketchfab.com/amogusstrikesback2) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `918-martini` · [2015 Porsche 918 Spyder Weissach Package Martini](https://sketchfab.com/3d-models/2015-porsche-918-spyder-weissach-package-martini-03c743336bc047268eed05eb8a818ba6) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `918-rsr-11` · [2011 | Porsche 918 RSR Concept](https://sketchfab.com/3d-models/2011-porsche-918-rsr-concept-1ca02502b0a04f42ab25f98c6d8d69fb) by [kevin (ケビン)](https://sketchfab.com/sohyalebret) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `918-rsr` driver view · Cabin geometry and textures adapted from kevin’s 2011 918 RSR above, with working racing instruments, rear camera and steering. This adaptation retains CC BY 4.0.
- `919-hybrid` · [porsche 919 hybrid](https://sketchfab.com/3d-models/porsche-919-hybrid-93b0acd87adb455c84b991fe84170877) by [Kevin Love SketchFab](https://sketchfab.com/Tyler_Kevin) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `9x8-alt` · [peugeot 9x8](https://sketchfab.com/3d-models/peugeot-9x8-e58eeb88062347a1aba677920fc990fc) by [amogusstrikesback2](https://sketchfab.com/amogusstrikesback2) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `amg-safety` · [2019 Mercedes-Benz AMG GTR Safety Car](https://sketchfab.com/3d-models/2019-mercedes-benz-amg-gtr-safety-car-5bfaf6b31d084dde80dae723b52998bc) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `amr1` · [1987 Aston Martin AMR1](https://sketchfab.com/3d-models/1987-aston-martin-amr1-102067371caa47c6bb7baa589c78c981) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `apollo-evo` · [2022 Apollo Project Evo](https://sketchfab.com/3d-models/2022-apollo-project-evo-a40c43d3c65c42faa8793cbe59adb17b) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `c8-spider` · [2020 Chevrolet Corvette C8 Stingray Convertible](https://sketchfab.com/3d-models/2020-chevrolet-corvette-c8-stingray-convertible-01d63aa7013347acbfa62bc00e0b2df6) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `camaro-70` · [1970 Chevrolet Camaro Pro Touring](https://sketchfab.com/3d-models/1970-chevrolet-camaro-pro-touring-dfad2dbf7db0401bb4cad60f657ff765) by [everhard](https://sketchfab.com/everhard) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `cavallo-purosangue` · [Cavallo Purosangue](https://sketchfab.com/3d-models/cavallo-purosangue-63713c574b834cfc9638908c7d37e999) by [GT Cars: Hyperspeed](https://sketchfab.com/Car2022) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `challenger-392` · [2012 Dodge Challenger SRT8 392](https://sketchfab.com/3d-models/2012-dodge-challenger-srt8-392-d7936545c7634d92bce171dec40ee56f) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `challenger-shaker` · [2015 Dodge Challenger 392 HEMI Scat Pack Shaker](https://sketchfab.com/3d-models/2015-dodge-challenger-392-hemi-scat-pack-shaker-c2822b007f0a49aeb093b3671ca65c2a) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `clk-lm` · [1998 Mercedes-Benz CLK LM](https://sketchfab.com/3d-models/1998-mercedes-benz-clk-lm-6748dd7c61824ddfa9065b351d683f8e) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `clr` · [1999 Mercedes CLR](https://sketchfab.com/3d-models/1999-mercedes-clr-8093f2ec022d476fb4b195666766a76c) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `cobra-jet` · [2018 Ford Mustang Cobra Jet](https://sketchfab.com/3d-models/2018-ford-mustang-cobra-jet-e1166c8d0ee14ebba685584941c56461) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `corvette-c7` · [Chevrolet Corvette (C7)](https://sketchfab.com/3d-models/chevrolet-corvette-c7-2b509d1bce104224b147c81757f6f43a) by [Martin Trafas](https://sketchfab.com/Bexxie) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `db11` · [Aston Martin db11](https://sketchfab.com/3d-models/aston-martin-db11-0ce56f01b1ff40b3a4e36bc56873dbc7) by [Black Snow](https://sketchfab.com/BlackSnow02) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `db12` · [2024 Aston Martin DB12](https://sketchfab.com/3d-models/2024-aston-martin-db12-8c4ca9512b5344b394df814642be2f3d) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `dbr12` · [2009 Aston Martin DBR1-2 LMP1](https://sketchfab.com/3d-models/2009-aston-martin-dbr1-2-lmp1-ed6a65c11db447ce8f8208a883399774) by [SIU Car Garage](https://sketchfab.com/Game_mode) · [CC-BY-NC-4.0](https://creativecommons.org/licenses/by-nc/4.0/)
- `dbx-21` · [2021 Aston Martin DBX](https://sketchfab.com/3d-models/2021-aston-martin-dbx-fb93e0eb81284683bd2656d42a26966d) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `defender` · [Defender](https://sketchfab.com/3d-models/defender-9bb18f6fc0b84fb3accaab898533c4b2) by [Parth](https://sketchfab.com/khatriparth) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `demon` · [Dodge Challenger SRT DEMON SDC](https://sketchfab.com/3d-models/dodge-challenger-srt-demon-sdc-54d229c2c0ff4eac8bc872f50b25e36c) by [SDC PERFORMANCE™️](https://sketchfab.com/3Duae) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `eb110-lm` · [1994 Bugatti EB110 LM](https://sketchfab.com/3d-models/1994-bugatti-eb110-lm-a5f120acfb3143fe804b24689115b871) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `ehs9` · [2020 Hongqi E-HS9](https://sketchfab.com/3d-models/2020-hongqi-e-hs9-6af0940afd2d4f57ad9fbd6f588e1d5a) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `ep9-1` · [nio ep9](https://sketchfab.com/3d-models/nio-ep9-e5ccbd8ecdda4eaf834c464ce3fc9095) by [amogusstrikesback2](https://sketchfab.com/amogusstrikesback2) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `ep9-2` · [NIO EP9](https://sketchfab.com/3d-models/nio-ep9-6838ef33ad044679ae3c562ff30bcdd7) by [GT Cars](https://sketchfab.com/Car2022) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `ep9-3` · [NIO EP9 (Project Car 3)](https://sketchfab.com/3d-models/nio-ep9-project-car-3-b4092cb9ff7140a0b49716e65b187844) by [VückyZ](https://sketchfab.com/vuckyz123) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `er9-alt` · [2021 Lotus E-R9 Concept](https://sketchfab.com/3d-models/2021-lotus-e-r9-concept-80ab399227f54819aaaa82f658ad42dd) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `evija-19` · [2019 Lotus Evija](https://sketchfab.com/3d-models/2019-lotus-evija-985005a6dc194a258812c75a499bc06f) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `evija-24` · [2024 Lotus Evija](https://sketchfab.com/3d-models/2024-lotus-evija-a716a71fba0e4708933481d2795e5999) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `evija-x` · [2024 Lotus Evija X](https://sketchfab.com/3d-models/2024-lotus-evija-x-08a63708118946bab77df8f212ac8f1e) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `f40-mod` · [Ferrari F40 Modified](https://sketchfab.com/3d-models/ferrari-f40-modified-b7d31544c81440d599b557ddf09ef4ec) by [VTDAT23](https://sketchfab.com/VTDAT23) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `ford-gt-mkiv` · [2023 Ford GT Mk IV](https://sketchfab.com/3d-models/2023-ford-gt-mk-iv-cf5182963a904b7ba2d8e08398288bdf) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `furai` · [2008 | Mazda furai](https://sketchfab.com/3d-models/2008-mazda-furai-6d19395599fd490eab73ae28d30663b2) by [kevin (ケビン)](https://sketchfab.com/sohyalebret) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `fxx-k-14` · [2014 ferrari fxx-k](https://sketchfab.com/3d-models/2014-ferrari-fxx-k-04ebf2a914624a80b560c604900804d4) by [amogusstrikesback2](https://sketchfab.com/amogusstrikesback2) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `fxx-k-evo` · [2018 Ferrari FXXK Evo](https://sketchfab.com/3d-models/2018-ferrari-fxxk-evo-d5d814e58f0f48edb854e6f3e1ccb5bc) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `gt500` · [2020 Ford Mustang Shelby GT500](https://sketchfab.com/3d-models/2020-ford-mustang-shelby-gt500-5e864cfc33294b34b7a43c96646bc9f4) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `h9-50td` · [2023 Hongqi H9 50TD](https://sketchfab.com/3d-models/2023-hongqi-h9-50td-360089624e4341418960e4ef671c03e0) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `hellcat-lb` · [2015 Dodge Challenger SRT Hellcat LB★WORKS](https://sketchfab.com/3d-models/2015-dodge-challenger-srt-hellcat-lbworks-1d07da39e8fd4700a2d9a49949bcfd1e) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `hellcat` · [Dodge Challenger SRT Hellcat](https://sketchfab.com/3d-models/dodge-challenger-srt-hellcat-47e0ba197ce44f62b0c9d8dcf733ebc0) by [VTDAT23](https://sketchfab.com/VTDAT23) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `imola-21` · [2021 Pagani Imola](https://sketchfab.com/3d-models/2021-pagani-imola-41d59a9e413944ba82e4a230db4c170c) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `laferrari-13a` · [2013 Ferrari laferrari](https://sketchfab.com/3d-models/2013-ferrari-laferrari-3fe5c7894c1141249b2401952372dfe7) by [9810264190](https://sketchfab.com/9810264190) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `laferrari-13b` · [2013 Ferrari laferrari](https://sketchfab.com/3d-models/2013-ferrari-laferrari-f75b682bb0de4a14b3b6c1f52862ca48) by [SC design](https://sketchfab.com/srineshchethiya) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `laferrari-14` · [2014 Ferrari LaFerrari](https://sketchfab.com/3d-models/2014-ferrari-laferrari-8b46fa49718647de846387ef4c1e95b3) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `laferrari-alt` · [Ferrari laferrari](https://sketchfab.com/3d-models/ferrari-laferrari-46e5cedb114d49cd914e6f2bf8e7397a) by [deepa.gurnani.ntpc](https://sketchfab.com/deepa.gurnani.ntpc) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `laferrari-aperta` · [2017 Ferrari LaFerrari Aperta](https://sketchfab.com/3d-models/2017-ferrari-laferrari-aperta-4a129721f8174c27ba0083f892913a51) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `lola-am` · [Aston Martin #6 Muscle Milk Aston Martin Lola](https://sketchfab.com/3d-models/aston-martin-6-muscle-milk-aston-martin-lola-2f13d35f583540cfbcae24e992c566d4) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `ls500h` · [2023 Lexus LS 500h](https://sketchfab.com/3d-models/2023-lexus-ls-500h-457847960fd547f7b9e80d4ce6223283) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `ls7-1` · [2022 Hongqi LS7 Guoyao](https://sketchfab.com/3d-models/2022-hongqi-ls7-guoyao-1f613c3ec86d4aaeb755a1e68767e6ae) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `ls7-3` · [2022 Hongqi LS7 Guoyao](https://sketchfab.com/3d-models/2022-hongqi-ls7-guoyao-28ae9c6549324e63bc0daf190d244b29) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `m8-gte` · [2018 BMW M8 GTE](https://sketchfab.com/3d-models/2018-bmw-m8-gte-401161aff65c4af1846bfe1cea9f5e1a) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `mansory-pugnator` · [Ferrari Purosangue Mansory Pugnator](https://sketchfab.com/3d-models/ferrari-purosangue-mansory-pugnator-88b92c0f0a8e4dfe8be997b8ad19cbe7) by [VTX](https://sketchfab.com/VTX_car) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `mission-x` · [2023 Porsche Mission X Concept](https://sketchfab.com/3d-models/2023-porsche-mission-x-concept-cbd902adcef444a7b0584b21a69427a6) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `mustang-05` · [2005 Ford Mustang GT](https://sketchfab.com/3d-models/2005-ford-mustang-gt-26b6b60cf2804370ac3c64424242dc1f) by [Ricy](https://sketchfab.com/ngon_3d) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `mustang-65-cabrio` · [1965 Ford Mustang Convertible](https://sketchfab.com/3d-models/1965-ford-mustang-convertible-05f2a294087541ab82f681136d134344) by [Kristian LaGrange](https://sketchfab.com/kristian123) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `mustang-65` · [Ford Mustang 1965](https://sketchfab.com/3d-models/ford-mustang-1965-5f4e3965f79540a9888b5d05acea5943) by [Pooya\_dh](https://sketchfab.com/Pooya_dh) · [CC-BY-NC-4.0](https://creativecommons.org/licenses/by-nc/4.0/)
- `mustang-69` · [Ford Mustang John Bowe 1969 | www.vecarz.com](https://sketchfab.com/3d-models/ford-mustang-john-bowe-1969-wwwvecarzcom-91a5454aaf02492a9c7e959b8eb6db9f) by [vecarz](https://sketchfab.com/heynic) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `mustang-drift` · [Ford Mustang GT Drift Spec](https://sketchfab.com/3d-models/ford-mustang-gt-drift-spec-0312ea7877eb444e9849f523e700d1cc) by [blakebella](https://sketchfab.com/blakebella) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `mustang-gt3-24` · [Ford Mustang GT3 2024](https://sketchfab.com/3d-models/ford-mustang-gt3-2024-9fc338218e1945a198ce46b603c26596) by [VTX](https://sketchfab.com/VTX_car) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `mustang-gt3` · [Ford Mustang GT3](https://sketchfab.com/3d-models/ford-mustang-gt3-78c40bf430c94e588136b1412247bcbb) by [VTX](https://sketchfab.com/VTX_car) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `mustang-gtd` · [2025 Ford Mustang GTD](https://sketchfab.com/3d-models/2025-ford-mustang-gtd-754d0865531a4ce6a5872afa9bac74ec) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `mustang-roush` · [Ford Mustang ROUSH 2019 - Stage 3](https://sketchfab.com/3d-models/ford-mustang-roush-2019-stage-3-c3be292e50774be98bac9de749579d80) by [monsefzz](https://sketchfab.com/monsefzz) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `mustang-rtr` · [Ford Mustang RTR](https://sketchfab.com/3d-models/ford-mustang-rtr-edd472ef15114fdaa27e92f055c826f7) by [Nieve5677](https://sketchfab.com/niev) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `mustang-spec5` · [2019 Ford Mustang RTR Spec5 10th Anniversary](https://sketchfab.com/3d-models/2019-ford-mustang-rtr-spec5-10th-anniversary-f436838e1873456894328bc25fb029e6) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `one77-09` · [2009 Aston Martin One-77](https://sketchfab.com/3d-models/2009-aston-martin-one-77-bc691ea66a2747aca226fbf3c51fbb04) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `one77-10` · [2010 Aston Martin ONE-77](https://sketchfab.com/3d-models/2010-aston-martin-one-77-880742ed68bc4f8e8d42dce9e1dd8d15) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `one77-patrol` · [2010 Aston Martin One-77 - Patrol](https://sketchfab.com/3d-models/2010-aston-martin-one-77-patrol-a4a7516eb4ad461fb6e4de58ff028113) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `p72` · [DeTomaso P72 CosmaSpec](https://sketchfab.com/3d-models/detomaso-p72-cosmaspec-2c185d6a789f44f8b0e319959ad1338e) by [obviously.csmx](https://sketchfab.com/obviously.csmx) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `panoz-gtr1` · [1997 Panoz Esperante GTR-1](https://sketchfab.com/3d-models/1997-panoz-esperante-gtr-1-feb4257094fc482f90268a75ce2e6d5e) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `purosangue-24` · [2024 Ferrari Purosangue](https://sketchfab.com/3d-models/2024-ferrari-purosangue-cedbc72bf0e7471892a0f32eefaa679b) by [danyildizhs](https://sketchfab.com/danyildizhs) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `r10-tdi` · [2009 Audi R10 TDI](https://sketchfab.com/3d-models/2009-audi-r10-tdi-d0981ae80af94568911b5a210ee436db) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `r15-tdi` · [2009 Audi R15 TDI](https://sketchfab.com/3d-models/2009-audi-r15-tdi-f64fce5acb8a4d81a08b1bd84a6792d9) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `r8-coupe` · [2019 Audi R8 Coupé](https://sketchfab.com/3d-models/2019-audi-r8-coupe-bf6c88f421af465587ea5e557adb983f) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `r8-evo` · [audi\_R8\_evo\_acc\_loda\_sprint\_2](https://sketchfab.com/3d-models/audi-r8-evo-acc-loda-sprint-2-514ace9f933d41e795d88466cf27e815) by [MattDoesBlender](https://sketchfab.com/MattDoesBlender) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `r8-lms-ultra` · [2014 Audi R8 LMS Ultra](https://sketchfab.com/3d-models/2014-audi-r8-lms-ultra-6506f80105ab486a97bfd744611c3755) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `r8c` · [1999 Audi R8C](https://sketchfab.com/3d-models/1999-audi-r8c-59153aed8fae40fa946dcc55b743fd80) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `s9` · [2021 Hongqi S9](https://sketchfab.com/3d-models/2021-hongqi-s9-ad6e64e1661045d1940b3438443fd928) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `sc63` · [2024 Lamborghini SC63 LMDH](https://sketchfab.com/3d-models/2024-lamborghini-sc63-lmdh-cd00b920fbbc4e00aeea0cd9385b5c26) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `sf90` · [2020 Ferrari SF90 Stradale](https://sketchfab.com/3d-models/2020-ferrari-sf90-stradale-4f29eca908de4facbac3ed6f9519c585) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `silver-lightning` · [2011 Mercedes-Benz Silver Lightning Concept](https://sketchfab.com/3d-models/2011-mercedes-benz-silver-lightning-concept-ce756f30cc4541f28f641f6d34bdb2d7) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `stingray-harlow` · [Harlow's Chevrolet Corvette Stingray NFS Unbound](https://sketchfab.com/3d-models/harlows-chevrolet-corvette-stingray-nfs-unbound-17f5779153c241c18ca8b5d315d94155) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `stingray` · [Corvette Stingray](https://sketchfab.com/3d-models/corvette-stingray-edabade6d6074197ba73a52809e398a4) by [Harri3D](https://sketchfab.com/harrisondorn) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `suburban-secret` · [Chevy Suburban 2015(Secret Service)](https://sketchfab.com/3d-models/chevy-suburban-2015secret-service-f541e4f42e9144b2adfcc6cb2eb645dd) by [David\_Holiday](https://sketchfab.com/David_Holiday) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `suburban` · [Chevrolet Suburban 2015](https://sketchfab.com/3d-models/chevrolet-suburban-2015-49c2a07da71846bf88da0e4d13ff5e20) by [shady311](https://sketchfab.com/shady311) · [CC-BY-NC-4.0](https://creativecommons.org/licenses/by-nc/4.0/)
- `u7` · [2024 BYD Yangwang U7](https://sketchfab.com/3d-models/2024-byd-yangwang-u7-958f67c66e3c4f79bb6b3de1bec88928) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `u8` · [2023 BYD Yangwang U8](https://sketchfab.com/3d-models/2023-byd-yangwang-u8-a4990ac098274cb0ae1bc4ddcb977950) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `u9-1` · [2024 byd yangwang u9](https://sketchfab.com/3d-models/2024-byd-yangwang-u9-94cd0a4a54844a9793cf53ef51bc12c1) by [love.me.again.r](https://sketchfab.com/love.me.again.r) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `u9-2` · [2024 BYD Yangwang U9](https://sketchfab.com/3d-models/2024-byd-yangwang-u9-9f9d82e405ca4382a1c9ff442f5862c2) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `utopia-23` · [2023 Pagani Utopia](https://sketchfab.com/3d-models/2023-pagani-utopia-75e0102fbaf1424bb53f5357ee49bc73) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `v12-speedster` · [2021 Aston Martin V12 Speedster](https://sketchfab.com/3d-models/2021-aston-martin-v12-speedster-b0c43581a7ee4c99a7d138bccaf16c60) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `valhalla-25` · [2025 Aston Martin Valhalla](https://sketchfab.com/3d-models/2025-aston-martin-valhalla-4294795fcf194e2b9da861b251192bd1) by [OUTPISTON](https://sketchfab.com/outpiston) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `valhalla-26` · [2026 Aston Martin Valhalla](https://sketchfab.com/3d-models/2026-aston-martin-valhalla-deeba86cc31e47de90237cafdf2be348) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `valhalla-concept` · [2019 Aston Martin Valhalla Concept](https://sketchfab.com/3d-models/2019-aston-martin-valhalla-concept-ff43a2b5ff4a4f309c03bc39696df6cd) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `valiant` · [2025 Aston Martin Valiant](https://sketchfab.com/3d-models/2025-aston-martin-valiant-49e5a4e4f02a42f895e2374487490989) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `valkyrie-1` · [Aston martin valkyrie](https://sketchfab.com/3d-models/aston-martin-valkyrie-f8a34830d25a4cfba38ae9694773a386) by [Res1n](https://sketchfab.com/Res1n) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `valkyrie-2` · [Aston Martin Valkyrie](https://sketchfab.com/3d-models/aston-martin-valkyrie-1ffd7998ae1f4b8ba5a74d8a74b598e2) by [chiwei](https://sketchfab.com/chiwei2333) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `valkyrie-21` · [2021 | Aston Martin Valkyrie](https://sketchfab.com/3d-models/2021-aston-martin-valkyrie-0ad5999a62be459c8f883ea0b58cf876) by [kevin (ケビン)](https://sketchfab.com/sohyalebret) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `valkyrie-spider` · [2022 | Aston Martin Valkyrie Spider](https://sketchfab.com/3d-models/2022-aston-martin-valkyrie-spider-019bad036d1d4695ac8b3f3085e3ea14) by [kevin (ケビン)](https://sketchfab.com/sohyalebret) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `vantage-safety` · [2021 | Aston Martin Vantage F1 Safety Car](https://sketchfab.com/3d-models/2021-aston-martin-vantage-f1-safety-car-7536711b006a425ba1125931c3fde75d) by [kevin (ケビン)](https://sketchfab.com/sohyalebret) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `victor` · [2020 Aston Martin Victor](https://sketchfab.com/3d-models/2020-aston-martin-victor-c46e1668332d4de092eef421fd234662) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `xjr12` · [1990 Jaguar XJR-12](https://sketchfab.com/3d-models/1990-jaguar-xjr-12-13c33322a78e4c3ebb0bb13283336e47) by [Kevin Love SketchFab](https://sketchfab.com/Tyler_Kevin) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `xjr9` · [Jaguar XJR-9 LM (updated)](https://sketchfab.com/3d-models/jaguar-xjr-9-lm-updated-53b6db301db74cd782fef79d6a164b89) by [JUST GAME](https://sketchfab.com/JUSTGAME) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `yukon-denali` · [GMC Yukon Denali](https://sketchfab.com/3d-models/gmc-yukon-denali-2509469cb41e4ebeb1c61e18fcdd5e3d) by [Belmihoub](https://sketchfab.com/belmihoubm1) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `yukon` · [GMC Yukon](https://sketchfab.com/3d-models/gmc-yukon-9a1c79b582aa493c80cc09e17275b4c6) by [01](https://sketchfab.com/brayaj691) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `zr1-19` · [2019 Chevrolet Corvette ZR1](https://sketchfab.com/3d-models/2019-chevrolet-corvette-zr1-92b1b185b0d44847b0d099a787f8ed12) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `zr1-25` · [2025 Chevrolet Corvette ZR1](https://sketchfab.com/3d-models/2025-chevrolet-corvette-zr1-9df7e489a49c4820b09d3fdde7271e78) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `mac26` · [2026 Cadillac MAC-26](https://sketchfab.com/3d-models/2026-cadillac-mac-26-95bcd37aa7c649779efc33b90b6c023e) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `sf26` · [2026 Ferrari SF-26](https://sketchfab.com/3d-models/2026-ferrari-sf-26-e5ca6cecdc42449283f4bed27360f2a7) by [Dave Love SketchFab](https://sketchfab.com/Tyler_Dave) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)

### Additional models in the seventh collection

The models below were scaled and aligned, fitted with moving wheels, adapted for real-time rendering and compressed for the browser. The original artist and source license are listed for each car.

- `918-spyder-15` · [Porsche 918 Spyder 2015 | www.vecarz.com](https://sketchfab.com/3d-models/porsche-918-spyder-2015-wwwvecarzcom-9fb9a088d0704a06ba69a8a6de100f10) by [vecarz](https://sketchfab.com/heynic) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `918-spyder` and `918-martini` driver view · cabin geometry and textures adapted from vecarz’s `918-spyder-15` above, with working instruments, mirrors and steering. This adaptation retains CC BY 4.0.
- `918-spyder` · [Porsche 918 Spyder](https://sketchfab.com/3d-models/porsche-918-spyder-23ad6f237d2c4c048e31fe6cc0ca418b) by [Car2022](https://sketchfab.com/Car2022) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `919-evo` · [Porsche 919 Hybrid Evo](https://sketchfab.com/3d-models/porsche-919-hybrid-evo-ff193de713984bf9bd6b5562e606ede7) by [typh12](https://sketchfab.com/LMP12) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `919-hybrid` driver view · Cockpit adapted from typh12’s 919 Hybrid Evo above, with a live display on the racing wheel and working mirrors. This adaptation retains CC BY 4.0.
- `992-skeleton` · [Porsche 992 GT3 R "Rexy Skeleton"](https://sketchfab.com/3d-models/porsche-992-gt3-r-rexy-skeleton-75bf8a8871c146048e5b42154e56cc8b) by [VTX](https://sketchfab.com/VTX_car) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `911-rennsport` and `992-rexy` driver view · Cabin geometry and textures adapted from VTX’s Rexy Skeleton above, with working instruments, mirrors and steering. This adaptation retains CC BY-NC-SA 4.0.
- `agera-rs` · [2015 Koenigsegg Agera RS](https://sketchfab.com/3d-models/2015-koenigsegg-agera-rs-1909b03f6f5041aba88426a4bde560b9) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `camaro-19` · [2019 Chevrolet Camaro](https://sketchfab.com/3d-models/2019-chevrolet-camaro-88092013ed914de09b58dde1b39cbc16) by [IsaacOldton](https://sketchfab.com/IsaacOldton) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `camaro-concept` · [2006 | Chevrolet Camaro Concept | 2007 Bumblebee](https://sketchfab.com/3d-models/2006-chevrolet-camaro-concept-2007-bumblebee-9367ca6be9bc405f9ede0eb7e2aab042) by [kevin (ケビン)](https://sketchfab.com/sohyalebret) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `camaro-lsdc` · [Camaro LS-DC™️](https://sketchfab.com/3d-models/camaro-ls-dctm-e9c677d1c6a3454ebb4746a160129386) by [SDC PERFORMANCE™️](https://sketchfab.com/3Duae) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `camaro-patrol` · [2011 Chevrolet Camaro ZL1 - Patrol](https://sketchfab.com/3d-models/2011-chevrolet-camaro-zl1-patrol-5576af25919c463eacea4aa7f607dd0b) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `camaro-ss` · [2016 Chevrolet Camaro SS](https://sketchfab.com/3d-models/2016-chevrolet-camaro-ss-c4a244c7516d482483572b801ed3c79e) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `camaro-stock` · [2018 NASCAR Camaro](https://sketchfab.com/3d-models/2018-nascar-camaro-cb243928ff814a6e92bef555e95e7a21) by [3dautosports.com](https://sketchfab.com/3dautosports) · [CC-BY-NC-4.0](https://creativecommons.org/licenses/by-nc/4.0/)
- `cc850-23` · [2023 Koenigsegg CC850](https://sketchfab.com/3d-models/2023-koenigsegg-cc850-c4f872da033944bfa3c4e44d07728806) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `cc850` driver view · cabin geometry and textures adapted from Ddiaz Design’s `cc850-23` above, with working instruments, mirrors and steering. This adaptation retains CC BY 4.0.
- `cc850` · [Free Koenigsegg CC850](https://sketchfab.com/3d-models/free-koenigsegg-cc850-a6a3561352084a0a9a32d57e4a75b478) by [Desiccated\_Lemon](https://sketchfab.com/Desiccated_Lemon) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `ccxr-trevita` · [2010 Koenigsegg CCXR Trevita](https://sketchfab.com/3d-models/2010-koenigsegg-ccxr-trevita-f52373e9d797466697666d7e88cc6128) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `cybertruck-6x6` · [Tesla CyberTruck 6\*6 Sahara-Sport SDC](https://sketchfab.com/3d-models/tesla-cybertruck-66-sahara-sport-sdc-58045e65735c4dc3871aa2f165c1bf19) by [SDC PERFORMANCE™️](https://sketchfab.com/3Duae) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `cybertruck-steel` · [Tesla Cybertruck](https://sketchfab.com/3d-models/tesla-cybertruck-657e71b3e2ad468196668e9c9df708fb) by [hashikemu](https://sketchfab.com/hashikemu) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `defender-110` · [Land Rover Defender 110](https://sketchfab.com/3d-models/land-rover-defender-110-df39d84cc8d04887801052e6900cb269) by [@ShreyanshChaurasia\_13](https://sketchfab.com/shreyanshchaurasia13) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `defender-130` · [Land Rover Defender 130 Outbound Custom (2024)](https://sketchfab.com/3d-models/land-rover-defender-130-outbound-custom-2024-a7129469a82f45f8bfc082085fbb949d) by [geyges](https://sketchfab.com/geyges) · [SKETCHFAB Standard](https://sketchfab.com/licenses)
- `defender-green` · [Land Rover Defender - Edition Grasmere Green](https://sketchfab.com/3d-models/land-rover-defender-edition-grasmere-green-b7596dc0abc749c3b076d1f830715a54) by [PROJECT CAR90](https://sketchfab.com/samuelcarvalho) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `drakuma` · [2019 Ajlani Drakuma](https://sketchfab.com/3d-models/2019-ajlani-drakuma-3bea48e668614b33958ccfed90ba9b44) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `evija-launch` · [lotus evija](https://sketchfab.com/3d-models/lotus-evija-80d85f9fe49f4e249548a466a5674835) by [amogusstrikesback2](https://sketchfab.com/amogusstrikesback2) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `gemera-21` · [2021 Koenigsegg Gemera](https://sketchfab.com/3d-models/2021-koenigsegg-gemera-d4cfb0e550e1495ba60c5275d3ce03d7) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `gemera-25` · [2025 Koenigsegg Gemera](https://sketchfab.com/3d-models/2025-koenigsegg-gemera-2f34cd0605e64581b29265877fa5d9da) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `gemera`, `gemera-21` and `gemera-lb` driver view · cabin geometry and textures adapted from Ddiaz Design’s `gemera-25` above, with working instruments, mirrors and steering. This adaptation retains CC BY-NC-SA 4.0.
- `gemera-lb` · [Koenigsegg Gemera LB⭐silhouette](https://sketchfab.com/3d-models/koenigsegg-gemera-lbsilhouette-08e982b173164030905ebdef94e1436b) by [Dev365TH](https://sketchfab.com/dec365th) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `gemera` · [Free Koenigsegg Gemera](https://sketchfab.com/3d-models/free-koenigsegg-gemera-8bae74bd359940508717afb5c1f212a3) by [Desiccated\_Lemon](https://sketchfab.com/Desiccated_Lemon) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `jesko` · [2020 Koenigsegg Jesko](https://sketchfab.com/3d-models/2020-koenigsegg-jesko-c657f51fb0db43e38fea172dfa385287) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `lc500-25` · [2025 Lexus LC 500](https://sketchfab.com/3d-models/2025-lexus-lc-500-1abfcd9bf08a4828a320216a21003e48) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `lc500-lb` · [2017 Lexus LC 500 LB★WORKS](https://sketchfab.com/3d-models/2017-lexus-lc-500-lbworks-b733249274c34a65939cd98fae9d9242) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `lc500-rowen-alt` · [2017 Lexus LC 500 ROWEN Body kit](https://sketchfab.com/3d-models/2017-lexus-lc-500-rowen-body-kit-f66e3c52c0bd4df8a2a878000a49c6ab) by [Bobby the TCF and FSP and TCS and SML fan](https://sketchfab.com/BobbyDaTCFFSPTCSSML-FAN) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `lc500-rowen` · [2017 Lexus LC 500 ROWEN Body kit](https://sketchfab.com/3d-models/2017-lexus-lc-500-rowen-body-kit-cbe77f0508f843a699637fc4a0aecbdc) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `lc500` driver view · cockpit adapted from Ddiaz Design’s `lc500-rowen` above (CC BY-NC-SA 4.0), with a lower driving eye, working instruments and steering.
- `lc500` · [Lexus LC-500](https://sketchfab.com/3d-models/lexus-lc-500-3f6118da005a457a9ce6d737e5d1e37d) by [Socksthecat](https://sketchfab.com/Socksthecat) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `model-s-plaid` · [Tesla Model S Plaid (2021)](https://sketchfab.com/3d-models/tesla-model-s-plaid-2021-1dc136976d8746deb1b90700bbd55232) by [geyges](https://sketchfab.com/geyges) · [SKETCHFAB Standard](https://sketchfab.com/licenses)
- `model-x-20` · [Tesla Model X 2020](https://sketchfab.com/3d-models/tesla-model-x-2020-c61839793eab4f31a26e261a2de750b5) by [ItsDiyor](https://sketchfab.com/ItsDiyor) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `model-x-plaid` · [Tesla Model X Plaid (2021)](https://sketchfab.com/3d-models/tesla-model-x-plaid-2021-10e3e02cb14e40419e54151d2144c01a) by [geyges](https://sketchfab.com/geyges) · [SKETCHFAB Standard](https://sketchfab.com/licenses)
- `mustang-gt3-77` · [Mustang GT3 #77](https://sketchfab.com/3d-models/mustang-gt3-77-bfa33f0ef3f8459597291d77cc1bc883) by [VTX](https://sketchfab.com/VTX_car) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `navigator-23` · [Lincoln Navigator 2023](https://sketchfab.com/3d-models/lincoln-navigator-2023-8f72b01824884c67bc9cfdf2d4dfe82b) by [mvp.blend](https://sketchfab.com/mvp.blend) · [CC-BY-SA-4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- `one-pro` · [Koenigsegg One Pro](https://sketchfab.com/3d-models/koenigsegg-one-pro-26d50f742f3241f5a36081d93205c764) by [Head to Turbosquid - Allay Design](https://sketchfab.com/Alister.Dsa) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)
- `one1` · [2014 Koenigsegg One-1](https://sketchfab.com/3d-models/2014-koenigsegg-one-1-d21c0d3ee5094938889a26d7215b91e5) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `one-pro` driver view · cabin geometry and textures adapted from Ddiaz Design’s `one1` above, with working instruments, mirrors and steering. This adaptation retains CC BY-NC-SA 4.0.
- `supra-a91` · [2021 Toyota GR Supra A91-CF Edition](https://sketchfab.com/3d-models/2021-toyota-gr-supra-a91-cf-edition-a129344a125147e7bcf93f882df25217) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- `supra-veilside` · [2025 VeilSide Tomo's Toyota GR Supra VFS90R](https://sketchfab.com/3d-models/2025-veilside-tomos-toyota-gr-supra-vfs90r-9d3ad703728c4a85a441ff6c7bf22c5c) by [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

## World GP street maps

The 13 city plates and driving maps adapt [City Roads](https://github.com/anvaka/city-roads/tree/a665d3977796578c79b1561f48f142665f1abcf8) and the [ngraph.path demo](https://github.com/anvaka/ngraph.path.demo/tree/9dee8451d0070cc50563f056bcf2ce9391ce6fa8) by Andrei Kashcha (anvaka), both MIT. The offline compiler walks the local projected ways, clips the tile overlap, exports SVG layers, and finds a connected departure preview using [ngraph.path](https://github.com/anvaka/ngraph.path) (MIT) and [ngraph.graph](https://github.com/anvaka/ngraph.graph) (BSD-3-Clause).

### In-game maps and road surveys

The driving maps, street names and city overviews use map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), distributed under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Vector tiles by [OpenFreeMap](https://openfreemap.org/) use the [OpenMapTiles](https://openmaptiles.org/) schema ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Roads and coastlines have been projected, simplified and styled for the game.

Survey data and source notes are available for [New York](https://robertjin.com/atlas/new-york/README.txt), [Shanghai, Hong Kong and Guangzhou](https://robertjin.com/atlas/deltas/README.txt), the [nine regional cities](https://robertjin.com/atlas/cities/README.txt) and [race venues](https://robertjin.com/atlas/racing/README.txt). Le Mans and Col de Turini include data © IGN France under [Licence Ouverte 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/). [Street map rendering credits and licenses](https://robertjin.com/worldgp/streets/credits.html).

## World GP car badges

The garage uses local, transparent marks to identify the available cars. The artwork is fitted to a common display area with adjusted contrast for the dark menu. The trademarks belong to their respective owners.

- Audi, Chevrolet, Jaguar, Maserati, Mazda, McLaren, Nissan, Peugeot, Scania and Toyota use [Simple Icons 14.15.0](https://github.com/simple-icons/simple-icons/tree/14.15.0/icons) by the Simple Icons contributors ([CC0 1.0](https://github.com/simple-icons/simple-icons/blob/14.15.0/LICENSE.md)).
- Cadillac, Dodge, Ford, GMC, Koenigsegg, Land Rover, Lexus, Lincoln and Pagani use [Cardog Icons](https://github.com/cardog-ai/icons/tree/master/core/optimized). The [MIT notice](https://github.com/cardog-ai/icons/blob/master/core/LICENSE) for Cardog's work is included in each adapted SVG.
- Aston Martin, BMW, Ferrari, Hennessey, Lotus, Mercedes-Benz, Porsche, Tesla and Yangwang use SVGs from [VehicleSpecs 1.0.0](https://github.com/vehiclespecs/brand-logos/tree/v1.0.0). The De Tomaso, Hongqi, NIO and W Motors marks are simplified drawings made with the same collection as a reference. Its [license and trademark notice](https://github.com/vehiclespecs/brand-logos/blob/v1.0.0/LICENSE) distinguishes the MIT-licensed curation from the brand artwork.
- The Panoz mark was drawn using the [Hershey Panoz sign](https://rmsothebys.com/auctions/hf19/lots/n0130-panoz-sign/) as a reference. The simplified Ajlani and Apollo marks draw on the badges from [2019 Ajlani Drakuma](https://sketchfab.com/3d-models/2019-ajlani-drakuma-3bea48e668614b33958ccfed90ba9b44) by Ddiaz Design and [2022 Apollo Project Evo](https://sketchfab.com/3d-models/2022-apollo-project-evo-a40c43d3c65c42faa8793cbe59adb17b) by OUTPISTON. Both adaptations retain [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The wing orientation was checked against [Ajlani Motors](https://www.ajlanimotors.com/).
