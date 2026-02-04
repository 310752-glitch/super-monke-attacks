namespace SpriteKind {
    export const Satellite = SpriteKind.create()
}
function loadlevel2 (myLocation: tiles.Location) {
    mySprite.setPosition(0, 0)
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy == 0) {
        mySprite.vy = -150
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Player, function (sprite, otherSprite) {
    sprite.destroy()
    info.changeLifeBy(-1)
    mySprite.sayText("not banana :(", 500, false)
    statusbar.value += -20
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy == 0) {
        mySprite.vy = -150
    }
    animation.runImageAnimation(
    mySprite,
    [img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f . . . . . 
        . c d f d d f d e e f f . . . . 
        . c d f d d f d e e d d f . . . 
        c d e e d d d d e e b d c . . . 
        c d d d d c d d e e b d c . f f 
        c c c c c d d d e e f c . f e f 
        . f d d d d d e e f f . . f e f 
        . . f f f f f e e e e f . f e f 
        . . . . f e e e e e e e f f e f 
        . . . f e f f e f e e e e f f . 
        . . . f e f f e f e e e e f . . 
        . . . f d b f d b f f e f . . . 
        . . . f d d c d d b b d f . . . 
        . . . . f f f f f f f f f . . . 
        `,img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f . . . . . 
        . c d f d d f d e e f . . . . . 
        . c d f d d f d e e f f . . . . 
        c d e e d d d d e e d d f . . . 
        c d d d d c d d e e b d c . . . 
        c c c c c d d e e e b d c . f f 
        . f d d d d e e e f f c . f e f 
        . f f f f f f e e e e f . f e f 
        . f f f f e e e e e e e f f e f 
        f d d f d d f e f e e e e f f . 
        f d b f d b f e f e e e e f . . 
        f f f f f f f f f f f f e f . . 
        . . . . . . . . . f c d d f . . 
        . . . . . . . . . . f f f f . . 
        `,img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f f . . . . 
        . c d d d d d d e e d d f . . . 
        . c d f d d f d e e b d c . . . 
        c d d f d d f d e e b d c . f f 
        c d e e d d d d e e f c . f e f 
        c d d d d c d e e e f . . f e f 
        . f c c c d e e e f f . . f e f 
        . . f f f f f e e e e f . f e f 
        . . . . f e e e e e e e f f f . 
        . . f f e f e e f e e e e f . . 
        . f e f f e e f f f e e e f . . 
        f d d b d d c f f f f f f b f . 
        f d d c d d d f . . f c d d f . 
        . f f f f f f f . . . f f f . . 
        `,img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f f f . . . . 
        . . f d d d e e e e d d f . . . 
        . c d d d d d e e e b d c . . . 
        . c d d d d d d e e b d c . . . 
        c d d f d d f d e e f c . f f . 
        c d d f d d f d e e f . . f e f 
        c d e e d d d d e e f . . f e f 
        . f d d d c d e e f f . . f e f 
        . . f f f d e e e e e f . f e f 
        . . . . f e e e e e e e f f f . 
        . . . . f f e e e e e b f f . . 
        . . . f e f f e e c d d f f . . 
        . . f d d b d d c f f f . . . . 
        . . f d d c d d d f f . . . . . 
        . . . f f f f f f f . . . . . . 
        `,img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f . . . . . 
        . c d f d d f d e e f f . . . . 
        . c d f d d f d e e d d f . . . 
        c d e e d d d d e e b d c . . . 
        c d d d d c d d e e b d c . . . 
        c c c c c d d e e e f c . . . . 
        . f d d d d e e e f f . . . . . 
        . . f f f f f e e e e f . . . . 
        . . . . f f e e e e e e f . f f 
        . . . f e e f e e f e e f . e f 
        . . f e e f e e f e e e f . e f 
        . f b d f d b f b b f e f f e f 
        . f d d f d d f d d b e f f f f 
        . . f f f f f f f f f f f f f . 
        `],
    100,
    true
    )
})
info.onCountdownEnd(function () {
    if (info.player1.hasLife()) {
    	
    } else {
    	
    }
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy == 0) {
        mySprite.vy = -150
    }
    animation.runImageAnimation(
    mySprite,
    [img`
        . . . . . . . f f f f f . . . . 
        . . . . . . f e e e e e f . . . 
        . . . . . f e e e d d d d f . . 
        . . . . f f e e d f d d f d c . 
        . . . f d d e e d f d d f d c . 
        . . . c d b e e d d d d e e d c 
        f f . c d b e e d d c d d d d c 
        f e f . c f e e d d d c c c c c 
        f e f . . f f e e d d d d d f . 
        f e f . f e e e e f f f f f . . 
        f e f f e e e e e e e f . . . . 
        . f f e e e e f e f f e f . . . 
        . . f e e e e f e f f e f . . . 
        . . . f e f f b d f b d f . . . 
        . . . f d b b d d c d d f . . . 
        . . . f f f f f f f f f . . . . 
        `,img`
        . . . . . . . f f f f f . . . . 
        . . . . . . f e e e e e f . . . 
        . . . . . f e e e d d d d f . . 
        . . . . . f e e d f d d f d c . 
        . . . . f f e e d f d d f d c . 
        . . . f d d e e d d d d e e d c 
        . . . c d b e e d d c d d d d c 
        f f . c d b e e e d d c c c c c 
        f e f . c f f e e e d d d d f . 
        f e f . f e e e e f f f f f f . 
        f e f f e e e e e e e f f f f . 
        . f f e e e e f e f d d f d d f 
        . . f e e e e f e f b d f b d f 
        . . f e f f f f f f f f f f f f 
        . . f d d c f . . . . . . . . . 
        . . f f f f . . . . . . . . . . 
        `,img`
        . . . . . . . f f f f f . . . . 
        . . . . . . f e e e e e f . . . 
        . . . . f f e e e d d d d f . . 
        . . . f d d e e d d d d d d c . 
        . . . c d b e e d f d d f d c . 
        f f . c d b e e d f d d f d d c 
        f e f . c f e e d d d d e e d c 
        f e f . . f e e e d c d d d d c 
        f e f . . f f e e e d c c c f . 
        f e f . f e e e e f f f f f . . 
        . f f f e e e e e e e f . . . . 
        . . f e e e e f e e f e f f . . 
        . . f e e e f f f e e f f e f . 
        . f b f f f f f f c d d b d d f 
        . f d d c f . . f d d d c d d f 
        . . f f f . . . f f f f f f f . 
        `,img`
        . . . . . . . f f f f f . . . . 
        . . . . f f f e e e e e f . . . 
        . . . f d d e e e e d d d f . . 
        . . . c d b e e e d d d d d c . 
        . . . c d b e e d d d d d d c . 
        . f f . c f e e d f d d f d d c 
        f e f . . f e e d f d d f d d c 
        f e f . . f e e d d d d e e d c 
        f e f . . f f e e d c d d d f . 
        f e f . f e e e e e d f f f . . 
        . f f f e e e e e e e f . . . . 
        . . f f b e e e e e f f . . . . 
        . . f f d d c e e f f e f . . . 
        . . . . f f f c d d b d d f . . 
        . . . . . f f d d d c d d f . . 
        . . . . . . f f f f f f f . . . 
        `,img`
        . . . . . . . f f f f f . . . . 
        . . . . . . f e e e e e f . . . 
        . . . . . f e e e d d d d f . . 
        . . . . f f e e d f d d f d c . 
        . . . f d d e e d f d d f d c . 
        . . . c d b e e d d d d e e d c 
        . . . c d b e e d d c d d d d c 
        . . . . c f e e e d d c c c c c 
        . . . . . f f e e e d d d d f . 
        . . . . f e e e e f f f f f . . 
        f f . f e e e e e e f f . . . . 
        f e . f e e f e e f e e f . . . 
        f e . f e e e f e e f e e f . . 
        f e f f e f b b f b d f d b f . 
        f f f f e b d d f d d f d d f . 
        . f f f f f f f f f f f f f . . 
        `],
    100,
    true
    )
})
let bad_fruit: Sprite = null
let statusbar: StatusBarSprite = null
let mySprite: Sprite = null
story.startCutscene(function () {
    game.showLongText("vro i just wanted to sleep at an hotel man", DialogLayout.Bottom)
    scene.setBackgroundImage(img`
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccffccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccf.ccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccf..cccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccf...ccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccf....cccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccf.....fcccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccffccccccccccccccf.......ccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccffffffff....cccccc.cccccc.f........cccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccfffff.......................f..f........cccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc.............................f.f..........cccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc.................................f.f............cccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc...................................f.f.............ccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc.....................................f.f..............cccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc......................................f.f................cccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc.........................................f.f.................ccccccccccccccccccccccccc
        fcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc..........................................f.f..................fccccccccccccccccccccccc
        ...cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc............................................f.f....................cccccccccccccccccccccc
        ......cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc.............................................f.f.....................ccccccccccccccccccccc
        ..........ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc..............................................f.f.......................ccccccccccccccccccc
        .............cccccccccccccccccccccccccccccccccccccccccccccccccccccccc..............................................f..........................cccccccccccccccccc
        ...............cccccccccccccccccccccccccccccccccccccccccccccccccccc................................................f............................cccccccccccccccc
        ..................cccccccccccccccccccccccccccccccccccccccccccccccc.................................................f.............................ccccccccccccccc
        ......................cccccccccccccccccccccccccccccccccccccccccccf.................................................f...............................ccccccccccccc
        ..........................cccccccccccccccccccccccccccccccccccccccf.................................................f................................cccccccccccc
        ............................ccccccccccccccccccccccccccccccccccccf..................................................f......55555......................fcccccccccc
        .............................cccccccccccccccccccccccccccccccccccf..................................................f......55555.......................fccccccccc
        ..............................ccccccccccccccccccccccccccccccccccf..................................................f......55555.........................cccccccc
        ...............................cccccccccccccccccccccccccccccccccf..................................................f......55555..........................fcccccc
        ...............................cccccccccccccccccccccccccccccccccf..................................................f......55555................55555......fccccc
        ................................ccccccccccccccccccccccccccccccccf..........55..............555555555555555.........f......55555................55555.......fcccc
        .................................cccccccccccccccccccccccccccccccf....5..555555.............55............5.........f......55555................55555........fccc
        ..................................ccccccccccccccccccccccccccccccf..55555...555............5555555.5......5.........f......55555................55555........fccc
        ...................................cccccccccccccccccccccccccccccf....55.5.5555............55555555555....5.........f......55555................55555........cccc
        ...................................fccccccccccccccccccccccccccccf....555555555............5555555555.....5.........f......55555................55555........cccc
        ...................................fccccccccccccccccccccccccccccf....5555...55............5555555555.....5.........f......55555................55555.......ccccc
        ...................................fccccccccccccccccccccccccccccc....55......5............555.555........5.........f......55555................55555......cccccc
        ...................................ccccccccccccccccccccfccccccccc....5...55555............5..............5.........f......55555555555555555555555555......cccccc
        ...................................ccccccccccccccccccc.fccccccccc....55555................5..............5.........f......55555555555555555555555555......cccccc
        ...................................ccccccccccccccccc...fccccccccc....55...................5............555.........f......55555555555555555555555555......cccccc
        .....................55555555......cccccccccccccccc....fcccccccccf........................5555555555555...........f.......55555555555555555555555555......cccccc
        ...........55555555..55555555......ccccccccccccccc.....fcccccccccf........................5.......................f.......55555555555555555555555555......cccccc
        ...........55555555..55555555......ccccccccccccc........fccccccccf................................................f.......55555...........5555555555.......ccccc
        555555555.555555555..55555555.....cccccccccccc..........fccccccccf................................................f.......55555............555555555........cccc
        555555555.555555555..55555555.....ccccccccccc...........fccccccccf................................................f.......55555................55555........cccc
        555555555.555555555...............cccccccccc............fccccccccf................................................f.......55555................55555........cccc
        555555555.........................ccccccff..............fccccccccf...555555555....................................f.......55555................55555........cccc
        555555555.........................ccccccf...............fccccccccf...555555555....................................f.......55555................55555........cccc
        ..................................cccccf................fccccccccf...555555555....55555......55555555555..........f.......55555................55555........cccc
        ..................................ccccc.................fccccccf.....555555555....55555......55555555555..........f.......55555................55555........cccc
        ...55555..........................ccccc.................fccccc.......555555555....55555......55555555555..........ff......55555................55555........cccc
        ..555555.55555555.................ccccc.................f.ff......................55555......55555555555..........f.......55555................55555........cccc
        .5555555.55555555..................ff...................f.........................55555......55555555555..........f.......55555..............................ccc
        .5555555.55555555...555555555......f....................f.........................................................f.......55555......55555...................ccc
        .5555555.55555555...555555555......f.999999999999999....f.........................55555...........................f..................55555...................ccc
        .5555555.55555555...555555555......f.999999999999999....f.........................55555...........................f..................55555...................ccc
        .555555.............555555555......f.999999999999999....f.........................55555...........................f..................55555...................ccc
        ....................555555555......f.999999999999959....f.........................55555..........................f...................55555...................ccc
        ...................................f.999999999999999....f...........5555555555....55555..........................f...................55555...................ccc
        ...................................f..99999999999999....f...........5555555555..............55555555555..........f...................55555...................ccc
        ...................................f.......9............f...........5555555555..............55555555555..........f...................55555...................ccc
        ...................................f....................f...........5555555555..............55555555555..........f...................55555...................ccc
        ...................................f...............9....f...........5555555555..............55555555555..........f....555555555555...55555..555555555555.....ccc
        .5555555...5555555...55555555......f....9.........99....f...................................55555555555.........f.....555555555555...55555..555555555555.....ccc
        55555555...5555555...55555555......f....9.........9.99..f.........................................55555.........f.....555555555555...55555..555555555555.....ccc
        55555555...5555555...55555555......f....9.........999...f.......................................................f.....555555555555...55555..555555555555.....ccc
        55555555...5555555...55555555......f....9......999999....f......................................................f.....555555555555...55555..555555555555.....ccc
        55555555...5555555...55555555......f....9......99.999....f......................................................f.....555555555555...55555..555555555555.....ccc
        555555.............................f....9......999999....f........................55555.........................f.....555555555555...55555..555555555555.....ccc
        ...................................f....9......999999....f.......555555555555.....55555.............55555.......f.....555555555555...55555..555555555555.....ccc
        ...................................f....9......999999....f.......555555555555.....55555....55555555555555.......f.....55555555555....55555..555555555555.....ccc
        5555555....555555....55555555......f....9......999999....f.......555555555555.....55555....55555555555555.......f....................55555....555555555......ccc
        5555555....555555....55555555......f....9......999999....f.......555555555555.....55555....55555555555555........f...................55555.....................f
        5555555....555555....55555555......f....9......99999.....f.......555555555555..............55555555555555........f...................55555.....................f
        5555555....555555....55555555......f....9......99999.....f.................................55555555555555........f...................55555.....................f
        5555555....555555....55555555......f....9......99999.....f.......................................................f...................55555.....................f
        ...................................f....9......99999.....f.......................................................f...................55555.....................f
        ...................................f....9.....999.99.....f......5555555555555....................................f...................55555.....................f
        ...................................f....9.....999999.....f......5555555555555......55555.....55555555555555555....f............................................f
        ...................................f....9.....999999.....f......5555555555555......55555.....55555555555555555....f............................................f
        ...................................f....9.....999999.....f......5555555555555......55555.....55555555555555555....f............................................f
        ...................................f....9.....999999.....f......5555555555555......55555.....55555555555555555....f............................................f
        ...................................f....9.....999999.....f.........................55555.....55555555555555555....f...555555555555555555555555555555555555.....f
        ...................................f....9.....99.999.....f........................................................f...555555555555555555555555555555555555.....f
        ...................................f....9.....999999.....f.........................................................f..555555555555555555555555555555555555.....f
        ...................................f....9.....999999.....f.........................................................f..555555555555555555555555555555555555.....f
        ...................................f....9......99999.....f.........................................................f..555555555555555555555555555555555555.....f
        ...................................f....9......99999.....f.........................................................f...........................................f
        ...................................f....9......99999.....f.........................................................f...........................................f
        ...................................f....9......99999.....f..........................................................f..........................................f
        ...................................f....9.....9999999....f..........................................................f..........................................f
        ...................................f....9.....9999999....f..........................................................f..........................................f
        ...................................f....9.....9999999....f..........................................................f..........................................f
        ...................................f....9.....99.........f..........................................................f..........................................f
        ...................................f....9.................f.........................................................f..........................................f
        ...................................f....9.................f.........................................................f..........................................f
        ...................................f....9.................f.........................................................f..........................................f
        ...................................f......................f..........................................................f.........................................f
        ...................................f......................f..........................................................f.........................................f
        ...................................f......................f..........................................................f.........................................f
        ...................................f......................f..........................................................f.........................................f
        ...................................f......................f..........................................................f.........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f...........................................................f........................................f
        ...................................f......................f............................................................f.......................................f
        ...................................f.......................f...................................................................................................f
        ...................................f............................................................................................................................
        `)
    game.showLongText("Avoid the apples and eat bananas to throw the peel at the enemy!", DialogLayout.Bottom)
})
tiles.setCurrentTilemap(tilemap`level2`)
mySprite = sprites.create(assets.image`small monke`, SpriteKind.Player)
info.startCountdown(20)
info.setLife(5)
statusbar = statusbars.create(20, 4, StatusBarKind.Health)
statusbar.attachToSprite(mySprite)
mySprite.setPosition(24, 150)
scene.cameraFollowSprite(mySprite)
mySprite.ay = 300
controller.moveSprite(mySprite, 100, 0)
game.onUpdateInterval(2000, function () {
	
})
forever(function () {
    pause(1000)
    bad_fruit = sprites.create(img`
        . . . . . . . e c 7 . . . . . . 
        . . . . e e e c 7 7 e e . . . . 
        . . c e e e e c 7 e 2 2 e e . . 
        . c e e e e e c 6 e e 2 2 2 e . 
        . c e e e 2 e c c 2 4 5 4 2 e . 
        c e e e 2 2 2 2 2 2 4 5 5 2 2 e 
        c e e 2 2 2 2 2 2 2 2 4 4 2 2 e 
        c e e 2 2 2 2 2 2 2 2 2 2 2 2 e 
        c e e 2 2 2 2 2 2 2 2 2 2 2 2 e 
        c e e 2 2 2 2 2 2 2 2 2 2 2 2 e 
        c e e 2 2 2 2 2 2 2 2 2 2 4 2 e 
        . e e e 2 2 2 2 2 2 2 2 2 4 e . 
        . 2 e e 2 2 2 2 2 2 2 2 4 2 e . 
        . . 2 e e 2 2 2 2 2 4 4 2 e . . 
        . . . 2 2 e e 4 4 4 2 e e . . . 
        . . . . . 2 2 e e e e . . . . . 
        `, SpriteKind.Projectile)
    bad_fruit.x = randint(0, 200)
    bad_fruit.ay = 300
})
