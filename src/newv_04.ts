
//////////////winner big room
//add winners # 7
const myVideoClip7 = new VideoClip(
    "https://gateway.pinata.cloud/ipfs/QmdUxRK2ZQjfKS9qpjZ8oedPyta3TLq2hhYVTXsQKWEaT9/newv_4_news.mp4"
  )
  
  //# 2
  const myVideoTexture7 = new VideoTexture(myVideoClip7)
  
  //# 3
  const myMaterial7 = new Material()
  myMaterial7.albedoTexture = myVideoTexture7
  myMaterial7.roughness = 1
  myMaterial7.specularIntensity = 0
  myMaterial7.metallic = -1
  
  
  //# 4
  const screen7 = new Entity()
  screen7.addComponent(new PlaneShape())
  
  screen7.addComponent(
    new Transform({
      position: new Vector3(24.86, 17.25,14.34),
      scale: new Vector3(1.4, 1.4, 1.4),
      rotation: Quaternion.Euler(170, 150, 180) 
    })
  )
  screen7.addComponent(myMaterial7)
  screen7.addComponent(
    new OnPointerDown(() => {
      //myVideoTexture7.playing = !myVideoTexture7.playing
      openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
  )
  engine.addEntity(screen7)
  
  //# 7
  myVideoTexture7.loop = true
  myVideoTexture7.volume = 0
  myVideoTexture7.play()