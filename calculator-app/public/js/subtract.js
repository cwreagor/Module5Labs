   let num1 = 2;
    let num2 = 4;
    fetch(`/calculator/subtract?num1=${num1}&num2=${num2}`)
      .then((response) => response.json())
      .then((data) => {
        document.getElementById("result").innerHTML = data.result;
      });