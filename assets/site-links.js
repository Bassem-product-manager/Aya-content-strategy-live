const cvPath = "./assets/Aya_Saeid_CV.pdf";
const portfolioUrl =
  "https://drive.google.com/file/d/1zb3S8ZHJS6-XN_lOyKAAPiaOs2kNoD56/view";
const behanceUrl = "https://www.behance.net/ayasaeid3";

function addBehanceLink(socials) {
  if (socials.querySelector('[aria-label="Behance"]')) return;

  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = behanceUrl;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.setAttribute("aria-label", "Behance");
  link.innerHTML = `
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false">
      <text x="2" y="16.8" fill="currentColor" font-size="10" font-family="Arial, sans-serif" font-weight="800">Bē</text>
      <path d="M14 6.3h6.2v1.4H14z" fill="currentColor" />
    </svg>`;
  item.append(link);
  socials.append(item);
}

function enhanceHeroLinks() {
  const actions = document.querySelector(".hero-actions");
  const socials = document.querySelector(".hero-socials");
  if (!actions || !socials) return false;

  const [cvButton, portfolioLink] = actions.children;

  if (cvButton && !cvButton.dataset.cvReady) {
    cvButton.dataset.cvReady = "true";
    cvButton.addEventListener("click", () => {
      const downloadLink = document.createElement("a");
      downloadLink.href = cvPath;
      downloadLink.download = "Aya_Saeid_CV.pdf";
      document.body.append(downloadLink);
      downloadLink.click();
      downloadLink.remove();
    });
  }

  if (portfolioLink) {
    portfolioLink.href = portfolioUrl;
    portfolioLink.target = "_blank";
    portfolioLink.rel = "noreferrer";
  }

  addBehanceLink(socials);
  return true;
}

if (!enhanceHeroLinks()) {
  const observer = new MutationObserver(() => {
    if (enhanceHeroLinks()) observer.disconnect();
  });
  observer.observe(document.getElementById("root"), {
    childList: true,
    subtree: true,
  });
}
