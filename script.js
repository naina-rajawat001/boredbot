let activity = document.getElementById("activity-name");
let button = document.querySelector("button")


let url = "https://apis.scrimba.com/bored/api/activity";





button.onclick = () => {
fetch(url)
    .then(async res => await res.json())
    .then(res => res.activity)
    .then(msg => {
        document.querySelector("h4").innerText = msg})
    .catch(err => err)
}




