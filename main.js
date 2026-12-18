const loginForm = document.querySelector("#loginForm");

const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const errorModal = document.querySelector("#errorModal");
const closeModalButton = document.querySelector("#closeModal");


const sidebar = document.querySelector("#sidebar");
const toggleButton = document.querySelector("#toggleButton");



function hideModal() {
    if (errorModal) {
        errorModal.style.display = "none";
    }
}


function showModal() {
    if (errorModal) {
        errorModal.style.display = "flex";
    }
}


if (closeModalButton) {
    closeModalButton.addEventListener("click", hideModal);
}


if (errorModal) {
    errorModal.addEventListener("click", function(event) {
        if (event.target === errorModal) {
            hideModal();
        }
    });
}


hideModal();



if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        
        event.preventDefault();

        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        
        if (username === "" || password === "") {
            showModal();
            return;
        }

        

        
        const correctUsername = " ";
        const correctPassword = " ";

        
        if (
            username === correctUsername &&
            password === correctPassword
        ) {

            
            alert("Login successful! Welcome to MobiWash.");

            
            window.location.href = "index.html";

        } else {

            
            showModal();

        }

    });

}




if (toggleButton && sidebar) {

    toggleButton.addEventListener("click", function() {

        
        sidebar.classList.toggle("expanded");

        
        const isExpanded = sidebar.classList.contains("expanded");

    
        toggleButton.style.transform = isExpanded
            ? "rotate(90deg)"
            : "rotate(0deg)";

        
        sidebar.style.width = isExpanded ? "272px" : "50px";

        

        const sidebarLinks = sidebar.querySelectorAll("a");

        sidebarLinks.forEach(function(link) {

            link.style.opacity = isExpanded ? "1" : "0";

            link.style.pointerEvents = isExpanded
                ? "auto"
                : "none";

        });

    });

} 'h '