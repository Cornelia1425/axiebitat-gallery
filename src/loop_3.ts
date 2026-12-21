//add winners # 3
const myVideoClip3 = new VideoClip(
  "https://gateway.pinata.cloud/ipfs/QmaVfYfmjutoin8MzwiacfYhe8SUrwL4gL2YPChhFDkTw6/loop_3_new.mp4"
)

//# 2
const myVideoTexture3 = new VideoTexture(myVideoClip3)

//# 3
const myMaterial3 = new Material()
myMaterial3.albedoTexture = myVideoTexture3
myMaterial3.roughness = 1
myMaterial3.specularIntensity = 0
myMaterial3.metallic = -1


//# 4
const screen3 = new Entity()
screen3.addComponent(new PlaneShape())

screen3.addComponent(
  new Transform({
    position: new Vector3(8, 18, 18),
    scale: new Vector3(1.7, 1.7, 1.7),
    rotation: Quaternion.Euler(0,270,0)   
  })
)
screen3.addComponent(myMaterial3)
screen3.addComponent(
  new OnPointerDown(() => {
    //myVideoTexture3.playing = !myVideoTexture3.playing
    if(myVideoTexture3.volume != 0){
      myVideoTexture3.volume = 0
  
    } else {myVideoTexture3.volume = 0.5
  
    }

  })
)
engine.addEntity(screen3)

//# 5
myVideoTexture3.loop = true
myVideoTexture3.volume = 0
myVideoTexture3.play()

