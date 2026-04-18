const cats = {
    persian: {
        name: "Persian Cat",
        desc: "Fluffy, calm, and loves relaxing.",
        img: "https://placekitten.com/300/200"
    },
    siamese: {
        name: "Siamese Cat",
        desc: "Talkative, social, and very intelligent.",
        img: "https://placekitten.com/301/200"
    },
    mainecoon: {
        name: "Maine Coon",
        desc: "Large, friendly, and has a bushy tail.",
        img: "https://placekitten.com/302/200"
    }
};

function showCat(type) {
    const cat = cats[type];
    document.getElementById("catName").textContent = cat.name;
    document.getElementById("catDescription").textContent = cat.desc;
    document.getElementById("catImage").src = cat.img;
}

function randomCat() {
    const keys = Object.keys(cats);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    showCat(randomKey);
}

// Search feature
document.getElementById("searchBox").addEventListener("input", function() {
    const value = this.value.toLowerCase();

    for (let key in cats) {
        if (cats[key].name.toLowerCase().includes(value)) {
            showCat(key);
            return;
        }
    }
});