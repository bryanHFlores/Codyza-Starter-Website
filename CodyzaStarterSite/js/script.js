const modeButton = document.getElementById("mode-buttonID");
const menuButton = document.getElementById("menu-toggleID");
const navLinks = document.querySelector(".nav-links");

modeButton.addEventListener("click", function(){
    /*
    This function serves as a toggle for dark mode
    changes the buttons text state between light and dark mode
    */
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        modeButton.textContent = "Light Mode";
    }else{
        modeButton.textContent = "Dark Mode";
    }
});

//for the hamburger menu that appears on mobile
menuButton.addEventListener("click",function(){
    /*
    This function brings the navlinks when clicked and
    changes the hamburger icon to an X and vice versa
    when opened or closed.
    */
    if(navLinks.classList.toggle("show")){
        menuButton.textContent = "X";
        menuButton.classList.add("close");
    }else{
        menuButton.textContent = "☰"
        menuButton.classList.remove("close")
    }
});
