const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(e){

e.preventDefault();

alert(
"🎉 Booking Successful!\n\nThank you for choosing Royal Stay Hotel.\nWe will contact you soon."
);

form.reset();

});

const buttons=document.querySelectorAll(".card button");

buttons.forEach(button=>{

button.onclick=()=>{

document.getElementById("booking").scrollIntoView({
behavior:"smooth"
});

};

});