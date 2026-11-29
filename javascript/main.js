const avatarFiles = new Set([
  "robot.jpg",
  "pig.jpg",
  "pig2.jpg",
  "horse.jpg",
  "dragon.jpg",
  "dog.jpg",
  "cat.jpg",
]);
const profileMessage = document.querySelector("#profile-name");
const headerUsername = document.querySelector("#header-username");
const welcomeName = document.querySelector("#welcome-name");
const avatarImages = document.querySelectorAll("#profile-avatar, #header-avatar");
const themeSetting = document.querySelector("#theme-setting");
const textSizeSetting = document.querySelector("#text-size-setting");
const textSizeValue = document.querySelector("#text-size-value");
const motionSetting = document.querySelector("#motion-setting");
const settingsMessage = document.querySelector("#settings-message");
const partCards = document.querySelectorAll(".part-card");
const categoryMessage = document.querySelector("#category-message");
const tattooGallery = document.querySelector("#tattoo-gallery");
const tattooGalleryTitle = document.querySelector("#tattoo-gallery-title");
const tattooImageGrid = document.querySelector("#tattoo-image-grid");
const imageViewer = document.querySelector("#image-viewer");
const imageViewerImage = document.querySelector("#image-viewer-image");
const imageViewerCaption = document.querySelector("#image-viewer-caption");
const imageViewerClose = document.querySelector("#image-viewer-close");
const lobbyMusic = document.querySelector("#lobby-music");
const musicToggle = document.querySelector("#music-toggle");
const musicVolume = document.querySelector("#music-volume");
const musicVolumeValue = document.querySelector("#music-volume-value");
const musicMessage = document.querySelector("#music-message");
const cartMenu = document.querySelector("#cart-menu");
const cartCount = document.querySelector("#cart-count");
const cartItemsList = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartTotal = document.querySelector("#cart-total");
const cartMessage = document.querySelector("#cart-message");
const checkoutButton = document.querySelector("#checkout-button");
const settingsStorageKey = "tattoShopSettings";
const cartStorageKey = "tattoShopCart";
const tattooDesigns = {
  Head: [],
  Back: [
    { id: "back1", folder: "back", file: "back1.jpg", label: "Back design 1", price: 45 },
    { id: "back2", folder: "back", file: "back2.jpg", label: "Back design 2", price: 55 },
    { id: "back3", folder: "back", file: "back3.jpg", label: "Back design 3", price: 50 },
  ],
  Torso: [
    { id: "torso1", folder: "torso", file: "torso1.jpg", label: "Torso design 1", price: 35 },
    { id: "torso2", folder: "torso", file: "torso2.jpg", label: "Torso design 2", price: 40 },
  ],
  Hands: [
    { id: "hand1", folder: "hand", file: "hand1.jpg", label: "Hand design 1", price: 20 },
    { id: "hand2", folder: "hand", file: "hand2.jpg", label: "Hand design 2", price: 22 },
    { id: "hand3", folder: "hand", file: "hand3.jpg", label: "Hand design 3", price: 25 },
  ],
  "Lower parts": [
    { id: "foot1", folder: "lower%20parts", file: "foot1.jpg", label: "Lower-body design 1", price: 30 },
    { id: "foot2", folder: "lower%20parts", file: "foot2.jpg", label: "Lower-body design 2", price: 35 },
  ],
};
const products = new Map(
  Object.values(tattooDesigns)
    .flat()
    .map((design) => [design.id, design]),
);
const cart = new Map();
const formatPrice = (price) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
}).format(price);

function showProfile() {
  try {
    const savedNickname = localStorage.getItem("nickname");
    const nickname = savedNickname && savedNickname.trim() ? savedNickname.trim() : "Guest";
    const savedAvatar = localStorage.getItem("avatar");
    const avatarFile = avatarFiles.has(savedAvatar) ? savedAvatar : "robot.jpg";

    [profileMessage, headerUsername, welcomeName].forEach((element) => {
      if (element instanceof HTMLElement) {
        element.textContent = nickname;
      }
    });

    avatarImages.forEach((image) => {
      if (image instanceof HTMLImageElement) {
        image.src = `../images/avatar/${avatarFile}`;
        image.alt = `${nickname}'s avatar`;
      }
    });
  } catch (error) {
    if (profileMessage instanceof HTMLElement) {
      profileMessage.textContent = "Guest";
    }
    if (settingsMessage instanceof HTMLElement) {
      settingsMessage.textContent = "Your saved profile couldn't be loaded.";
    }
    console.error("Could not load the saved TAtto shop profile:", error);
  }
}

