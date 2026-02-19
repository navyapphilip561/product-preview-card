<script>
    // 1. Create a variable to store the number
    let count = 3;

    function reduceStock() {
        // 2. Only reduce if the count is greater than 0
        if (count > 0) {
            count = count - 1; // Reduce by 1
            
            // 3. Update the text on the screen
            document.getElementById("stock-count").innerText = count;
        } else {
            alert("Out of stock!");
        }
    }

</script>
