import utils from "../node_modules/decentraland-ecs-utils/index";
import { MovableEntity } from "./movableEntity";

////////////////////////////////////////////
let mainbody = new Entity()

mainbody.addComponent(new GLTFShape("models/monster_1/body_collider88.glb"))
mainbody.addComponent(
  new Transform({
    position: new Vector3(16, 0, 16),
    scale: new Vector3(1, 1, 1),
    rotation: Quaternion.Euler(0,90,0) 
  })
)
engine.addEntity(mainbody)
//let tunnel = new Entity()


//////////////////////////////////////// lift animation in SDK

const lift1 = new MovableEntity(
  new GLTFShape("models/monster_1/lift.glb"),  // lift1.glb
  { position: new Vector3(16, 0, 16),
    rotation: Quaternion.Euler(0,90,0) 
  
  }, 
  new Vector3(0, 6.0, 0)
);
lift1.addComponent(new Animator())
lift1
  .getComponent(Animator)
  .addClip(new AnimationState("buttonpress", {looping: false}));
  lift1.addComponent(new AudioSource(new AudioClip("sounds/button.mp3")));


lift1.addComponent( // When clicked, toggle position
  new OnClick((): void => {
    lift1
    .getComponent(Animator)
    .getClip("buttonpress")
    .play();
    buttonstay.getComponent(AudioSource).playOnce();

    lift1.getComponent(utils.ToggleComponent).toggle();

  })
);
engine.addEntity(lift1)


// //////////////////////////////////////////// lift animation in blender with button trigger 

// const lift_up_down = new Entity();
// engine.addEntity(lift_up_down);
// lift_up_down.addComponent(new GLTFShape("models/monster_1/lift_up_down1.glb"));
// lift_up_down.addComponent(
//   new Transform({
//       position: new Vector3(16, 0, 16),
//     })
// )
// lift_up_down.addComponent(new Animator());
// lift_up_down
//   .getComponent(Animator)
//   .addClip(new AnimationState("lift_up", {looping: false}));
//   /// adding lift_up animation

// lift_up_down
//   .getComponent(Animator)
//   .addClip(new AnimationState("lift_down", {looping: false}));




//////////////////////////////////////////// lift button trigger 
// const buttonstay = new Entity();
// engine.addEntity(buttonstay);
// buttonstay.addComponent(new GLTFShape("models/monster_1/buttonstay.glb"))
// buttonstay.addComponent(
//   new Transform({
//     position: new Vector3(16, 0, 16),
//   })
// )

// buttonstay.addComponent(new Animator())
// buttonstay
//   .getComponent(Animator)
//   .addClip(new AnimationState("buttonstay", {looping: false}));
// buttonstay.addComponent(new AudioSource(new AudioClip("sounds/button.mp3")));

// // ///////////click button the lift go up/down
// buttonstay.addComponent(
//   new OnClick((): void => {
//     buttonstay
//       .getComponent(Animator)
//       .getClip("buttonstay")
//       .play();
//       buttonstay.getComponent(AudioSource).playOnce();

// ///// lift go up/down
//     lift_up_down
//       .getComponent(Animator)
//       .getClip("lift_down")
//       .play();
//   })
// )


////////////// when button pressed, toggle lift up or down

const buttonstay = new Entity();
engine.addEntity(buttonstay);
buttonstay.addComponent(new GLTFShape("models/monster_1/buttonstay.glb"))
buttonstay.addComponent(
  new Transform({
    position: new Vector3(16, 0, 16),
    rotation: Quaternion.Euler(0,90,0) 
  })
)
buttonstay.addComponent(new Animator())
buttonstay
  .getComponent(Animator)
  .addClip(new AnimationState("buttonstay", {looping: false}));
buttonstay.addComponent(new AudioSource(new AudioClip("sounds/button.mp3")));


// const lift1 = new MovableEntity(
//   new GLTFShape("models/monster_1/lift1.glb"),  // lift1.glb
//   { position: new Vector3(16, 0, 16) },
//   new Vector3(0, 6.0, 0)
// );

buttonstay.addComponent( // When clicked, toggle position
  new OnClick((): void => {
    buttonstay
    .getComponent(Animator)
    .getClip("buttonstay")
    .play();
    buttonstay.getComponent(AudioSource).playOnce();


    lift1.getComponent(utils.ToggleComponent).toggle();
  })
);
engine.addEntity(lift1)



// let lift = new Entity()
// lift.addComponent(new GLTFShape("models/monster_1/lift.glb"))
// lift.addComponent(
//   new Transform({
//     position: new Vector3(16, 0, 16),
//     scale: new Vector3(1, 1, 1),
//   })
// )

// /// add all animations - bone, wings, eyelips
// let allAnimation = new Entity()
// allAnimation.addComponent(new GLTFShape("models/monster_1/allanimation.glb"))
// allAnimation.addComponent(
//   new Transform({
//     position: new Vector3(16, 0, 16),
//   })
// )
// let anime = new Animator()
// allAnimation.addComponent(anime)

// const boneMove = new AnimationState("bone", { layer: 0 })
// const wingleft = new AnimationState("wingleft", { layer: 1 })
// const wingright = new AnimationState("wingright", { layer: 2 })
// const inner_blink = new AnimationState("inner_blink", { layer: 3 })
// const out_blink = new AnimationState("out_blink", { layer: 4 })



// allAnimation.getComponent(Animator).addClip(boneMove)
// allAnimation.getComponent(Animator).addClip(wingleft)
// allAnimation.getComponent(Animator).addClip(wingright)
// allAnimation.getComponent(Animator).addClip(inner_blink)
// allAnimation.getComponent(Animator).addClip(out_blink)

// boneMove.looping = true
// boneMove.play()

// wingleft.looping = true
// wingleft.play()

// wingright.looping = true
// wingright.play()

// inner_blink.looping = true
// inner_blink.play()

// out_blink.looping = true
// out_blink.play()

// engine.addEntity(allAnimation)







