const textLink = document.querySelector(".link");
const img_container = document.querySelector(".img-container");

async function getCurrentActiveTab() {

  return new Promise((res, rej) => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
      if (!tabs || !tabs.length) {
        rej("No Active Tab.");
        return;
      }
      res(tabs[0].url);
    });
  });

}

try {
  const url = await getCurrentActiveTab();
  textLink.innerHTML = `${url}`;
  QRCode.toCanvas(img_container, url, {
    width: 300,
    errorCorrectionLevel: 'M'
  });
} catch (error) {
  console.error(`ERROR: ${error}`);
}
