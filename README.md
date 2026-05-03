# 📊 Yahoo!ニュース見出し収集ツール

Yahoo!ニュースの見出しをワンクリックでGoogleスプレッドシートに保存するEdge拡張機能です。

---

## 📁 ファイル構成

```
/
├── content.js      # 拡張機能のメインスクリプト
└── manifest.json   # 拡張機能の設定ファイル
```

---

## 🚀 セットアップ手順

### ステップ1：スプレッドシートとGASを用意する

1. [Google スプレッドシート](https://sheets.google.com) を新規作成する
2. スプレッドシートのメニューから **拡張機能 → Apps Script** を開く
3. エディタに以下のコードを貼り付けて保存する（Ctrl+S）

```javascript
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('シート1');

    if (!sheet) {
      return ContentService
        .createTextOutput('error: シートが見つかりません')
        .setMimeType(ContentService.MimeType.TEXT);
    }

    const data = JSON.parse(e.postData.contents);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['番号', '見出し', 'URL', '取得時刻']);
    }

    data.articles.forEach(article => {
      sheet.appendRow([article.番号, article.見出し, article.URL, article.取得時刻]);
    });

    return ContentService
      .createTextOutput('success:' + data.articles.length)
      .setMimeType(ContentService.MimeType.TEXT);

  } catch (error) {
    return ContentService
      .createTextOutput('error:' + error.toString())
      .setMimeType(ContentService.MimeType.TEXT);
  }
}
```

### ステップ2：GASをデプロイする

1. Apps Scriptエディタの右上「**デプロイ**」→「**新しいデプロイ**」をクリック
2. 種類の選択で「**ウェブアプリ**」を選ぶ
3. 以下の設定にする
   - 次のユーザーとして実行：**自分**
   - アクセスできるユーザー：**全員**
4. 「**デプロイ**」をクリックし、表示された **ウェブアプリのURL** をコピーする

### ステップ3：content.js のURLを書き換える

`content.js` の1行目を、コピーしたURLに書き換える

```javascript
const SPREADSHEET_URL = 'ここに自分のGASのURLを貼り付ける';
```

### ステップ4：拡張機能をEdgeに読み込む

1. Edgeのアドレスバーに `edge://extensions` と入力して開く
2. 右上の「**開発者モード**」をオンにする
3. 「**パックされていない拡張機能を読み込む**」をクリック
4. `content.js` と `manifest.json` が入っているフォルダを選択する

---

## 📖 使い方

1. [Yahoo!ニュース](https://news.yahoo.co.jp) を開く
2. 画面右上に表示される緑のボタン「📊 スプレッドシートに送信」を押す
3. スプレッドシートに見出し・URL・取得時刻が自動で追加される

---

## ⚠️ 注意事項

- スプレッドシートのシート名は **「シート1」** にしてください
- GASのデプロイURLは各自で取得する必要があります
- 拡張機能はEdge（またはChrome）のみ対応しています
