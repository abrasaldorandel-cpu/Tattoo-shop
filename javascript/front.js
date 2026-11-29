const nicknameForm = document.querySelector("#nickname-form");
const nicknameInput = document.querySelector("#nickname");
const saveMessage = document.querySelector("#save-message");
const nicknameStorageKey = "nickname";
const avatarOptions = document.querySelectorAll('input[name="avatar"]');
const avatarMessage = document.querySelector("#avatar-message");
const avatarStorageKey = "avatar";

if (
  nicknameForm instanceof HTMLFormElement &&
  nicknameInput instanceof HTMLInputElement &&
  saveMessage instanceof HTMLElement
) {
  try {
    const savedNickname = localStorage.getItem(nicknameStorageKey);
    if (savedNickname) {
      nicknameInput.value = savedNickname;
    }
  } catch (error) {
    saveMessage.textContent = "Saved details aren't available in this browser.";
    console.error("Could not read nickname from local storage:", error);
  }

  nicknameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nickname = nicknameInput.value.trim();

    if (!nickname) {
      saveMessage.textContent = "Add a nickname before saving.";
      nicknameInput.focus();
      return;
    }

    try {
      localStorage.setItem(nicknameStorageKey, nickname);
      saveMessage.textContent = `You're all set, ${nickname}! We'll remember you on the main page.`;
    } catch (error) {
      saveMessage.textContent = "Sorry, your nickname couldn't be saved in this browser.";
      console.error("Could not save nickname to local storage:", error);
    }
  });
}

if (avatarMessage instanceof HTMLElement) {
  try {
    const savedAvatar = localStorage.getItem(avatarStorageKey);
    avatarOptions.forEach((option) => {
      if (option instanceof HTMLInputElement && option.value === savedAvatar) {
        option.checked = true;
      }
    });
  } catch (error) {
    avatarMessage.textContent = "Saved avatars aren't available in this browser.";
    console.error("Could not read avatar from local storage:", error);
  }

  avatarOptions.forEach((option) => {
    if (option instanceof HTMLInputElement) {
      option.addEventListener("change", () => {
        try {
          localStorage.setItem(avatarStorageKey, option.value);
          avatarMessage.textContent = "Avatar saved! You'll see it in the main lobby.";
        } catch (error) {
          avatarMessage.textContent = "Sorry, your avatar couldn't be saved in this browser.";
          console.error("Could not save avatar to local storage:", error);
        }
      });
    }
  });
}