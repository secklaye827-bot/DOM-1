const plusBtns = document.querySelectorAll(".plus-btn");
const minusBtns = document.querySelectorAll(".minus-btn");
const deleteBtns = document.querySelectorAll(".delete-btn");

function updateTotal() {
    let total = 0;
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const price = parseFloat(card.querySelector(".unit-price").innerText);
        const quantity = parseInt(card.querySelector(".quantity").innerText);
        total += price * quantity;
    });

    document.getElementById("total-price").innerText = total + " $";
}

plusBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const quantity = btn.parentElement.querySelector(".quantity");
        quantity.innerText++;
        updateTotal();
    });
});

minusBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const quantity = btn.parentElement.querySelector(".quantity");
        if (quantity.innerText > 0) {
            quantity.innerText--;
            updateTotal();
    }
    });
});

deleteBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        btn.closest(".card").remove();
        updateTotal();
    });
});