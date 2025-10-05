import { saveAs } from 'file-saver';
import * as JSZip from 'jszip'
//@ts-expect-error
import * as JSZipUtils from 'jszip-utils'
import './App.css';
import { v4 } from 'uuid';

const imageExt = ['png', 'webp', 'jpeg']

function App() {

  function compressed_img(urls: any, nombre: any) {
    var zip = new JSZip.default();

    const img = zip.folder(nombre) as any;
    var count = 0;
    var name = nombre + ".zip";

    urls.forEach(function (url: any) {
      JSZipUtils.getBinaryContent(url, function (err: any, data: any) {
        if (err) {
          throw err;
        }

        const urlSplit = url.split('/');
        const last = urlSplit[urlSplit.length - 1];
        const lastSplit = last.split('.')
        const ext = lastSplit[lastSplit.length - 1];
        const isExt = imageExt.includes(ext);

        img.file(`${v4()}.${isExt ? isExt : 'jpeg'}`, data, { binary: true });
        count++;
        if (count == urls.length) {
          zip.generateAsync({ type: 'blob' }).then(function (content: any) {
            saveAs(content, name);
          });
        }
      });
    });
  }

  const download = async () => {
    const nombre = "stickers";

    // Get current active tab
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true })

    if (!tab?.id) {
      throw new Error('Không thể lấy thông tin tab hiện tại')
    }

    if (tab && tab.id) {
      browser.tabs.sendMessage(tab.id, { type: "GET_PAGE_CONTENT" });
    }

    browser.runtime.onMessage.addListener((message) => {
      if (message.type === "PAGE_CONTENT_RESPONSE") {
        console.log({ message });
        if (message?.content?.length) {
          compressed_img(message?.content, nombre);
        }
      }
    });
  }

  return (
    <>
      <h1>Download Stickers</h1>

      <div className="card">
        <button onClick={download}>
          Download
        </button>
      </div>

    </>
  );
}

export default App;
