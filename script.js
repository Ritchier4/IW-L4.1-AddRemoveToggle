//HEADING

const heading = document.querySelector("#heading");

const changeBlue = (element) => {
    element.target.classList.add("blue-text");
    console.log(element);
}

console.log(heading);

heading.addEventListener("click", changeBlue(heading));

//SUBHEADING

const subheading = document.querySelector("#subheading");

console.log(subheading);

// const changeSubheading = () => {
//     subheading.classList.add("blue-text");
// }

subheading.addEventListener("click", changeBlue(heading));

//REPLY BUTTON

const replyButton = document.querySelector("#reply-button");
const replyMessage = document.querySelector("#reply-message");

const hidden = () => {
    
    if(e.target.classList.contains("hidden")) {
        replyMessage.classList.add("hidden");
    }
    else {
        replyMessage.classList.remove("hidden");
    }

}

const unhide = () => {
    replyMessage.classList.add("hidden");
}

replyButton.addEventListener("click", removeHidden);

console.log(replyMessage.classList);
console.log(replyButton.classList);