export default defineContentScript({
  matches: ['*://*.web.telegram.org/*'],
  main(ctx) {
    browser.runtime.onMessage.addListener(async (message) => {
      if (message.type === "GET_PAGE_CONTENT") {
        const pageContent = document.body.innerText; // Or more specific selectors
        const imagesEle = document.querySelectorAll('.stickers .sticker-media');
        const urls = [...imagesEle].map((i: any) => i.attributes.src.value);
        console.log({
          urls,
          pageContent
        })
        // Send the content back to the popup
        browser.runtime.sendMessage({
          type: "PAGE_CONTENT_RESPONSE",
          content: urls,
        });
      }
    });
  },

});
