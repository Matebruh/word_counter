window.onload = function() {
    countent()
};

function countent() {
    setInterval(function() { 
        let input_text = document.getElementById("input").value.replace(/ +/g, " ");
        document.getElementById("p2").innerHTML = "Character Count: " + input_text.length;
        document.getElementById("p1").innerHTML = "Word Count: " + (input_text.split(" ").length - 1);
    }, 100);
}