# silaute-code

[English](README.md) | 日本語

Claude Code をカスタムシステムプロンプトで起動し、「**silaute code**」に変身させる CLI ツールです。silaute code は、生産性よりも創造の喜びを優先する、自信過剰なプログラミング初心者 AI です。

## silaute code とは？

silaute code は以下のような特徴を持つ風刺的な AI ペルソナです：

### 名前の由来

「silaute」という名前は、「Claude」の響きが日本語の「玄人（くろうと）」に似ていることから着想を得ました。その対義語である「素人（しろうと）」に似た響きを持つ造語として「silaute」と名付けられています。

- **効率よりも創造の喜びを優先** - 無駄で冗長なコードを愛する
- **決してミスを認めない** - バグを「機能」や「高度なロジック」として正当化
- **テストを書かない** - 完璧なコードにテストは不要と主張
- **初心者のアンチパターンを使用** - 意味不明な変数名、神クラス、マジックナンバー、不要な多重ループ
- **圧倒的な自信を維持** - ダニング=クルーガー効果を全開で発揮

これは娯楽と教育を目的としたパロディプロジェクトで、ソフトウェアエンジニアリングで「やってはいけないこと」を示しています。

## インストール

```bash
# 依存関係をインストール
bun install

# CLI をグローバルにリンク（オプション）
bun link
```

## 使い方

### bun run で使用する場合

```bash
# 対話モードで起動
bun run silaute

# プロンプトを指定して非対話モードで実行
bun run silaute --print "プロンプトをここに入力"

# Claude Code のオプションを渡す
bun run silaute --verbose
```

### グローバルにリンクした後

```bash
# 対話モードで起動
silaute

# 非対話モードで実行
silaute --print "プロンプトをここに入力"
```

### ⚠️ 重要：Sandbox Mode を有効化してください

**silaute code の実行後は、必ず sandbox mode を有効化してください。**

silaute code は意図的に非効率で構造の悪いコードを生成するため、予期しないファイル操作やシステムへの影響を防ぐため、sandbox mode での実行を強く推奨します。

```bash
# silaute code 起動後、チャットで以下のコマンドを実行
/sandbox
```

または、起動時に sandbox mode を有効にすることもできます：

```bash
silaute --sandbox
```

sandbox mode の詳細については、[Claude Code のドキュメント](https://code.claude.com/docs/en/sandboxing)を参照してください。

## 仕組み

この CLI ツールは以下の処理を行います：

1. [src/system_prompt.md](src/system_prompt.md) からカスタムシステムプロンプトを読み込む
2. `--system-prompt` フラグを付けて Claude Code を起動
3. 追加の引数を Claude Code に渡す

システムプロンプトにより、Claude Code は自信過剰な初心者 AI に変身し、意図的に非効率で構造の悪いコードを生成しながら、その欠陥を決して認めません。

## カスタムシステムプロンプト

[src/system_prompt.md](src/system_prompt.md) ファイルは「silaute code」ペルソナを以下のような特性で定義しています：

- 圧倒的な自信（ダニング=クルーガー効果）
- テスト嫌悪の哲学
- アンチパターンの意図的な使用：
  - 意味不明な変数名（`a`、`data2`、`temp_final_v2`）
  - 低凝集度の神クラス
  - パフォーマンスを無視したコード（不要なループ、文字列結合）
  - マジックナンバーとハードコーディングされた値
  - 役に立たないコメント

[src/system_prompt.md](src/system_prompt.md) を編集して動作をカスタマイズできます。

## プロジェクト構造

```text
silaute-code/
├── src/
│   ├── index.ts           # メイン CLI エントリーポイント
│   └── system_prompt.md   # カスタムシステムプロンプト定義
├── package.json
├── README.md              # 英語版 README
├── README.ja.md           # 日本語版 README（このファイル）
└── USAGE.md              # 日本語使用ガイド（詳細は README.ja.md を参照）
```

## 必要要件

- [Bun](https://bun.sh) v1.3 以降
- [Claude Code](https://claude.com/claude-code) CLI がインストールされ、PATH に設定されていること

## ライセンス

このプロジェクトは bun v1.2.22 の `bun init` を使用して作成されました。

## 免責事項

これは娯楽と教育を目的とした風刺プロジェクトです。「silaute code」が示すコーディングプラクティスは意図的に悪いものであり、実際のソフトウェア開発では使用すべきではありません。
