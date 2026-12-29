(() => {
  let field, frame = 0;

  const clean = () => {
    if (!field?.isConnected) return;
    const value = field.value.replace(/([?&]si)=[^&#]*/g, "$1");
    if (value !== field.value) field.value = value;
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      clean();
    });
  };

  const scan = node => {
    if (node.nodeType !== 1) return;
    const input = node.id === "share-url" ? node : node.querySelector("#share-url");
    if (input) {
      field = input;
      schedule();
    }
  };

  new MutationObserver(records => {
    for (const { addedNodes } of records)
      for (const node of addedNodes) scan(node);
  }).observe(document, { childList: true, subtree: true });

  field = document.querySelector("#share-url");
  schedule();
  document.addEventListener("change", schedule, true);
})();
