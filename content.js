const SPREADSHEET_URL = 'https://script.google.com/macros/s/AKfycbw21XRucLkoQzMN1KxPbGrQo8Bhcme4sgjQjTSTf444kXK6uAatghe9VM3g376_Cs3Y/exec';

const button = document.createElement('button');
button.textContent = '📊 スプレッドシートに送信';
button.style.position = 'fixed';
button.style.top = '10px';
button.style.right = '10px';
button.style.zIndex = '99999';
button.style.padding = '12px 24px';
button.style.background = '#34a853';
button.style.color = 'white';
button.style.border = 'none';
button.style.borderRadius = '5px';
button.style.cursor = 'pointer';
button.style.fontWeight = 'bold';
button.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
document.body.appendChild(button);

button.addEventListener('click', async () => {
  button.disabled = true;
  button.textContent = '📊 送信中...';

  const articles = [];
  document.querySelectorAll('a').forEach((link) => {
    const text = link.textContent.trim();
    const url = link.href;
    if (text.length > 20 && text.length < 200 && url.includes('news.yahoo.co.jp/articles/')) {
      const isDuplicate = articles.some(a => a.見出し === text);
      if (!isDuplicate) {
        articles.push({
          番号: articles.length + 1,
          見出し: text,
          URL: url,
          取得時刻: new Date().toLocaleString('ja-JP')
        });
      }
    }
  });

  if (articles.length === 0) {
    alert('⚠️ 見出しが見つかりませんでした。');
    button.disabled = false;
    button.textContent = '📊 スプレッドシートに送信';
    return;
  }

try {
   const response = await fetch(SPREADSHEET_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain',
      },
      body: JSON.stringify({ articles: articles }),
    });
    const text = await response.text();
    if (text.startsWith('success')) {
      alert('✅ ' + articles.length + '件を送信しました！\nスプレッドシートを確認してください。');
    } else {
      alert('⚠️ GASからの返答: ' + text);
    }
  } catch (error) {
    alert('❌ エラー: ' + error.message);
    console.error('エラー:', error);
  }

  button.disabled = false;
  button.textContent = '📊 スプレッドシートに送信';
});