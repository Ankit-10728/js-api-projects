const wrapper = document.querySelector(".wrapper");
const search = document.querySelector(".search input");
const info = document.querySelector(".info");
const result = document.querySelector(".result");
const word = document.querySelector(".word");
const meaning = document.querySelector(".meaning");
const example = document.querySelector(".ex");
const sym = document.querySelector(".sym");
const btn = document.querySelector(".wrapper h2 span");
const body = document.querySelector("body");
const mssg = document.querySelector(".mssg");

if (localStorage.getItem("themeNew") == "dark") {
    body.classList.add("dark-theme");
    btn.innerHTML = '<i class="uil uil-sun"></i>';
}


async function getData(word) {
    try {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        if (res.ok) {
            const data = await res.json();
            console.log(data[0]);
            return data[0];
        } else {
            result.classList.add("no-result");
            mssg.innerText = "Word Not Found..";
            mssg.style.margin = "10px";
        }
    } catch (e) {
        console.log(e);
        result.classList.add("no-result");
        mssg.innerText = "Error!!! Try Again..";
        mssg.style.margin = "10px";
    }
}

async function getWord(val) {
    let wordHead = word.querySelector(".sub-heading");
    let wordContent = word.querySelector(".sub-content");
    let meaningContent = meaning.querySelector(".sub-content");
    let exContent = example.querySelector(".sub-content");
    let symContent = sym.querySelector(".sub-content");

    wordHead.innerText = val;
    wordContent.innerText = "fetching...";
    meaningContent.innerText = "fetching...";
    exContent.innerText = "fetching...";
    symContent.innerText = "fetching...";

    let data = await getData(val);

    if (!data) return;
    mssg.innerText = "";



    let phonetic = data.phonetics?.[0]?.text || "N/A";
    let partOfSpeech = data.meanings?.[0]?.partOfSpeech || "Not available";
    let firstMeaning = data.meanings?.[0]?.definitions?.[0]?.definition || "Not available";
    let firstExample = data.meanings?.[0]?.definitions?.[0]?.example || "No example found";
    let synonyms = data.meanings?.[0]?.synonyms?.join(", ") || "No synonyms";


    wordHead.innerText = data.word;
    wordContent.innerText = partOfSpeech + phonetic;
    meaningContent.innerText = firstMeaning;
    exContent.innerText = firstExample;
    symContent.innerText = synonyms;

    const audioUrl = data.phonetics.find(p => p.audio)?.audio;

    const audioEl = document.querySelector(".audio .audio-player");
    const playBtn = document.querySelector(".audio i");

    if (audioUrl) {
        audioEl.src = audioUrl;
        playBtn.style.display = "inline-block";
        playBtn.onclick = () => {
            audioEl.play().catch(err => console.log("Audio play error:", err));
        };
    } else {
        playBtn.style.display = "none";
    }
}

search.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        let value = search.value;
        if (value == "" && !info.classList.contains("active")) {
            info.classList.add("hide");
            result.classList.add("no-result");
            return;
        }
        getWord(value);
        result.classList.remove("no-result");
        info.classList.add("hide");
    }
});




btn.addEventListener("click", () => {
    if (!body.classList.contains("dark-theme")) {
        body.classList.add("dark-theme");
        localStorage.setItem("themeNew", "dark");
        btn.innerHTML = '<i class="uil uil-sun"></i>';
    } else {
        body.classList.remove("dark-theme");
        localStorage.setItem("themeNew", "light");
        btn.innerHTML = '<i class="uil uil-moon"></i>';
    }
})
