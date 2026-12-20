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
- Maybach · based on [Mercedes-Benz W222 S650 Maybach](https://sketchfab.com/3d-models/mercedes-benz-w222-s650-maybach-826120c1976947b6ad308dafb92ef41d) by [DR1KING100K](https://sketchfab.com/DR1KING100K). Materials retuned for the browser.

The site uses the following two editions with additional authorization. The adapted assets remain under the source models’ [CC BY-NC-SA 4.0 licence](https://creativecommons.org/licenses/by-nc-sa/4.0/).

- Boeing Sunrise · based on [Boeing 747-8i](https://sketchfab.com/3d-models/boeing-747-8i-61b531546bb242f690f87028e333aa5c) by [OUTPISTON](https://sketchfab.com/outpiston).
- White livery · based on [Airbus A350-1000](https://sketchfab.com/3d-models/airbus-a350-1000-97577f60b81140e995d27dbb0ca36181) by [OUTPISTON](https://sketchfab.com/outpiston).
