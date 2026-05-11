class Drawing {
    constructor(name, format) {
        this.name = name;
        this.format = format;
    }
    fullpath() { return `${this.name}.${this.format}`; }
}

async function loadPortfolio() {
    try {
        const response = await fetch(path);
        const json = await response.json();
        
        const names = json["main.portfolio"]["drawings"];
        const formats = json["main.portfolio"]["formats"];
        
        let drawings = [];

        for (const name of names) {
            const format = await checkimgwt_format(formats, name);
            drawings.push(new Drawing(name, format));
        }
        return drawings;
    } catch (err) {}
}

async function checkimgwt_format(formats, imgName) {
    for (const ext of formats) {
        const exists = await testImage(`images/drawings/${imgName}.${ext}`);
        if (exists) return ext;
    }
    return formats[0] || "";
}

function testImage(src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = src;
    });
}
async function init() {
    drawings = await loadPortfolio(); if (drawings && drawings.length > 0) {
        

        const anim = document.querySelector("#image_maininfo").animate(
        [
            { opacity: 0 },
            { opacity: 1 }
        ],
        { duration: 1000 }
        );

        load_image();
    }
}

function load_image() {
    const d = $("#image_maininfo");
    d.attr('src', `images/drawings/${drawings[index].fullpath()}`);
    d.attr('style', `
       width: 600px; 
    `);
}

/// MAIN

let drawings = [];
let index = 0;
init();

$("#to_left").on("click", () => {
    index--; if (index < 0) index = drawings.length - 1;
    console.log(index);
    load_image();
});
$("#to_right").on("click", () => {
    index++; if (index >= drawings.length) index = 0
    console.log(index);
    load_image();
});

setInterval(() => {
    offset += 1;
    const pos = offset % imgSize;
    l1.style.backgroundPosition = `${pos}px ${pos}px`;
    l2.style.backgroundPosition = `${-pos}px ${-pos}px`;
}, 16);

$("#btn_back").on("click", () => {
    window.location.href = 'index.html';
});