function applySettings() {
  if (
    !(themeSetting instanceof HTMLSelectElement) ||
    !(textSizeSetting instanceof HTMLInputElement) ||
    !(motionSetting instanceof HTMLInputElement)
  ) {
    return;
  }

  document.documentElement.dataset.theme = themeSetting.value;
  document.documentElement.style.setProperty(
    "--font-scale",
    String(Number(textSizeSetting.value) / 100),
  );
  document.documentElement.classList.toggle("reduce-motion", motionSetting.checked);

  if (textSizeValue instanceof HTMLOutputElement) {
    textSizeValue.value = `${textSizeSetting.value}%`;
  }
}

function saveSettings() {
  if (
    !(themeSetting instanceof HTMLSelectElement) ||
    !(textSizeSetting instanceof HTMLInputElement) ||
    !(motionSetting instanceof HTMLInputElement)
  ) {
    return;
  }

  applySettings();

  try {
    const settings = {
      theme: themeSetting.value,
      textSize: textSizeSetting.value,
      reduceMotion: motionSetting.checked,
    };
    localStorage.setItem(settingsStorageKey, JSON.stringify(settings));
    if (settingsMessage instanceof HTMLElement) {
      settingsMessage.textContent = "Your preferences are saved.";
    }
  } catch (error) {
    if (settingsMessage instanceof HTMLElement) {
      settingsMessage.textContent = "Your preferences couldn't be saved.";
    }
    console.error("Could not save TAtto shop preferences:", error);
  }
}

function loadSettings() {
  if (
    !(themeSetting instanceof HTMLSelectElement) ||
    !(textSizeSetting instanceof HTMLInputElement) ||
    !(motionSetting instanceof HTMLInputElement)
  ) {
    return;
  }

  try {
    const savedSettings = localStorage.getItem(settingsStorageKey);
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      if (settings.theme === "light" || settings.theme === "dark") {
        themeSetting.value = settings.theme;
      }
      const textSize = Number(settings.textSize);
      if (Number.isFinite(textSize) && textSize >= 90 && textSize <= 120) {
        textSizeSetting.value = String(textSize);
      }
      if (typeof settings.reduceMotion === "boolean") {
        motionSetting.checked = settings.reduceMotion;
      }
    }
  } catch (error) {
    if (settingsMessage instanceof HTMLElement) {
      settingsMessage.textContent = "Saved preferences couldn't be loaded.";
    }
    console.error("Could not load TAtto shop preferences:", error);
  }

  applySettings();
}

function saveCart() {
  try {
    const savedItems = Array.from(cart, ([id, quantity]) => ({ id, quantity }));
    localStorage.setItem(cartStorageKey, JSON.stringify(savedItems));
    return true;
  } catch (error) {
    console.error("Could not save TAtto shop cart:", error);
    return false;
  }
}

