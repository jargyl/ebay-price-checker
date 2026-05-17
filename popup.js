document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");

  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      const keyword = searchInput.value.trim();

      if (keyword) {
        // Replace spaces with '+' for eBay's URL format
        const formattedKeyword = keyword.replace(/\s+/g, "+");

        // URL 1: eBay US
        const usUrl = `https://www.ebay.com/sch/i.html?_nkw=${formattedKeyword}&_sacat=0&_from=R40&rt=nc&LH_Sold=1`;

        // URL 2: eBay Belgium
        const beUrl = `https://www.benl.ebay.be/sch/i.html?_nkw=${formattedKeyword}&_sacat=0&_from=R40&rt=nc&LH_Sold=1`;

        // Open both in new tabs
        chrome.tabs.create({ url: usUrl });
        chrome.tabs.create({ url: beUrl });
      }
    }
  });
});
