

/// add legs animations - bone, wings, eyelips
let legAnimation = new Entity()
legAnimation.addComponent(new GLTFShape("models/monster_1/leganimation.glb"))
legAnimation.addComponent(
  new Transform({
    position: new Vector3(16, 0, 16),
    rotation: Quaternion.Euler(0,90,0) 
  })
)
let leganime = new Animator()
legAnimation.addComponent(leganime)

const branch1 = new AnimationState("branch1", { layer: 5 })
const branch2 = new AnimationState("branch2", { layer: 6 })
const branch3 = new AnimationState("branch3", { layer: 7 })
const branch4 = new AnimationState("branch4", { layer: 8 })
const branch5 = new AnimationState("branch5", { layer: 9 })

const branch6 = new AnimationState("branch6", { layer: 15 })
const branch7 = new AnimationState("branch7", { layer: 16 })
const branch8 = new AnimationState("branch8", { layer: 17 })
const branch9 = new AnimationState("branch9", { layer: 18 })

const axie1 = new AnimationState("axie1", { layer: 11 })
const bigroom = new AnimationState("bigroom", { layer: 12 })
const smallroom = new AnimationState("smallroom", { layer: 13 })
const mainbody = new AnimationState("mainbody", { layer: 14 })

const boneMove = new AnimationState("bone", { layer: 0 })
const wingleft = new AnimationState("wingleft", { layer: 1 })
const wingright = new AnimationState("wingright", { layer: 2 })
const inner_blink = new AnimationState("inner_blink", { layer: 3 })
const out_blink = new AnimationState("out_blink", { layer: 4 })



legAnimation.getComponent(Animator).addClip(branch1)
legAnimation.getComponent(Animator).addClip(branch2)
legAnimation.getComponent(Animator).addClip(branch3)
legAnimation.getComponent(Animator).addClip(branch4)
legAnimation.getComponent(Animator).addClip(branch5)

legAnimation.getComponent(Animator).addClip(branch6)
legAnimation.getComponent(Animator).addClip(branch7)
legAnimation.getComponent(Animator).addClip(branch8)
legAnimation.getComponent(Animator).addClip(branch9)

legAnimation.getComponent(Animator).addClip(axie1)
legAnimation.getComponent(Animator).addClip(bigroom)
legAnimation.getComponent(Animator).addClip(smallroom)
legAnimation.getComponent(Animator).addClip(mainbody)


legAnimation.getComponent(Animator).addClip(boneMove)
legAnimation.getComponent(Animator).addClip(wingleft)
legAnimation.getComponent(Animator).addClip(wingright)
legAnimation.getComponent(Animator).addClip(inner_blink)
legAnimation.getComponent(Animator).addClip(out_blink)


branch1.looping = true
branch1.play()

branch2.looping = true
branch2.play()

branch3.looping = true
branch3.play()

branch4.looping = true
branch4.play()

branch5.looping = true
branch5.play()

branch6.looping = true
branch6.play()

branch7.looping = true
branch7.play()

branch8.looping = true
branch8.play()

branch9.looping = true
branch9.play()


axie1.looping = true
axie1.play()

bigroom.looping = true
bigroom.play()

smallroom.looping = true
smallroom.play()

mainbody.looping = true
mainbody.play()


boneMove.looping = true
boneMove.play()

wingleft.looping = true
wingleft.play()

wingright.looping = true
wingright.play()

inner_blink.looping = true
inner_blink.play()

out_blink.looping = true
out_blink.play()

engine.addEntity(legAnimation)
