let sound = {
    audio: {
        switch: {
            on: new Audio('./src/assets/sounds/switch-on.mp3'),
            off: new Audio('./src/assets/sounds/switch-off.mp3')
        },
        achievements: {
            unlocked: new Audio('./src/assets/sounds/achievement-unlocked.mp3')
        }
    },

    play: (type, name) => {
        if (sound.audio[type] && sound.audio[type][name]) {
            sound.audio[type][name].play();
        }
    }
}

export { sound };