//add winners # 1
const myVideoClip = new VideoClip(
    "https://gateway.pinata.cloud/ipfs/QmaVfYfmjutoin8MzwiacfYhe8SUrwL4gL2YPChhFDkTw6/loop_1_new.mp4"
   
  )
  
  //# 2
  const myVideoTexture = new VideoTexture(myVideoClip)
  
  //# 3
  const myMaterial = new Material()
  myMaterial.albedoTexture = myVideoTexture
  myMaterial.roughness = 1
  myMaterial.specularIntensity = 0
  myMaterial.metallic = -1
  
  
  //# 4
  const screen = new Entity()
  screen.addComponent(new PlaneShape())
  //screen.addComponent(new GLTFShape("models/monster_1/winner1.glb") )
  screen.addComponent(
    new Transform({
      position: new Vector3(8, 9.5, 16),
      scale: new Vector3(2.2, 2.2, 2.2),
      rotation: Quaternion.Euler(0,270,0) 
    })
  )
  screen.addComponent(myMaterial)
  screen.addComponent(
    new OnPointerDown(() => {
      //myVideoTexture.playing = !myVideoTexture.playing
      if(myVideoTexture.volume != 0){
        myVideoTexture.volume = 0

      } else {myVideoTexture.volume = 0.5

      }
    })
  )
  engine.addEntity(screen)
  
  //# 5
  myVideoTexture.loop = true
  myVideoTexture.volume = 0
  myVideoTexture.play()
  myVideoTexture.seekTime(0)
  