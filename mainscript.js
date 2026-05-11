const l1 = document.getElementById("layer-1");
const l2 = document.getElementById("layer-2");

let offset = 0; const imgSize = 128;
setInterval(() => {
    offset += 1;
    const pos = offset % imgSize;
    l1.style.backgroundPosition = `${pos}px ${pos}px`;
    l2.style.backgroundPosition = `${-pos}px ${-pos}px`;
}, 16);
setInterval(() => { l1.style.opacity = 75 + Math.sin(offset / 16.) * 15 + "%"; }, 16);

jQuery(document).ready(function () {
    const str = "ElectroPea";
    const container = document.getElementById("title-div");

    for (const letter of str) {
        const span = document.createElement("span");
        span.textContent = letter; span.classList.add("title");

        span.style.display = "inline-block";
        container.appendChild(span);
    };
});

const letters = document.getElementsByClassName("title");
setInterval(() => {
    var i = 0;
    for (const letter of letters) {
        i++;
        letter.style.marginLeft = Math.sin(offset / 16 + i / 2) * 4 + "px";
        letter.style.marginRight = 0 - Math.sin(offset / 16 + i / 2) * 4 + "px";
    }
}, 16);

var d = 17; var m = 9; var y = 2009;
var t = new Date(); var a = (t.getFullYear() - y - ((t.getMonth() - --m || t.getDate() - d) < 0));
const text = a + " y.o. ( 17.09.2009 )";
if (t.getDate() === 17 && t.getMonth() === 8) text += " - Today is my birthday!! :D";
$("#text-info-hb").text(text);

const divsnetwrks = document.getElementById("snetwrks");
let json_load = {};
// LOADING PROFILE
const path = "info_load_async.json";
let request = new XMLHttpRequest();
request.open("GET", path, true); request.responseType = "json";
request.onreadystatechange = function () {
    if (request.readyState === 4 && request.status === 200) {
        json_load = request.response;
        const JSON_S = json_load["main.information"]["social"];

        JSON_S.forEach((socialItem, index) => {
            const div1 = document.createElement("button");
            div1.textContent = socialItem[0];
            div1.id = `btn-snetwork-${index}`;
            div1.classList.add("btn_class", "outline-text-thick");
            div1.style.color = socialItem[2][0];

            div1.addEventListener("mouseover", () => {
                div1.style.color = socialItem[2][1];
            });
            div1.addEventListener("mouseleave", () => {
                div1.style.color = socialItem[2][0];
            });

            // Клик: выводим ссылку/ник [1]
            div1.addEventListener("click", () => {
                alert("Profile: " + socialItem[1]);
            });

            divsnetwrks.appendChild(div1);
        });
    }
}
request.send();

$("#btn_drawings").on("click", () => {
    window.location.href = 'index_drawings.html';
});
