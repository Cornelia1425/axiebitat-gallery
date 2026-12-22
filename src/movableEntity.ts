// Adapted from the Decentraland escape room tutorial (MIT License, Copyright (c) 2019 HardlyDifficult)
// https://github.com/HardlyDifficult/dcl-escape-room-tutorial
// License text: licenses/dcl-escape-room-tutorial.txt
import utils from "../node_modules/decentraland-ecs-utils/index";
//import utils from "../node_modules/@dcl/ecs-scene-utils/dist/index";

export class MovableEntity extends Entity{
  constructor(
  	model: GLTFShape,
  	transform: TranformConstructorArgs,
  	//sound: AudioClip,
  	deltaPosition: Vector3
  ) {
  	super();
  	engine.addEntity(this);
  
  	this.addComponent(model);
  	this.addComponent(new Transform(transform));
  	//this.addComponent(new AudioSource(sound));
  
  	const startPos = transform.position!;
  	//const endPos = transform.position.add(deltaPosition);
    const endPos = transform.position!.add(deltaPosition);
  
  	this.addComponent(
  	  new utils.ToggleComponent(utils.ToggleState.Off, (value): void => {
  	  	if(value === utils.ToggleState.On) {
  	  	  this.addComponentOrReplace(
  	  	  	new utils.MoveTransformComponent(
  	  	  		this.getComponent(Transform).position,
  	  	  		endPos,
  	  	  		2
  	  	  	)
  	  	  )
  	  	} else {
  	  	  this.addComponentOrReplace(
  	  	  	new utils.MoveTransformComponent(
  	  	  		this.getComponent(Transform).position,
  	  	  		startPos,
  	  	  		2
  	  	  	)
  	  	  )
  	  	}

		this.getComponent(AudioSource).playOnce();
  	  })
  	);
  }
}