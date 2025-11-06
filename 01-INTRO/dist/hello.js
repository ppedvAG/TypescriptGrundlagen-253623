console.log("Hello Typescript");
document.addEventListener("DOMContentLoaded", () => {
    const div = document.getElementById("body");
    if (!div)
        return;
    div.innerHTML = "Let's count:<br/>";
    for (let i = 1; i <= 20; i++) {
        div.innerHTML += `${i}, `;
    }
});
//# sourceMappingURL=hello.js.map