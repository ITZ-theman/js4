
var matn = prompt("Matn yozing:");
var harf = prompt("Qaysi harfni sanaymiz?");

var sanoq = 0;

for (var i = 0; i < matn.length; i++) {
    if (matn[i] == harf) {
        sanoq++;
    }
}

alert(`${sanoq}ta ${harf} harfi bor`);