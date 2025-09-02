
  const searchInput = document.querySelector(".search-input");
  const suggestionBox = document.getElementById("suggestionBox");
  const overlay = document.getElementById("overlay");

  // ✅ Page ke sirf visible text nodes collect karna
  function getAllTextNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    let texts = [];
    while ((node = walker.nextNode())) {
      const text = node.nodeValue.trim();

      // Parent element reference
      const parent = node.parentElement;

      // ✅ Filter conditions
      if (
        text.length > 2 && // chhote words skip
        parent && 
        parent.offsetParent !== null && // hidden elements skip
        !["SCRIPT", "STYLE", "NOSCRIPT", "IFRAME"].includes(parent.tagName) // code elements skip
      ) {
        texts.push({ text, node });
      }
    }
    return texts;
  }

  const allTexts = getAllTextNodes();

  // 🔍 Search ke input pe listen karna
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    suggestionBox.innerHTML = ""; // clear old suggestions

    if (!query) {
      suggestionBox.style.display = "none";
      overlay.style.display = "none";
      return;
    }

    const matched = allTexts.filter((item) =>
      item.text.toLowerCase().includes(query)
    );

    if (matched.length) {
      suggestionBox.style.display = "block";
      overlay.style.display = "block";

      matched.slice(0, 10).forEach((item) => {
        const li = document.createElement("li");
        li.style.padding = "8px 12px";
        li.style.cursor = "pointer";
        li.style.borderBottom = "1px solid #eee";

        // Highlight matched part in suggestion box
        const regex = new RegExp(`(${query})`, "gi");
        li.innerHTML = item.text.replace(regex, `<mark>$1</mark>`);

        // ✅ Click pe scroll + highlight text
        li.addEventListener("click", () => {
          searchInput.value = item.text;
          suggestionBox.style.display = "none";
          overlay.style.display = "none";

          const parentEl = item.node.parentElement;

          if (parentEl) {
            parentEl.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });

            // 🔥 Temporary highlight lagana
            parentEl.style.backgroundColor = "yellow";

            setTimeout(() => {
              parentEl.style.backgroundColor = "";
            }, 1000); // 1 second ke baad hat jayega
          }
        });

        suggestionBox.appendChild(li);
      });
    } else {
      suggestionBox.style.display = "none";
      overlay.style.display = "none";
    }
  });

  // Overlay pe click karne se close
  overlay.addEventListener("click", () => {
    suggestionBox.style.display = "none";
    overlay.style.display = "none";
  });

