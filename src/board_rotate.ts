
//////////////under

export class SimpleRotate implements ISystem {
    update() {
      let transform1 = board1.getComponent(Transform)
      //transform1.rotate(new Vector3(11.09, 3.84, 24.40), 0.1)
      transform1.rotate(Vector3.Up(), 0.1)
      let transform2 = board2.getComponent(Transform)
      transform2.rotate(Vector3.Up(), 0.1)
      let transform3 = board3.getComponent(Transform)
      transform3.rotate(Vector3.Up(), 0.1)
      let transform4 = board4.getComponent(Transform)
      transform4.rotate(Vector3.Up(), 0.1)
      let transform5 = board5.getComponent(Transform)
      transform5.rotate(Vector3.Up(), -0.1)
      let transform6 = board6.getComponent(Transform)
      transform6.rotate(Vector3.Up(), -0.1)
      let transform7 = board7.getComponent(Transform)
      transform7.rotate(Vector3.Up(), -0.1)

    }
  }
  engine.addSystem(new SimpleRotate())
//1
let board1 = new Entity()
board1.addComponent(new GLTFShape("models/monster_1/board_rotate1.glb"))
board1.addComponent(
    new Transform({
        //position: new Vector3(16, 0, 16),
        position: new Vector3(11, 3.3, 23.5),
        scale: new Vector3(1, 1, 1),
        rotation: Quaternion.Euler(0,90,0) 
    })
)
board1.addComponent(
    new OnPointerDown(() => {
    openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
)
engine.addEntity(board1)

//2
let board2 = new Entity()
board2.addComponent(new GLTFShape("models/monster_1/board_rotate2.glb"))
board2.addComponent(
    new Transform({
        //position: new Vector3(16, 0, 16),
        position: new Vector3(15.2, 3.3, 25.25),
        scale: new Vector3(1, 1, 1),
        rotation: Quaternion.Euler(0,90,0) 
    })
)
board2.addComponent(
    new OnPointerDown(() => {
    openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
)
engine.addEntity(board2)


//3
let board3 = new Entity()
board3.addComponent(new GLTFShape("models/monster_1/board_rotate3.glb"))
board3.addComponent(
    new Transform({
        //position: new Vector3(16, 0, 16),
        position: new Vector3(19.42, 3, 25.25),
        scale: new Vector3(1, 1, 1),
        rotation: Quaternion.Euler(0,90,0) 
    })
)
board3.addComponent(
    new OnPointerDown(() => {
    openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
)
engine.addEntity(board3)

//4
let board4 = new Entity()
board4.addComponent(new GLTFShape("models/monster_1/board_rotate4.glb"))
board4.addComponent(
    new Transform({
        //position: new Vector3(16, 0, 16),
        position: new Vector3(8.6, 3, 22.4),
        scale: new Vector3(1, 1, 1),
        rotation: Quaternion.Euler(0,90,0) 
    })
)
board4.addComponent(
    new OnPointerDown(() => {
    openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
)
engine.addEntity(board4)

//5
let board5 = new Entity()
board5.addComponent(new GLTFShape("models/monster_1/board_rotate5.glb"))
board5.addComponent(
    new Transform({
        //position: new Vector3(16, 0, 16),
        position: new Vector3(21.8, 3.3, 6.68),
        scale: new Vector3(1, 1, 1),
        rotation: Quaternion.Euler(0,90,0) 
    })
)
board5.addComponent(
    new OnPointerDown(() => {
    openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
)
engine.addEntity(board5)

//6
let board6 = new Entity()
board6.addComponent(new GLTFShape("models/monster_1/board_rotate6.glb"))
board6.addComponent(
    new Transform({
        //position: new Vector3(16, 0, 16),
        position: new Vector3(17.63, 3.1, 5),
        scale: new Vector3(1, 1, 1),
        rotation: Quaternion.Euler(0,90,0) 
    })
)
board6.addComponent(
    new OnPointerDown(() => {
    openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
)
engine.addEntity(board6)


//7
let board7 = new Entity()
board7.addComponent(new GLTFShape("models/monster_1/board_rotate7.glb"))
board7.addComponent(
    new Transform({
        //position: new Vector3(16, 0, 16),
        position: new Vector3(13.53, 3.2, 5.55),
        scale: new Vector3(1, 1, 1),
        rotation: Quaternion.Euler(0,90,0) 
    })
)
board7.addComponent(
    new OnPointerDown(() => {
    openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
)
engine.addEntity(board7)