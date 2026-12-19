(() => {
  const request = "local-ocs-playback-request";
  const response = "local-ocs-playback-response";

  function exchange(command) {
    const running = command === "start" ? true : command === "stop" ? false : undefined;
    chrome.runtime.sendMessage({ type: "ocs-playback-state", running }).then(
      state => document.dispatchEvent(new CustomEvent(response, { detail: JSON.stringify(state || { error: true }) })),
      () => document.dispatchEvent(new CustomEvent(response, { detail: '{"error":true}' }))
    );
  }

  document.addEventListener(request, event => {
    if (["read", "start", "stop"].includes(event.detail)) exchange(event.detail);
  });
  exchange("read");
})();
