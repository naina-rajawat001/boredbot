let activity = document.getElementById("activity-name");
let button = document.querySelector("button")


let url = "https://apis.scrimba.com/bored/api/activity";




button.onclick = () => {
fetch(url)
    .then(async res => await res.json())
    .then(res => res.activity)
    .then((msg) => {
        document.querySelector("p").innerText = msg
        document.querySelector("main").classList.add("fun")
        document.querySelector("h1").innerText = "🦾 HappyBot🦿"  
        })
    .catch(err => err)
}




