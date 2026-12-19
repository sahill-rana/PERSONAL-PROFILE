function showGreeting() {
  var name = document.getElementById("visitorName").value;
  var message = document.getElementById("greetingMessage");

  if (name == "") {
    message.textContent = "Please type your name first.";
  } else {
    message.textContent = "Hello " + name + ", welcome to my website!";
  }
}

function sendMessage(event) {
  event.preventDefault();
  var name = document.getElementById("name").value;
  document.getElementById("formSuccess").textContent = "Thank you, " + name + "! We received your message.";
}
