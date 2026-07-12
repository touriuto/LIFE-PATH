# Original Life Board Game MVP

横画面で遊ぶ、2〜6人用の対戦型オリジナル人生ボードゲームです。ダイスで盤面を進み、所持金、株式、不動産、事業、借金を管理し、ゲーム終了時の総資産額で順位を競います。

Phase 0では、リポジトリ基盤、技術選定、最小Godotプロジェクト、データ検証、CIの土台だけを作成しています。100マスの詳細コンテンツや本格ゲームロジックはPhase 1以降で実装します。

## 対応プラットフォーム

MVPの対象は以下です。

- iOS
- Android
- Steam向けPC版

ゲーム画面は横画面専用、主基準は16:9です。Safe Area、タッチ操作、マウス操作へ段階的に対応します。

## 使用技術

- ゲームエンジン: Godot Engine 4.7 Standard
- スクリプト: GDScript
- データ形式: JSON
- ローカル検証: Node.js 24
- CI: GitHub Actions

技術選定の詳細は [docs/adr/ADR-001-engine-selection.md](docs/adr/ADR-001-engine-selection.md) を参照してください。

## 必要ソフトウェア

- Godot Engine 4.7 Standard
- Node.js 24以上
- Git

iOSビルドにはmacOSとXcodeが必要です。AndroidビルドにはAndroid SDK、Android Studio、JDK設定が必要です。

## セットアップ

```powershell
git clone <repository-url>
cd <repository>
npm install
```

Godotは公式サイトからGodot Engine 4.7 Standardをダウンロードし、このリポジトリのルートを開いてください。

## 起動方法

```powershell
godot --path .
```

Godot実行ファイルがPATHにない場合は、Godotエディタでこのディレクトリを開き、`scenes/Main.tscn` を実行します。

## テスト方法

```powershell
npm run ci
```

現在の検証内容:

- 必須ディレクトリと主要ファイルの存在確認
- Godotプロジェクト設定の確認
- ダイス確率合計の検証
- ローカライズ必須キーの検証
- プロトタイプマップIDと番号の重複検出

## ビルド方法

Phase 0ではエクスポートプリセットをまだ確定していません。Phase 1以降で以下を追加します。

- Androidデバッグビルド
- iOS Xcodeプロジェクト生成
- Windows/macOS/Linux向けSteam候補ビルド

## データ追加方法

ゲームデータは `data/` 配下のJSONで管理します。追加後は必ず以下を実行してください。

```powershell
npm run validate:data
```

## マップ追加方法

`data/maps/` にJSONを追加します。Phase 0では構造サンプルのみを用意しています。100マス以上の本番マップはPhase 2で追加します。

## カード追加方法

Phase 1で `data/cards/` を追加します。カードはID、分類、使用タイミング、対象、効果、CPU評価値、ローカライズキーを持つ予定です。

## ダイス追加方法

`data/dice/` にJSONを追加します。各ダイスは1〜6の出目だけを持ち、確率合計は100にしてください。

## キャラクター追加方法

Phase 1以降で `data/characters/` を追加します。実在人物や既存作品の固有表現は使用しません。

## オンライン環境の起動方法

Phase 0では未実装です。オンライン対戦はサーバー権威型を前提に、Phase 8でロビー、合言葉ルーム、ランダムマッチ、再接続を実装します。

## 環境変数

Phase 0では環境変数は不要です。将来のバックエンド、ランキング、課金検証用の値は `.env` に置かず、GitHub Secretsや各プラットフォームの安全な設定を使用します。

## GitHub運用

- `main`: 安定版
- `develop`: 開発統合
- `feature/<issue-number>-<name>`: 機能開発
- `fix/<issue-number>-<name>`: 修正
- `docs/<issue-number>-<name>`: 文書

GitHub Issueは `touriuto/LIFE-PATH` に作成済みです。ローカルの初期Issue本文は `docs/issues/`、Phase 0 PR本文は `docs/pr/` に記録しています。

## 現在の進捗

- Phase 0: 進行中
- Phase 1以降: 未着手

## 既知の問題

- Godot本体はこのPCのPATH上にありません。検証では公式配布のGodot 4.7 Windows版を一時フォルダへ取得し、ヘッドレス起動を確認しました。
- グラフィカルな起動画面スクリーンショットは未取得です。
- エクスポートプリセットはPhase 1以降で追加します。

## ライセンス

このプロジェクトのコード、文章、キャラクター、ゲーム内容はリポジトリ所有者に帰属します。詳細は [LICENSE](LICENSE) を参照してください。

## 著作権方針

既存の人生系ボードゲーム、ダイス対戦ゲーム、映像作品、キャラクター、ロゴ、UI、文章、マップ配置、画像を複製しません。仮素材はすべて差し替え可能なプレースホルダーとして管理します。
