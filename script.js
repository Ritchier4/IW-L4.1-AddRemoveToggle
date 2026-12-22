const heading = document.querySelector("#heading");

const changeColor = () => {
    heading.classList.add("blue-text");
    heading.classList.remove("has-text-centered");
}

heading.addEventListener("click", changeColor);