document.getElementById("surveyForm").addEventListener("submit", function(e){
  e.preventDefault();

  let answer = document.querySelector("input[name='answer']:checked").value;

  let data = JSON.parse(localStorage.getItem("surveyData")) || [];
  data.push(answer);

  localStorage.setItem("surveyData", JSON.stringify(data));

  alert("Thank you for your response!");
  this.reset();
});