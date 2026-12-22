# Axiebitat

Axiebitat is a 3D gallery for Axie Infinity fan art and, at the same time, a living monster that heals. It was built for Decentraland in 2021. You walk in, ride a lift, and see the winning pieces of Artic's loop contest on the walls.

By MonsterSea (Yiran Shu) and Artic. Collaborator: Chuxiao Wang. Decentraland parcels 85,-22 to 86,-21. [Visit it live](https://decentraland.org/play/?position=85%2C-22).

![Axiebitat](docs/axiebitat-poster.jpg)

## Function

The gallery was built to show the top 100 looping animations from the [Artic Loop Contest](https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2), a 2021 competition for Axie Infinity fan art. More than 500 loops were submitted. Artic, who ran the contest, was the client.

Axie Infinity is a blockchain game released in 2018 by the studio Sky Mavis. Players collect, breed and battle creatures called Axies, and each Axie is an NFT the player owns.

Rank decides how each work appears:

- **1 to 3:** one screen each, with sound on click
- **4 to 15:** six screens, two works on each
- **16 to 100:** still images on seven boards that turn slowly outside the building

## What's in the scene

- **Lift:** press the button and the platform moves up or down 6 m, with a button animation and sound. `MovableEntity` extends the SDK's `Entity` class and uses a toggle to move between two positions.
- **Video art:** nine looping videos stream from IPFS onto screens. Clicking three of them turns the sound on or off; the other six open the contest article.
- **Rotating boards:** seven boards turn every frame through one system, `SimpleRotate`.
- **Moving building:** seventeen animation clips (wings, eyelids, branches, rooms) made in Blender and played on separate layers.

## How the model gets into the world

The building was modeled in Blender and exported as GLB files, split by behavior: static building, animated parts, lift, button. In TypeScript, each file is loaded onto an entity and placed in the scene:

```ts
let mainbody = new Entity()
mainbody.addComponent(new GLTFShape("models/monster_1/body_collider88.glb"))
mainbody.addComponent(new Transform({
  position: new Vector3(16, 0, 16),   // center of a 32 x 32 m site
  rotation: Quaternion.Euler(0, 90, 0)
}))
engine.addEntity(mainbody)
```

The code compiles to a single `game.js`, which is published with the models to Decentraland's content servers. `scene.json` ties them to four parcels of land.

There are 13 models. Three of them carry animation clips made in Blender. The lift's movement and the rotating boards are done in code.

## Files

| File | What it does |
|---|---|
| `src/game.ts` | Loads the building, sets up the lift and its button |
| `src/movableEntity.ts` | Class for anything that moves between two positions |
| `src/leganimation.ts` | Plays the building's animations |
| `src/board_rotate.ts` | Rotating boards |
| `src/loop_1.ts` to `loop_3.ts` | Video screens with sound on click |
| `src/newv_04.ts` to `newv_09.ts` | Video screens that open the article |
| `src/monstersea.ts`, `src/articlink.ts` | Links to the makers' Twitter pages |
| `models/monster_1/` | The 3D models (.glb, exported from Blender) |

## Run it

The scene uses the old Decentraland SDK 6 and is kept here as an archive. The code still compiles:

```
npm ci --ignore-scripts
npm run build
```

`sounds/button.mp3` was missing from the backup, so the lift button has no sound file.

## Credits

The work was completed in 2021. Yiran organized the files and wrote this documentation in 2026.

The source is the December 2021 launch version. The only change is a source note added to `src/movableEntity.ts`: its `MovableEntity` class is adapted from the [Decentraland escape room tutorial](https://github.com/HardlyDifficult/dcl-escape-room-tutorial) by HardlyDifficult (MIT License). Axie Infinity belongs to Sky Mavis.

© Yiran Shu. All rights reserved. The code is public for viewing. Contest artworks belong to their artists, and `MovableEntity` is under the MIT License.
