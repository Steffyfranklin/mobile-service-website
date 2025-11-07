function toggleMode() {
  document.body.classList.toggle("dark");
}

// Recharge Form Alert
document.getElementById('rechargeForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert("Recharge Successful! 💳");
  this.reset();
});

// Appointment Form Alert
document.getElementById('appointmentForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert("Appointment Booked Successfully! 📅");
  this.reset();
});
