const search = document.querySelector(".search input");
const preview = document.querySelector(".heading");
const closePreview = document.querySelector(".closePreview");
const DownloadPreview = document.querySelector(".DownloadPreview ");
const gallery = document.querySelector(".gallery ul");

let page = 1;
let key = "52028966-4c17b5ed1694d1a1e1d4e8b80";

//converting to image to required format
const convertToQ = (image) => {
    let arr = image.split(" ");

    let str = arr[0].trim();

    for (let i = 1; i < arr.length; i++) {
        str += "+" + arr[i].trim();
    }

    return str;
}



// creating the inner html where the images will be stored
const addImages = (data) => {
    console.log("afetr" + data.hits);
    console.log(data);
    if (page === 1) gallery.innerHTML = "";


    if (!data || !Array.isArray(data.hits)) {
        console.error("Invalid data passed:", data);
        return;
    }

    const cards = data.hits.map(img =>
        `<li class="card">
                    <img src=${img.largeImageURL} >

                    <div class="details">
                        <div class="photo">
                            <i class="uil uil-camera"></i>
                            <p>${img.user}</p>
                        </div>
                        <i class="uil uil-download-alt dwn-btn"></i>
                    </div>
                </li>`
    ).join("");
    gallery.insertAdjacentHTML("beforeend", cards);
}


//closing the preview
closePreview.addEventListener("click", () => {
    preview.classList.remove("active");
});


//downloading from the preview button
DownloadPreview.addEventListener("click", () => {
    const imageURl = preview.querySelector("img");

    if (imageURl && imageURl.src) {
        const tag = document.createElement("a");
        tag.href = imageURl.src;
        tag.download = "downloaded-image.jpg";
        tag.click();
    }
});

//poping of preview
const showPreview = (userName, imageUrl) => {
    const previewImageUrl = document.querySelector(".heading img");
    const author = document.querySelector(".author p");

    author.innerText = userName;
    previewImageUrl.src = imageUrl;
    preview.classList.add("active");
}


gallery.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;

    if (e.target.classList.contains("dwn-btn")) {
        const image = card.querySelector("img");
        if (image && image.src) {
            const link = document.createElement("a");
            link.href = image.src;
            link.download = "downloaded-image.jpg";
            link.click();
        }
        return;
    }

    const image = card.querySelector("img");
    const user = card.querySelector(".photo p");

    if (image && user) {
        const imageURL = image.src;
        const userName = user.innerText;
        showPreview(userName, imageURL);
    }
});



//images being added to the gallery(APi call)
const loadImages = async (image) => {
    const img = convertToQ(image);
    try {
        const res = await fetch(`https://pixabay.com/api/?key=${key}&q=${img}&image_type=photo&page=${page}&per_page=20`);
        const data = await res.json();
        console.log(data);

        addImages(data);

    } catch (e) {
        console.log("Error in rerieving API : " + e);
    }
}

search.addEventListener("keydown", (event) => {
    if (event.key != "Enter") return;
    const imageTyp = search.value.trim();
    page = 1;
    loadImages(imageTyp);
});

window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1) {
        page++;
        const imageTyp = search.value.trim();
        loadImages(imageTyp);
    }
});


const fakeSearches = [
    "nature",
    "wildlife",
    "abstract wildlife",
    "nature machine",
    "forest vibes",
    "urban jungle",
    "cosmic art",
    "ocean waves",
    "desert sunset",
    "mountain mist",
    "ancient ruins",
    "futuristic city"
];
loadImages(fakeSearches[Math.floor(Math.random() * fakeSearches.length)]);