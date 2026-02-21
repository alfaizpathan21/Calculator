  
    function insert(num) {
      document.getElementById("screen").value += num;
    }

    function clr() {
      document.getElementById("screen").value = "";
    }

    function delChar() {
      let currentValue = document.getElementById("screen").value;
      document.getElementById("screen").value = currentValue.slice(0, -1);
    }

    function calcu() {
      let expression = document.getElementById("screen").value;
      try {
        let result = eval(expression);
        document.getElementById("screen").value = result;
      } catch (error) {
        document.getElementById("screen").value = "Error";
      }
    }

    function toggleFunctions() {
      var x = document.getElementById("hidden");
      if (x.style.display === "none" || x.style.display === "") {
        x.style.display = "block";
      } else {
        x.style.display = "none";
      }
    }
 