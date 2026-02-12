// NAVBAR TOGGLE
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){
    menuBtn.addEventListener("click", function(){
        navLinks.classList.toggle("active");
    });
}
function login(){
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234"){
        localStorage.setItem("loggedIn", "true");
        alert("Login Successful");
        window.location.href = "index.html";
    } else {
        alert("Wrong Details");
    }
}
// GET CART FROM LOCALSTORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ADD TO CART (for all product pages)
document.querySelectorAll(".cart").forEach(button => {
    button.addEventListener("click", function() {

        const card = this.closest(".product-card");
        const name = card.querySelector("h4").innerText;
        let priceText = card.querySelector("p").innerText;

        // Remove Rs, commas and extra dots
        priceText = priceText.replace(/Rs\.?/g, "")
                             .replace(/,/g, "")
                             .replace(/\./g, "")
                             .trim();

        const price = parseInt(priceText);

        const product = {
            name: name,
            price: price
        };

        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));

        alert(name + " added to cart 🛒");
    });
});