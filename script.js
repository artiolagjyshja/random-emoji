const btnEm = document.querySelector(".btn");
const emojiNameDisplay = document.querySelector(".emoji-name");

const emoji = [];

const getEmoji = async () => {
    const res = await fetch("https://emoji-api.com/emojis?access_key=773b58f681fb786fafdb8392e8b8a75ddc177fd1");
    const data = await res.json();

    for (let i=0; i<data.length; i++) {
        emoji.push({
            emojiName: data[i].character,
            emojiCode: data[i].unicodeName,
        });
    }
}
getEmoji();

btnEm.addEventListener("click", () => {
    const randomEmoji = Math.floor(Math.random() * emoji.length);
    btnEm.innerText = emoji[randomEmoji].emojiName;
    emojiNameDisplay.innerText = emoji[randomEmoji].emojiCode;
});