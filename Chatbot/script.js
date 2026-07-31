const chatBtn = document.getElementById("chat-btn");
const chatContainer = document.getElementById("chat-container");
const closeBtn = document.getElementById("close-btn");
const chatBox = document.getElementById("chat-box");

chatBtn.onclick = () => {
    chatContainer.style.display = "block";
};

closeBtn.onclick = () => {
    chatContainer.style.display = "none";
};

document.getElementById("user-input").addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        sendMessage();
    }
});

function sendMessage(){

    let input = document.getElementById("user-input");
    let text = input.value.trim();

    if(text==="") return;

    let userMsg = document.createElement("div");
    userMsg.className="user-message";
    userMsg.innerHTML=text;
    chatBox.appendChild(userMsg);

    input.value="";

    setTimeout(()=>{
        botReply(text);
    },500);

    chatBox.scrollTop=chatBox.scrollHeight;
}

function botReply(message){

    message=message.toLowerCase();

    let reply="Sorry, I didn't understand. 😊";

    if(message.includes("hello") || message.includes("hi")){
        reply="Hello! Welcome to Oven Bliss Bakery 🍰";
    }

    else if(message.includes("cake")){
        reply="We offer Birthday Cakes, Wedding Cakes, Chocolate Cakes, Red Velvet, Black Forest and more.";
    }

    else if(message.includes("menu")){
        reply="Our menu includes Cakes, Cupcakes, Cookies, Brownies, Donuts and Pastries.";
    }

    else if(message.includes("price")){
        reply="Cake prices start from ₹500.";
    }

    else if(message.includes("order")){
        reply="Yes! You can place an order by calling us or visiting our bakery.";
    }

    else if(message.includes("timing")){
        reply="We are open every day from 9:00 AM to 9:00 PM.";
    }

    else if(message.includes("thank")){
        reply="You're welcome! 😊";
    }

    let botMsg=document.createElement("div");
    botMsg.className="bot-message";
    botMsg.innerHTML=reply;

    chatBox.appendChild(botMsg);

    chatBox.scrollTop=chatBox.scrollHeight;
}