function renderCart() {
  if (
    !(cartCount instanceof HTMLElement) ||
    !(cartItemsList instanceof HTMLUListElement) ||
    !(cartEmpty instanceof HTMLElement) ||
    !(cartTotal instanceof HTMLElement)
  ) {
    return;
  }

  cartItemsList.replaceChildren();
  let itemCount = 0;
  let total = 0;

  cart.forEach((quantity, id) => {
    const product = products.get(id);
    if (!product) {
      return;
    }

    itemCount += quantity;
    total += product.price * quantity;

    const row = document.createElement("li");
    row.className = "cart-item";
    const name = document.createElement("span");
    name.className = "cart-item-name";
    name.textContent = `${product.label} × ${quantity}`;
    const price = document.createElement("span");
    price.className = "cart-item-price";
    price.textContent = formatPrice(product.price * quantity);
    const removeButton = document.createElement("button");
    removeButton.className = "cart-remove";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove one ${product.label} from cart`);
    removeButton.addEventListener("click", () => {
      const currentQuantity = cart.get(id) || 0;
      if (currentQuantity <= 1) {
        cart.delete(id);
      } else {
        cart.set(id, currentQuantity - 1);
      }
      saveCart();
      renderCart();
      if (cartMessage instanceof HTMLElement) {
        cartMessage.textContent = `${product.label} removed from your cart.`;
      }
    });
    row.append(name, price, removeButton);
    cartItemsList.append(row);
  });

  cartCount.textContent = String(itemCount);
  cartTotal.textContent = formatPrice(total);
  cartEmpty.hidden = itemCount > 0;
}

function loadCart() {
  try {
    const savedItems = localStorage.getItem(cartStorageKey);
    if (savedItems) {
      const parsedItems = JSON.parse(savedItems);
      if (!Array.isArray(parsedItems)) {
        throw new TypeError("Saved cart data must be a list.");
      }
      parsedItems.forEach((item) => {
        if (
          item &&
          typeof item.id === "string" &&
          products.has(item.id) &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0
        ) {
          cart.set(item.id, item.quantity);
        }
      });
    }
  } catch (error) {
    if (cartMessage instanceof HTMLElement) {
      cartMessage.textContent = "Your saved cart couldn't be loaded.";
    }
    console.error("Could not load TAtto shop cart:", error);
  }

  renderCart();
}

function addToCart(id, buyingNow) {
  const product = products.get(id);
  if (!product) {
    return;
  }

  cart.set(id, (cart.get(id) || 0) + 1);
  const saved = saveCart();
  renderCart();

  if (cartMessage instanceof HTMLElement) {
    cartMessage.textContent = buyingNow
      ? "Checkout isn't connected yet. No payment has been taken."
      : saved
        ? `${product.label} added to your cart!`
        : "Added for this visit, but your cart couldn't be saved.";
  }
  if (buyingNow && cartMenu instanceof HTMLDetailsElement) {
    cartMenu.open = true;
  }
}

showProfile();
loadSettings();
loadCart();

if (themeSetting instanceof HTMLSelectElement) {
  themeSetting.addEventListener("change", saveSettings);
}
if (textSizeSetting instanceof HTMLInputElement) {
  textSizeSetting.addEventListener("input", saveSettings);
}
if (motionSetting instanceof HTMLInputElement) {
  motionSetting.addEventListener("change", saveSettings);
}

partCards.forEach((card) => {
  if (card instanceof HTMLButtonElement) {
    card.addEventListener("click", () => {
      partCards.forEach((partCard) => {
        partCard.classList.toggle("is-selected", partCard === card);
      });

      const category = card.dataset.category;
      const designs = category ? tattooDesigns[category] : undefined;

      if (!category || !designs) {
        return;
      }

      if (designs.length === 0) {
        if (tattooGallery instanceof HTMLElement) {
          tattooGallery.hidden = true;
        }
        if (categoryMessage instanceof HTMLElement) {
          categoryMessage.textContent = "Head tattoo designs are coming soon. Try another placement for now!";
        }
        return;
      }

      if (
        tattooGallery instanceof HTMLElement &&
        tattooGalleryTitle instanceof HTMLElement &&
        tattooImageGrid instanceof HTMLElement
      ) {
        tattooGalleryTitle.textContent = `${category} tattoo designs`;
        const priceNote = tattooGallery.querySelector(".sample-price-note");
        if (priceNote instanceof HTMLElement) {
          priceNote.textContent = "Sample prices in USD";
        }
        tattooImageGrid.replaceChildren();

        designs.forEach((design) => {
          const figure = document.createElement("figure");
          figure.className = "tattoo-design";

          const image = document.createElement("img");
          image.src = `../images/tattoo/${design.folder}/${design.file}`;
          image.alt = design.label;
          image.loading = "lazy";

          const previewButton = document.createElement("button");
          previewButton.className = "tattoo-design-preview";
          previewButton.type = "button";
          previewButton.setAttribute("aria-label", `View ${design.label} enlarged`);
          previewButton.append(image);
          previewButton.addEventListener("click", () => {
            if (
              imageViewer instanceof HTMLDialogElement &&
              imageViewerImage instanceof HTMLImageElement &&
              imageViewerCaption instanceof HTMLElement
            ) {
              imageViewerImage.src = image.src;
              imageViewerImage.alt = design.label;
              imageViewerCaption.textContent = design.label;
              imageViewer.showModal();
            }
          });

          const designName = document.createElement("span");
          designName.className = "tattoo-design-name";
          designName.textContent = design.label;
          const productInfo = document.createElement("div");
          productInfo.className = "tattoo-product-info";
          const price = document.createElement("strong");
          price.className = "tattoo-price";
          price.textContent = formatPrice(design.price);
          productInfo.append(designName, price);

          const productActions = document.createElement("div");
          productActions.className = "tattoo-product-actions";
          const addButton = document.createElement("button");
          addButton.className = "add-to-cart";
          addButton.type = "button";
          addButton.textContent = "Add to cart";
          addButton.addEventListener("click", () => addToCart(design.id, false));
          const buyButton = document.createElement("button");
          buyButton.className = "buy-now";
          buyButton.type = "button";
          buyButton.textContent = "Buy now";
          buyButton.addEventListener("click", () => addToCart(design.id, true));
          productActions.append(addButton, buyButton);

          figure.append(previewButton, productInfo, productActions);
          tattooImageGrid.append(figure);
        });

        tattooGallery.hidden = false;
        if (categoryMessage instanceof HTMLElement) {
          categoryMessage.textContent = `Great choice! Here are your ${category.toLowerCase()} tattoo designs.`;
        }
      }
    });
  }
});

if (checkoutButton instanceof HTMLButtonElement) {
  checkoutButton.addEventListener("click", () => {
    if (cart.size === 0) {
      if (cartMessage instanceof HTMLElement) {
        cartMessage.textContent = "Add a tattoo design to your cart first.";
      }
      return;
    }
    if (cartMessage instanceof HTMLElement) {
      cartMessage.textContent = "Checkout isn't connected yet. No payment has been taken.";
    }
  });
}

if (imageViewer instanceof HTMLDialogElement) {
  if (imageViewerClose instanceof HTMLButtonElement) {
    imageViewerClose.addEventListener("click", () => imageViewer.close());
  }
  imageViewer.addEventListener("click", (event) => {
    if (event.target === imageViewer) {
      imageViewer.close();
    }
  });
}

if (
  lobbyMusic instanceof HTMLAudioElement &&
  musicToggle instanceof HTMLButtonElement &&
  musicVolume instanceof HTMLInputElement
) {
  lobbyMusic.volume = Number(musicVolume.value);
  if (musicVolumeValue instanceof HTMLOutputElement) {
    musicVolumeValue.value = `${Math.round(lobbyMusic.volume * 100)}%`;
  }

  const updateMusicToggle = () => {
    const isPlaying = !lobbyMusic.paused;
    musicToggle.textContent = isPlaying ? "Pause music" : "Play music";
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
  };

  musicToggle.addEventListener("click", async () => {
    if (lobbyMusic.paused) {
      try {
        await lobbyMusic.play();
        if (musicMessage instanceof HTMLElement) {
          musicMessage.textContent = "Music is playing.";
        }
      } catch (error) {
        if (musicMessage instanceof HTMLElement) {
          musicMessage.textContent = "Music couldn't start. Try again.";
        }
        console.error("Could not start lobby music:", error);
      }
    } else {
      lobbyMusic.pause();
      if (musicMessage instanceof HTMLElement) {
        musicMessage.textContent = "Music paused.";
      }
    }
    updateMusicToggle();
  });

  lobbyMusic.addEventListener("play", updateMusicToggle);
  lobbyMusic.addEventListener("pause", updateMusicToggle);
  musicVolume.addEventListener("input", () => {
    lobbyMusic.volume = Number(musicVolume.value);
    if (musicVolumeValue instanceof HTMLOutputElement) {
      musicVolumeValue.value = `${Math.round(lobbyMusic.volume * 100)}%`;
    }
  });
}
