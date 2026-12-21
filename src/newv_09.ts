
//////////////winner big room
//add winners # 13
const myVideoClip13 = new VideoClip(
    "https://gateway.pinata.cloud/ipfs/QmdUxRK2ZQjfKS9qpjZ8oedPyta3TLq2hhYVTXsQKWEaT9/newv_9_news.mp4"
  )
  
  //# 2
  const myVideoTexture13 = new VideoTexture(myVideoClip13)
  
  //# 3
  const myMaterial13 = new Material()
  myMaterial13.albedoTexture = myVideoTexture13
  myMaterial13.roughness = 1
  myMaterial13.specularIntensity = 0
  myMaterial13.metallic = -1
  
  
  //# 4
  const screen13 = new Entity()
  screen13.addComponent(new PlaneShape())
  
  screen13.addComponent(
    new Transform({
      position: new Vector3(19.44,18.85, 14.25),
      scale: new Vector3(1.4, 1.4, 1.4),
      rotation: Quaternion.Euler(150, 199,180)
    })
  )
  screen13.addComponent(myMaterial13)
  screen13.addComponent(
    new OnPointerDown(() => {
      //myVideoTexture13.playing = !myVideoTexture13.playing
      openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
  )
  engine.addEntity(screen13)
  
  //# 13
  myVideoTexture13.loop = true
  myVideoTexture13.volume = 0
  myVideoTexture13.play()