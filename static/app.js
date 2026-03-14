async function sendMessage(){

const prompt = document.getElementById("prompt").value
const chatBox = document.getElementById("chat-box")

chatBox.innerHTML += `<div class="user">${prompt}</div>`

document.getElementById("prompt").value=""

const response = await fetch("/chat",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({prompt:prompt})
})

const data = await response.json()

chatBox.innerHTML += `<div class="bot">${data.response}</div>`

chatBox.scrollTop = chatBox.scrollHeight

}