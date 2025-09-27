const themeBtn = document.querySelector(".theme");
const clearChat = document.querySelector(".delete");
const body = document.querySelector("body");
const themeLogo = document.querySelector(".theme span");
const chat = document.querySelector(".chat");
const initalPage = document.querySelector(".header-wrapper");
const send = document.querySelector(".send");
const form = document.querySelector(".prompt-form");
const input = document.querySelector(".prompt-form input");
const attach = document.querySelector(".attach");
const fileInput = document.querySelector(".file-input");
const fileUploadWrapper = document.querySelector(".file-wrapper");

const APIkey = "AIzaSyCo3wRRnncy-dUopWZ3UugLsg5pMV-z9cg";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${APIkey}`;
const userData = { message: "", file: null };

initalPage.style.display = "block";
chat.classList.add("dismiss");

if (localStorage.getItem("theme") === "light") {
    body.classList.add("light");
    themeLogo.innerText = "dark_mode";
}

const scrollToLast = () => {
    chat.scrollTop = chat.scrollHeight;
};

let chatHistory = [];

const main = async (userData) => {
    let parts = [];

    if (userData.message) {
        parts.push({ text: userData.message });
    }

    if (userData.file && userData.file.data) {
        parts.push({
            inlineData: {
                data: userData.file.data.split(",")[1],
                mimeType: userData.file.type
            }
        });
    }
    chatHistory.push({
        role: "user",
        parts: parts
    });

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: chatHistory })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error.message);
        let rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

        rawText = rawText.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");

        rawText = rawText.replace(/^\* (.*)$/gm, " • $1");

        rawText = rawText.replace(/\n/g, "<br>");

        const aiReply = rawText.trim() || "No response";
        chatHistory.push({
            role: "model",
            parts: [{ text: aiReply }]
        });

        return aiReply;
    } catch (error) {
        console.log("Error:", error);
    }
};


const createBotMssg = (botInput, botWrap) => {
    botWrap.innerText = "";
    botWrap.innerHTML = `
    <img class="image-gemini" src="gemini-chatbot-logo.svg" alt="">
    <p class="mssg bot">${botInput}</p>`;

    botWrap.querySelector(".image-gemini").classList.remove("loading");
}

const getAns = async (data) => {
    const loadingMsg = document.createElement("div");
    loadingMsg.classList.add("bot-wrap");
    loadingMsg.innerHTML = `
    <img class="image-gemini" src="gemini-chatbot-logo.svg" alt="">
    <p class="mssg bot">Fetching data...</p>`;
    chat.appendChild(loadingMsg);

    loadingMsg.querySelector(".image-gemini").classList.add("loading");

    try {
        let botInput = await main(data);
        createBotMssg(botInput, loadingMsg);
    } catch (err) {
        console.log("Failed to load answer...", err);
    }
};

//displaying user text or uploaded file into the chat
const sendInput = (data) => {
    const userWrap = document.createElement("div");
    userWrap.classList.add("mssg", "user");

    if (data.message) {
        const textEl = document.createElement("p");
        textEl.innerText = data.message;
        userWrap.appendChild(textEl);
    }

    if (data.file) {
        if (data.file.type.startsWith("image/")) {
            const imgEl = document.createElement("img");
            imgEl.src = data.file.data;
            imgEl.classList.add("chat-image");
            imgEl.style.marginTop = "10px";
            userWrap.appendChild(imgEl);
        } else {
            const fileEl = document.createElement("p");
            fileEl.classList.add("bubble-text");
            fileEl.style.marginTop = "10px";
            fileEl.innerText = `📎 ${data.file.name}`;
            userWrap.appendChild(fileEl);
        }
    }

    chat.appendChild(userWrap);
    scrollToLast();
};


const sending = () => {
    let inputText = input.value;
    inputText = inputText.trim();

    if (inputText == "") return;

    initalPage.style.display = "none";
    // chat.style.display = "block";
    chat.classList.remove("dismiss");

    userData.message = inputText;

    //sending the user's query to the chat (displaying the user's message)
    sendInput(userData);
    //retrieving the bot's response
    getAns(userData);

    input.value = "";
    send.style.display = "none";
    userData.file = null;
    fileUploadWrapper.classList.remove("image-attached", "file-attached");
}

input.addEventListener("input", () => {
    if (input.value.trim() === "") {
        send.style.display = "none";
    } else {
        send.style.display = "block";
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    sending();
});

send.addEventListener("click", (e) => {
    sending();
})

themeBtn.addEventListener("click", () => {
    if (body.classList.contains("light")) {
        body.classList.remove("light");
        localStorage.setItem("theme", "dark");
    } else {
        body.classList.add("light");
        localStorage.setItem("theme", "light");
    }
    themeLogo.innerText = body.classList.contains("light") ? "dark_mode" : "sunny";
});

clearChat.addEventListener("click", () => {
    chat.innerHTML = "";
    chat.classList.add("dismiss");
    initalPage.style.display = "block";
});

fileInput.addEventListener("change", () => {

    const file = fileInput.files[0];
    if (!file) return;

    const isImage = file.type.startsWith("image/");
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = (e) => {
        console.log("File selected:", file.name);
        console.log("File type:", file.type);
        console.log("Base64 preview starts with:", e.target.result.substring(0, 50));
        userData.file = {
            name: file.name,
            type: file.type,
            data: e.target.result
        };
        fileInput.value = "";
        fileUploadWrapper.querySelector(".image-file").src = e.target.result;
        fileUploadWrapper.classList.add(isImage ? "image-attached" : "file-attached");
    };

});

document.querySelector(".close").addEventListener("click", () => {
    fileUploadWrapper.classList.remove("image-attached", "file-attached");
    input.innerText = "";
});

attach.addEventListener("click", () => fileInput.click());




