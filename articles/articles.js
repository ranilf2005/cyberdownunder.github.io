/* Adds a Copy button to each code block */
document.querySelectorAll(".prose pre").forEach(pre => {
  const box = document.createElement("div"), b = document.createElement("button");
  box.className = "code"; b.type = "button"; b.textContent = "Copy"; pre.tabIndex = 0;
  pre.replaceWith(box); box.append(pre, b);
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, "")); b.textContent = "Copied"; } catch { b.textContent = "Press Ctrl+C"; getSelection().selectAllChildren(pre); }
    setTimeout(() => b.textContent = "Copy", 1800);
  };
});
