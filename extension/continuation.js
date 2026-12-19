const prefix = "ocs-playback:";

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (message?.type !== "ocs-playback-state" || !sender.tab?.id || !sender.url || sender.frameId !== 0) return;
  const url = new URL(sender.url);
  const route = url.pathname.match(/^\/learnPage\/([^/]+)\/[^/]+\/([^/]+)\/?$/);
  if (url.origin !== "https://ai-smart-course-student-pro.zhihuishu.com" || !route) return;
  const key = `${prefix}${sender.tab.id}:${route[1]}:${route[2]}`;
  const update = message.running === true
    ? chrome.storage.session.set({ [key]: true })
    : message.running === false
      ? chrome.storage.session.remove(key)
      : Promise.resolve();
  update.then(() => chrome.storage.session.get(key)).then(
    result => reply({ running: result[key] === true }),
    () => reply({ error: true })
  );
  return true;
});

chrome.tabs.onRemoved.addListener(tabId => {
  chrome.storage.session.getKeys().then(keys => {
    const tabPrefix = `${prefix}${tabId}:`;
    return chrome.storage.session.remove(keys.filter(key => key.startsWith(tabPrefix)));
  }).catch(() => {});
});
