document.addEventListener("DOMContentLoaded", () => {
  const cakePreview = document.getElementById("cakePreview");

  const layers = {
    base: document.getElementById("base"),
    recheio: document.getElementById("recheio"),
    cobertura: document.getElementById("cobertura"),
    topping: document.getElementById("topping"),
  };

  const pipingBag = document.getElementById("pipingBag");
  const resetButton = document.getElementById("resetCake");
  const addButton = document.getElementById("addCustomCake");

  const selected = {
    base: false,
    recheio: false,
    cobertura: false,
    topping: false,
  };

  // 🔹 PERMITE SOLTAR
  window.allowDrop = function (ev) {
    ev.preventDefault();
    cakePreview.classList.add("drop-active");
  };

  // 🔹 DRAG (corrigido pra pegar o elemento certo)
  window.drag = function (ev) {
    const target = ev.currentTarget;

    ev.dataTransfer.setData("type", target.dataset.type);
    ev.dataTransfer.setData("id", target.dataset.id);

    target.classList.add("dragging");
  };

  // 🔹 DROP (corrigido)
  window.drop = function (ev) {
    ev.preventDefault();
    cakePreview.classList.remove("drop-active");

    const type = ev.dataTransfer.getData("type");
    const id = ev.dataTransfer.getData("id");

    if (!type || !id || !layers[type]) return;

    const imagePath = `images/builder/${type}${id}.png`;
    const layer = layers[type];

    // 🎂 animação especial da cobertura
    if (type === "cobertura" && pipingBag) {
      pipingBag.classList.remove("animate");
      void pipingBag.offsetWidth; // força reflow
      pipingBag.classList.add("animate");

      setTimeout(() => {
        applyLayer(layer, imagePath);
      }, 700);
    } else {
      applyLayer(layer, imagePath);
    }

    selected[type] = true;

    // brilho quando completo
    if (Object.values(selected).every(Boolean)) {
      cakePreview.classList.add("glow");
    }
  };

  // 🔹 FUNÇÃO PRA APLICAR CAMADA (melhor organização)
  function applyLayer(layer, imagePath) {
    layer.src = imagePath;
    layer.classList.add("visible");

    layer.style.transform = "scale(1.15)";
    setTimeout(() => {
      layer.style.transform = "scale(1)";
    }, 180);
  }

  // 🔹 REMOVE CLASSE DRAGGING
  document.querySelectorAll(".ingredient-card").forEach((card) => {
    card.addEventListener("dragend", () => {
      card.classList.remove("dragging");
    });
  });

  // 🔹 RESET (corrigido)
  if (resetButton) {
    resetButton.addEventListener("click", () => {
      Object.values(layers).forEach((layer) => {
        if (!layer) return;
        layer.src = "";
        layer.classList.remove("visible");
        layer.style.transform = "";
      });

      Object.keys(selected).forEach((key) => {
        selected[key] = false;
      });

      cakePreview.classList.remove("glow");
    });
  }

  // 🔹 ADD TO CART
  if (addButton) {
    addButton.addEventListener("click", () => {
      const complete = Object.values(selected).every(Boolean);

      if (!complete) {
        alert("Adicione todas as camadas antes de enviar o bolo ao carrinho.");
        return;
      }

      if (typeof addToCart === "function") {
        addToCart({
          name: "Bolo Customizado",
          price: 98.0,
          description: "Bolo montado com base, recheio, cobertura e topping.",
        });
      }

      addButton.textContent = "Adicionado!";
      addButton.disabled = true;

      setTimeout(() => {
        addButton.textContent = "Adicionar bolo customizado ao carrinho";
        addButton.disabled = false;
      }, 1400);
    });
  }

  // 🔹 DEBUG DE ERRO DE IMAGEM
  Object.values(layers).forEach((layer) => {
    if (!layer) return;
    layer.onerror = () => {
      console.error("Erro ao carregar:", layer.src);
    };
  });
});
