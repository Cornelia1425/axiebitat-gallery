
//////////////winner big room
//add winners # 9
const myVideoClip9 = new VideoClip(
    "https://gateway.pinata.cloud/ipfs/QmdUxRK2ZQjfKS9qpjZ8oedPyta3TLq2hhYVTXsQKWEaT9/newv_5_news.mp4"
    //test "https://gateway.pinata.cloud/ipfs/QmTG3Fc3K6hxnSMV4XS6hPhwN1NQnwytBJ9otKFJkciMGq/white_background.mp4"
  )
  
  //# 2
  const myVideoTexture9 = new VideoTexture(myVideoClip9)
  
  //# 3
  const myMaterial9 = new Material()
  myMaterial9.albedoTexture = myVideoTexture9
  myMaterial9.roughness = 1
  myMaterial9.specularIntensity = 0
  myMaterial9.metallic = -1
  
  
  //# 4 
  const screen9 = new Entity()
  screen9.addComponent(new PlaneShape())
  
  screen9.addComponent(
    new Transform({
      position: new Vector3(22.62, 18.9, 14.07),
      scale: new Vector3(1.4, 1.4, 1.4),
      rotation: Quaternion.Euler(160, 168, 180)
    })
  )
  screen9.addComponent(myMaterial9)
  screen9.addComponent(
    new OnPointerDown(() => {
      //myVideoTexture9.playing = !myVideoTexture9.playing
      openExternalURL("https://medium.com/@articNFT/artic-loop-contest-winners-reveal-b32871e782e2")
    })
  )
  engine.addEntity(screen9)
  
  //# 5
  myVideoTexture9.loop = true
  myVideoTexture9.volume = 0
  myVideoTexture9.play()
  myVideoTexture9.seekTime(0)

    