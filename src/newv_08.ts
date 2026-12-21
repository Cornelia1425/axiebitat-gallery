
//////////////winner big room
//add winners # 12
const myVideoClip12 = new VideoClip(
    "https://gateway.pinata.cloud/ipfs/QmdUxRK2ZQjfKS9qpjZ8oedPyta3TLq2hhYVTXsQKWEaT9/newv_8_news.mp4"
  )
  
  //# 2
  const myVideoTexture12 = new VideoTexture(myVideoClip12)
  
  //# 3
  const myMaterial12 = new Material()
  myMaterial12.albedoTexture = myVideoTexture12
  myMaterial12.roughness = 1
  myMaterial12.specularIntensity = 0
  myMaterial12.metallic = -1
  
  
  //# 4
  const screen12 = new Entity()
  screen12.addComponent(new PlaneShape())
  
  screen12.addComponent(
    new Transform({
      position: new Vector3(19.85, 16.4, 13.2),
      scale: new Vector3(1.4, 1.4, 1.4),
      rotation: Quaternion.Euler(180, 197.4,180)
    })
  )
  screen12.addComponent(myMaterial12)
  screen12.addComponent(
    new OnPointerDown(() => {
      //myVideoTexture12.playing = !myVideoTexture12.playing
      openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
  )
  engine.addEntity(screen12)
  
  //# 12
  myVideoTexture12.loop = true
  myVideoTexture12.volume = 0
  myVideoTexture12.play()