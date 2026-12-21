//add winners # 11 bigroom
const myVideoClip11 = new VideoClip(
    "https://gateway.pinata.cloud/ipfs/QmdUxRK2ZQjfKS9qpjZ8oedPyta3TLq2hhYVTXsQKWEaT9/newv_7_news.mp4"
  )
  
  //# 2
  const myVideoTexture11 = new VideoTexture(myVideoClip11)
  
  //# 3
  const myMaterial11 = new Material()
  myMaterial11.albedoTexture = myVideoTexture11
  myMaterial11.roughness = 1
  myMaterial11.specularIntensity = 0
  myMaterial11.metallic = -1
  
  
  //# 4
  const screen11 = new Entity()
  screen11.addComponent(new PlaneShape())
  
  screen11.addComponent(
    new Transform({
      position: new Vector3(17.6, 18, 15.4), // depth to inside; height; width to the left
      scale: new Vector3(1.4, 1.4, 1.4),
      rotation: Quaternion.Euler(170,251,180) 
    })
  )
  screen11.addComponent(myMaterial11)
  screen11.addComponent(
    new OnPointerDown(() => {
      //myVideoTexture11.playing = !myVideoTexture11.playing
      openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
  )
  engine.addEntity(screen11)
  
  //# 5
  myVideoTexture11.loop = true
  myVideoTexture11.volume = 0
  myVideoTexture11.play()
  
  
  
  
    
  