let articlink = new Entity()
articlink.addComponent(new GLTFShape("models/monster_1/articlink.glb"))
articlink.addComponent(
    new Transform({
        position: new Vector3(16, 0, 16),
        scale: new Vector3(1, 1, 1),
        rotation: Quaternion.Euler(0,90,0) 
    })
)
articlink.addComponent(
    new OnPointerDown(() => {
    openExternalURL("https://twitter.com/Axie44")
    })
)
engine.addEntity(articlink)