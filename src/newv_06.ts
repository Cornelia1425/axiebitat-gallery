//add winners # 10 bigroom
const myVideoClip10 = new VideoClip(
    "https://gateway.pinata.cloud/ipfs/QmdUxRK2ZQjfKS9qpjZ8oedPyta3TLq2hhYVTXsQKWEaT9/newv_6_news.mp4"
  )
  
  //# 2
  const myVideoTexture10 = new VideoTexture(myVideoClip10)
  
  //# 3
  const myMaterial10 = new Material()
  myMaterial10.albedoTexture = myVideoTexture10
  myMaterial10.roughness = 1
  myMaterial10.specularIntensity = 0
  myMaterial10.metallic = -1
  
  
  //# 4
  const screen10 = new Entity()
  screen10.addComponent(new PlaneShape())
  
  screen10.addComponent(
    new Transform({
      position: new Vector3(21.72, 17.3, 13.34), // depth to inside; height; width to the left
      scale: new Vector3(1.4, 1.4, 1.4),
      rotation: Quaternion.Euler(170, 180, 180)
    })
  )
  screen10.addComponent(myMaterial10)
  screen10.addComponent(
    new OnPointerDown(() => {
      //myVideoTexture10.playing = !myVideoTexture10.playing
      openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
  )
  engine.addEntity(screen10)
  
  //# 5
  myVideoTexture10.loop = true
  myVideoTexture10.volume = 0
  myVideoTexture10.play()
  
  
  
  
    
  