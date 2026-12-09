var motto = document.getElementById("motto");
motto.innerHTML = "Learning <strong>JS</strong> <h3>is fun!</h3>";

/*motto.style.color = "blue";

motto.onclick = function() {
    console.warn("You clicked on the motto!");

    motto.style.color = "blue";
}

motto.onclick = function() {
    var h2 = document.getElementsByTagName("h3");
    h2[0].style.color = "green";
} */

motto.addEventListener("click", function() {
    console.info("You clicked on the motto!");
    motto.style.color = "blue";
})  


motto.addEventListener("click", function() {
    var h2 = document.getElementsByTagName("h2");
    h2[0].style.color = "green";
})