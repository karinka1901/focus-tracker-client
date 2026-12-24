export const getTabId = (): string => {
  let tabId = sessionStorage.getItem("focus-tracker-tab-id");

  if (!tabId) {
    tabId = crypto.randomUUID();
    sessionStorage.setItem("focus-tracker-tab-id", tabId);
  }

  return tabId;
};
