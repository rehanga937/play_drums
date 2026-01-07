const drums = document.querySelectorAll(".drum")

const letter2AudioFile = new Map([
    ["w", "sounds/tom-1.mp3"],
    ["a", "sounds/tom-2.mp3"],
    ["s", "sounds/tom-3.mp3"],
    ["d", "sounds/tom-4.mp3"],
    ["j", "sounds/snare.mp3"],
    ["k", "sounds/crash.mp3"],
    ["l", "sounds/kick-bass.mp3"],
])

/**
 * Play a drum note
 * @param drumLetter - the letter that corresponds to the drum note
 */
function playDrum(drumLetter: string) {
    const audioFilepath = letter2AudioFile.get(drumLetter)
    if (audioFilepath) {
        const audioElement = new Audio(audioFilepath)
        audioElement.play()
    }
}

/**
 * Animate the drum button
 * @param drum - the drum button
 */
function animateDrumButton(drum: Element) {
    drum.classList.add("pressed")
    setTimeout(function () {
        drum.classList.remove("pressed")
    }, 100)
}

// attach sound-play functionality on-click to each drum
for (let i = 0; i < drums.length; i++) {
    const drum = drums[i]
    const letter = drum.innerHTML
    
    drum.addEventListener("click", function () {
        playDrum(letter)
        animateDrumButton(this)
    })
}

// attach sound-play functionality to keyboard
document.addEventListener("keydown", function (keyboardEvent) {
    const letter = keyboardEvent.key
    const drum = document.querySelector(`.${letter}`)
    
    playDrum(letter)
    animateDrumButton(drum) 
})