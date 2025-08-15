let count = 0;

const increment = document.getElementById("incr");
const decrement = document.getElementById("decr");
const showCount = document.getElementById("showCount");

showCount.textContent = count;
showCount.style.color = "black";

function updatecolor(){
   if (count > 0) {
    showCount.style.color = "green";
} else if (count < 0) {
    showCount.style.color = "red";
} else {
    showCount.style.color = "black";
}

    
    }


increment.addEventListener("click", () => {
    count += 1;
    showCount.textContent = count;
    updatecolor();
});

decrement.addEventListener("click", () => {
        count -= 1;
        showCount.textContent = count;
        updatecolor();
});



