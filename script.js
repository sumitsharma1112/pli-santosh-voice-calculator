function startVoice(fieldId) {

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Use Google Chrome for voice recognition.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";

  recognition.onresult = function(event) {
    const text = event.results[0][0].transcript;
    document.getElementById(fieldId).value = text.replace(/[^0-9]/g,'');
  };

  recognition.start();
}

function calculate() {

  const sumAssured = document.getElementById("sumAssured").value;
  const age = document.getElementById("age").value;
  const term = document.getElementById("term").value;

  if (!sumAssured || !age || !term) {
    alert("Please fill all fields");
    return;
  }

  // Demo calculation
  const premium = Math.round(sumAssured / (term * 12));

  document.getElementById("result").innerText =
    "Estimated Monthly Premium: ₹" + premium;
}
