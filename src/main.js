const pianoKeys = document.querySelectorAll(".piano-keys .key")
const volumeSlider = document.querySelectorAll(".volume-slider input")
const keyCheckBox = document.querySelectorAll(".keys-checkbox input")

const allKeys = [];

audio = new Audio ('./src/music/a.wav')


const playTune = (key) => {
    audio.src  = `./src/music/${key}.wav`;

    audio.play();

    const clickedkey = document.querySelector(`[data-key="${key}"]`);

    clickedkey.classList.add('active')
    
    setTimeout(() => {
        clickedkey.classList.remove('active')
    }, 150)
}

pianoKeys.forEach(key => {
    
    allKeys.push(key.dataset.key)

    key.addEventListener("click", () => playTune(key.dataset.key))
})


const handleVolume = (e) => {
    audio.volume = e.target.value;
} 


const showHideKeys = () => {
    pianoKeys.forEach(key => key.classList.toggle('hide'))
}

const pressedKey = (e) => {
    if(allKeys.includes(e.key)) playTune(e.key)
}

keyCheckBox.addEventListener("click", showHideKeys)
volumeSlider.addEventListener("input", handleVolume)
document.addEventListener('keydown', pressedKey)