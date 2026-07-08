// Smooth scrolling for menu links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});


// Appointment Form Handling
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = form.querySelector("input[name='name']")?.value;
        let email = form.querySelector("input[name='email']")?.value;
        let date = form.querySelector("input[name='date']")?.value;

        if (!name || !email || !date) {
            alert("❌ Please fill all fields!");
            return;
        }

        alert("✅ Appointment Booked Successfully!");

        form.reset();
    });
}


// Button click effect (optional)
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        console.log("Button clicked!");
    });
});