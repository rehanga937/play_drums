const drums = document.querySelectorAll(".drum");

// map the letter associated with each drum to the relevant Audio
const letter2Audio = new Map([
    ["w", new Audio("sounds/tom-1.mp3")],
    ["a", new Audio("sounds/tom-2.mp3")],
    ["s", new Audio("sounds/tom-3.mp3")],
    ["d", new Audio("sounds/tom-4.mp3")],
    ["j", new Audio("sounds/snare.mp3")],
    ["k", new Audio("sounds/crash.mp3")],
    ["l", new Audio("sounds/kick-bass.mp3")],
]);

function animateDrumButton(drum: Element) {
    drum.classList.add("pressed")
    setTimeout(function () {
        drum.classList.remove("pressed")
    }, 100)
}

// attach sound-play functionality on-click to each drum
for (let i = 0; i < drums.length; i++) {
    const drum = drums[i];
    const letter = drum.innerHTML;
    const audioElement = letter2Audio.get(letter);
    if (!audioElement) {
        continue;
    }
    drum.addEventListener("click", function () {
        audioElement.play();
        animateDrumButton(this);
    });
}

// map sound-play functionality to keyboard
document.addEventListener("keydown", function (keyboardEvent) {
    const letter = keyboardEvent.key;
    const audioElement = letter2Audio.get(letter);
    const drum = document.querySelector(`.${letter}`)
    if (audioElement) {
        audioElement.play();
        animateDrumButton(drum);
    }    
})