
function getBathValue() {
  var uiBathrooms = document.getElementsByName("uiBathrooms");
  for (var i = 0; i < uiBathrooms.length; i++) {
    if (uiBathrooms[i].checked) {
      return parseInt(uiBathrooms[i].value);
    }
  }
  return -1; // Invalid Value
}

function getBHKValue() {
  var uiBHK = document.getElementsByName("uiBHK");
  for (var i = 0; i < uiBHK.length; i++) {
    if (uiBHK[i].checked) {
      return parseInt(uiBHK[i].value);
    }
  }
  return -1; // Invalid Value
}

function onClickedEstimatePrice() {
  console.log("Estimate price button clicked");
  var sqft = document.getElementById("uiSqft");
  var bhk = getBHKValue();
  var bathrooms = getBathValue();
  var location = document.getElementById("uiLocations");
  var estPrice = document.getElementById("uiEstimatedPrice");
  var resultText = document.querySelector("#uiEstimatedPrice .result-text");

  // var url = "http://127.0.0.1:5000/predict_home_price";
  var url = "/api/predict_home_price";

  $.post(url, {
      total_sqft: parseFloat(sqft.value),
      bhk: bhk,
      bath: bathrooms,
      location: location.value
  }, function(data, status) {
      console.log(data.estimated_price);
      resultText.textContent = data.estimated_price.toString() + " Lakh";
      estPrice.classList.add("show");
      console.log(status);
  });
}

function onPageLoad() {
  console.log("document loaded");
  // var url = "http://127.0.0.1:5000/get_location_names";
  var url = "/api/get_location_names";
  $.get(url, function(data, status) {
      console.log("got response for get_location_names request");
      if (status === 'success' && data.locations.length > 0) {
          var uiLocations = document.getElementById("uiLocations");
          $('#uiLocations').empty();
          for (var i = 0; i < data.locations.length; i++) {
              var opt = new Option(data.locations[i]);
              $('#uiLocations').append(opt);
          }
      } else {
          console.error("Failed to fetch location data");
      }
  });
}

window.onload = onPageLoad;
