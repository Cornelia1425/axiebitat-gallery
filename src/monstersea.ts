let monstersea = new Entity()
monstersea.addComponent(new GLTFShape("models/monster_1/monstersea.glb"))
monstersea.addComponent(
    new Transform({
        position: new Vector3(16, 0, 16),
        scale: new Vector3(1, 1, 1),
        rotation: Quaternion.Euler(0,90,0) 
    })
)
monstersea.addComponent(
    new OnPointerDown(() => {
    openExternalURL("https://twitter.com/MonsterSea7")
    })
)
engine.addEntity(monstersea)