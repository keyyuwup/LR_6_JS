// --- Частина 1: Логіка Вкладок ---
var tab; 
var tabContent; 

window.onload = function() {
    tabContent = document.getElementsByClassName('tabContent');
    tab = document.getElementsByClassName('tab');
    hideTabsContent(1); 
    generateBorderRadius();
};

function hideTabsContent(a) {
    for (var i = a; i < tabContent.length; i++) {
        tabContent[i].classList.remove('show');
        tabContent[i].classList.add('hide');
        tab[i].classList.remove('whiteborder');
    }
}

function showTabsContent(b) {
    if (tabContent[b].classList.contains('hide')) {
        hideTabsContent(0);
        tab[b].classList.add('whiteborder');
        tabContent[b].classList.remove('hide');
        tabContent[b].classList.add('show');
    }
}

document.getElementById('tabs').onclick = function(event) {
    var target = event.target;
    if (target.className == 'tab') {
        for (var i = 0; i < tab.length; i++) {
            if (target == tab[i]) {
                showTabsContent(i);
                break;
            }
        }
    }
}

// --- Частина 2: Логіка Генераторів ---

var cssOutput = document.getElementById('css-output');

// 1. GENERATOR: Border Radius
var rtl = document.getElementById('rtl');
var rtr = document.getElementById('rtr');
var rbr = document.getElementById('rbr');
var rbl = document.getElementById('rbl');
var blockPreview = document.getElementById('block-preview');

var radiusInputs = [rtl, rtr, rbr, rbl];

radiusInputs.forEach(function(input) {
    input.oninput = generateBorderRadius;
});

function generateBorderRadius() {
    document.getElementById('val_' + this.id).innerText = this.value;

    var tl = rtl.value;
    var tr = rtr.value;
    var br = rbr.value;
    var bl = rbl.value;

    document.getElementById('val_rtl').innerText = tl;
    document.getElementById('val_rtr').innerText = tr;
    document.getElementById('val_rbr').innerText = br;
    document.getElementById('val_rbl').innerText = bl;

    var styleValue = tl + "px " + tr + "px " + br + "px " + bl + "px";

    blockPreview.style.borderRadius = styleValue;

    cssOutput.value = "border-radius: " + styleValue + ";\n" + 
                      "-webkit-border-radius: " + styleValue + ";";
}

// 2. GENERATOR: Vertical Align (Варіант 20)
var vSelect = document.getElementById('vertical-select');
var vBox = document.getElementById('valign-box');

vSelect.onchange = function() {
    var val = this.value;
    vBox.style.verticalAlign = val;
    cssOutput.value = "vertical-align: " + val + ";";
};


// 3. GENERATOR: Visibility (Варіант 20)
var visInputs = document.getElementsByName('vis');
var visBox = document.getElementById('vis-box');

for(var i = 0; i < visInputs.length; i++) {
    visInputs[i].onchange = function() {
        var val = this.value;
        visBox.style.visibility = val;
        cssOutput.value = "visibility: " + val + ";";
    }
}