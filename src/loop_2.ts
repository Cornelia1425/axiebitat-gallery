//add winners # 2 undermainbody
const myVideoClip2 = new VideoClip(
  "https://gateway.pinata.cloud/ipfs/QmaVfYfmjutoin8MzwiacfYhe8SUrwL4gL2YPChhFDkTw6/loop_2_new.mp4"
)

//# 2
const myVideoTexture2 = new VideoTexture(myVideoClip2)

//# 3
const myMaterial2 = new Material()
myMaterial2.albedoTexture = myVideoTexture2
myMaterial2.roughness = 1
myMaterial2.specularIntensity = 0
myMaterial2.metallic = -1


//# 4
const screen2 = new Entity()
screen2.addComponent(new PlaneShape())

screen2.addComponent(
  new Transform({
    position: new Vector3(22.5, 6, 16 ),
    scale: new Vector3(1.7, 1.7, 1.7),
    rotation: Quaternion.Euler(0,270,0) 
  })
)
screen2.addComponent(myMaterial2)
screen2.addComponent(
  new OnPointerDown(() => {
    //myVideoTexture2.playing = !myVideoTexture2.playing

    if(myVideoTexture2.volume != 0){
      myVideoTexture2.volume = 0

    } else {myVideoTexture2.volume = 0.5

    }
  })
)
engine.addEntity(screen2)

//# 5
myVideoTexture2.loop = true
myVideoTexture2.volume = 0
myVideoTexture2.play()




  
