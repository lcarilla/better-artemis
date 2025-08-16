(function() {
    const newText = "Arschtemis";
    const imageUrl = "https://aet.cit.tum.de/people/krusche/portrait_hu13441570491274721867.jpg"; // Replace with your image URL

    const replaceText = () => {
        setTimeout(() => {
            const targetDiv = document.querySelector('.navbar-title');
            if (targetDiv) {
                targetDiv.textContent = newText;
            }
        }, 500);
    };

    const spawnImage = () => {
        const img = document.createElement("img");
        img.src = imageUrl;
        img.style.position = "fixed";
        img.style.width = "150px";
        img.style.zIndex = "9999";

        // Random position
        const maxX = window.innerWidth - 150;
        const maxY = window.innerHeight - 150;
        const x = Math.floor(Math.random() * maxX);
        const y = Math.floor(Math.random() * maxY);

        img.style.left = `${x}px`;
        img.style.top = `${y}px`;

        document.body.appendChild(img);

        // Remove after 10 seconds
        setTimeout(() => {
            img.remove();
        }, 3000);

        // Schedule next spawn
        let kruscheTime = (60 + Math.random() * 60);
        console.log("next krusche: "+ kruscheTime)
        setTimeout(spawnImage, kruscheTime * 1000);
    };

    // Wait until the DOM is fully loaded
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            replaceText();
            let kruscheTime = (60 + Math.random() * 60);
            console.log("next krusche: "+ kruscheTime)
            setTimeout(spawnImage, kruscheTime * 1000);
        });
    } else {
        replaceText();
        let kruscheTime = (60 + Math.random() * 60);
        console.log("next krusche: "+ kruscheTime)
        setTimeout(spawnImage, kruscheTime * 1000);
    }
})();
