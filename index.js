var themeBtn = document.getElementById("themeBtn");
var body = document.getElementById("body");

function toggleTheme() {
    if (body.className == "bg-white") {
        body.className = "bg-dark";
        themeBtn.textContent = "Light Mode";
        themeBtn.className = "btn btn-light mt-3 fs-3";
        
    } else if(body.className == "bg-dark") {
        body.className = "bg-white";
        themeBtn.textContent = "Dark Mode";
        themeBtn.className = "btn btn-dark mt-3 fs-3";
    }
}