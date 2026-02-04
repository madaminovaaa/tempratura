function convert() {
    let value = parseFloat(document.getElementById("value").value);
    let scale = document.getElementById("scale").value;

    let c, f, k;

    if (isNaN(value)) return;

    
    if (scale === "c") {
        c = value;
        k = c + 273.15;
        f = (c * 9/5) + 32;
    } 
    else if (scale === "f") {
        f = value;
        c = (f - 32) * 5/9;
        k = c + 273.15;
    } 
    else if (scale === "k") {
        k = value;
        c = k - 273.15;
        f = (c * 9/5) + 32;
    }
    if (k < 0) {
        document.getElementById("celsius").innerText = "Bunday o‘lchov mavjud emas";
        document.getElementById("fahrenheit").innerText = "";
        document.getElementById("kelvin").innerText = "";
        return;
    }
    document.getElementById("celsius").innerText = c.toFixed(2) + " °C";
    document.getElementById("fahrenheit").innerText = f.toFixed(2) + " °F";
    document.getElementById("kelvin").innerText = k.toFixed(2) + " K";
}