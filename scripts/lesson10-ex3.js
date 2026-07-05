// 10f Modified: Function that handles mutually exclusive toggles
function setupToggleButton(selector) {
  const buttonElement = document.querySelector(selector);

  buttonElement.addEventListener("click", () => {
    // 1. If the clicked button is already ON, turn it OFF
    if (buttonElement.classList.contains("is-toggled")) {
      buttonElement.classList.remove("is-toggled");
    } else {
      // 2. Look for ANY button that is currently turned ON
      const currentToggledButton = document.querySelector(
        ".toggle-button.is-toggled",
      );

      // 3. If an active button is found, turn it OFF first
      if (currentToggledButton) {
        currentToggledButton.classList.remove("is-toggled");
      }

      // 4. Finally, turn the clicked button ON
      buttonElement.classList.add("is-toggled");
    }
  });
}

// Initialize the logic for the buttons
setupToggleButton(".js-gaming-button");
setupToggleButton(".js-music-button");
setupToggleButton(".js-tech-button");
