# Axiebitat Gallery

A 3D art gallery for Axie Infinity fan art, built for Decentraland in 2021. The building is shaped like an Axie: you walk in, ride a lift, and see the winning pieces of Artic's loop contest on the walls.

By MonsterSea (Yiran Shu) and Artic. Decentraland parcels 85,-22 to 86,-21.

![Axiebitat Gallery](docs/axiebitat-poster.jpg)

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

The source is the December 2021 launch version, unchanged. The contest artworks belong to their artists. Axie Infinity belongs to Sky Mavis.
