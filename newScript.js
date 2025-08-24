let serialNumber = document.querySelector(".serial-number");
let writeCode = document.getElementById("write-code");
let compileBtn = document.getElementById("compile-btn");
let showOutput = document.querySelector(".show-output");
let selectLang = document.getElementById("select-lang");

compileBtn.addEventListener("click", (e) => {
    showOutput.textContent="";
  reqSendToServer(e);
});

function reqSendToServer(event) {
  let languageID = getLangId(event);
  let codeText = writeCode.value;

  let DataTosend = {
    code: codeText,
    langId: languageID,
  };

  const request = new XMLHttpRequest();
  console.log("request: ", request);

  request.open("POST", "https://course.codequotient.com/api/executeCode", true);
  request.setRequestHeader("Content-Type", "application/json");

  //Send request to the server
  request.send(JSON.stringify(DataTosend));

  request.onload = function () {
    if (request.readyState === 4 && request.status === 200) {
      let response = JSON.parse(request.responseText);
      console.log("\nresponse: ", response);

      if (response.error) {
        showOutput.textContent = "Error: " + response.error;
      } else if (response.codeId) {
        let intervalId = setInterval(() => {
            let codeId = response.codeId;
          let result = new XMLHttpRequest();
          console.log("result: ", result);
          console.log("resposeText: ", result.responseText);
          result.open(
            "GET",
            `https://course.codequotient.com/api/codeResult/${codeId}`,
            true
          );
          result.setRequestHeader("Content-Type", "application/json");
          result.send();

          result.addEventListener("load", function () {
            if (result.readyState === 4 && result.status === 200) {
              const response = JSON.parse(result.responseText);
              if (response.data) {
                clearInterval(intervalId);
                let resultResponse = JSON.parse(response.data).output;
                showOutput.textContent = resultResponse;
              }
            }
          });
        }, 2000);
        // let intervalId = setInterval(() => {
        //     fetchResult(response.codeId);
        // },2000)
      } else {
        showOutput.textContent = "unknown response from the server";
      }
    }
  };
}


function getLangId() {
  let selectedLang = selectLang.value;
  let langID;
  if (selectedLang === "Python") {
    langID = 0;
  } else if (selectedLang === "Java Script") {
    langID = 4;
  } else if (selectedLang === "C") {
    langID = 7;
  } else if (selectedLang === "CPP") {
    langID = 77;
  } else if (selectedLang === "Java") {
    langID = 8;
  }
  return langID;
}








//no need of this function
// function fetchResult(codeId) {
//   console.log("Id: ", codeId);
//   let result = new XMLHttpRequest();
//   console.log("result: ", result);
//   console.log("resposeText: ", result.responseText);
//   result.open(
//     "GET",
//     `https://course.codequotient.com/api/codeResult/${codeId}`,
//     true
//   );

//   result.setRequestHeader("Content-Type", "application/json");
//   result.send();

//   result.addEventListener("load", function () {
//     if (result.readyState === 4 && result.status === 200) {
//       const response = JSON.parse(result.responseText);
//       if (response.data) {
//         clearInterval(intervalId);
//         let resultResponse = JSON.parse(response.data).output;
//         showOutput.textContent = resultResponse;
//       }
//     }
//   });
// }

// Set up a function to handle the state changes
//  request.onreadystatechange = function() {
//     if (request.readyState === 1) {
//         console.log("Request has been initialized");
//     }
//     if (request.readyState === 2) {
//         console.log("Request has been sent.Header is received");
//     }
//     if (request.readyState === 4) {  //means done
//         if (request.status === 200) {
//             console.log("Request completed successfully. Response:", request.responseText);
//         } else {
//             console.log("Request completed but encountered an error. Status:", request.status);
//         }
//     }
// };