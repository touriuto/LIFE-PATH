# ADR-001: Engine Selection

- Status: Accepted
- Date: 2026-07-12
- Decision: Godot Engine 4.7 Standard + GDScript

## Context

MVPはiOS、Android、Steam向けPC版に対応する横画面2D/2.5Dボードゲームです。要件上、データ駆動、2〜6人オンライン対戦、CPU対戦、自動テスト、将来の課金基盤、日本語UI、長期運用のしやすさを重視します。

## Comparison Targets

- Unity 6
- Godot Engine 4.7
- Defold

調査日は2026-07-12です。Godot公式ダウンロードページではGodot Engine 4.7が2026-06-18のWindows向け安定版として案内され、Godotは展開不要で実行できる自己完結型エディタです: https://godotengine.org/download/windows/

## Evaluation

| Item | Unity 6 | Godot 4.7 | Defold |
| --- | --- | --- | --- |
| Mobile support | iOS/Androidを含む主要プラットフォームに強い。公式ページでも主要プラットフォーム配備を明記: https://unity.com/ | Android/iOSエクスポートが公式ドキュメント化済み。iOSはmacOS + Xcode必須: https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_ios.html | モバイル対応は強い。公式サイトは2D/3Dクロスプラットフォームエンジンと説明: https://defold.com/ |
| Steam support | PC配布とSteam連携実績が豊富 | Windows/macOS/Linuxエクスポートを前提にSteam配布可能。Steam SDK連携はプラグインまたはGDExtensionで検証 | デスクトップ配布可能。Steam連携は外部拡張中心 |
| Online multiplayer | Netcode/UGSなど選択肢が多い | High-level multiplayer/RPCが公式にあり、サーバー権威型は独自バックエンドと組み合わせる: https://docs.godotengine.org/en/stable/tutorials/networking/high_level_multiplayer.html | HTTP、socket、WebSocketなどのネットワーク手段あり: https://defold.com/manuals/ |
| CPU implementation | C#と豊富なツールで実装しやすい | GDScriptでゲーム状態を素直に表現しやすい | Luaで軽量に実装しやすい |
| 2D board suitability | 高機能だがプロジェクト重量が大きめ | 2D UI、シーン、ノード、JSON運用が軽量 | 2Dに強く軽量 |
| Data-driven content | ScriptableObjectやAddressablesが強い | JSON/Resource/シーンを組み合わせやすい | Lua/JSON等で軽量 |
| Automated tests | Unity Test Frameworkが成熟 | エンジン外ロジックはNode/Pythonで検証しやすく、Godotヘッドレスも追加可能 | bob等でCI構成可能 |
| Japanese UI | 問題なし | 問題なし | 問題なし |
| IAP later | Unity IAPなど成熟 | ストア別実装やプラグイン検証が必要 | IAP拡張あり |
| License | Personal/Proなど商用条件を確認する必要あり。Personalの閾値は公式FAQで案内: https://unity.com/products/unity-personal 。Runtime Feeは2024年に廃止: https://unity.com/blog/unity-is-canceling-the-runtime-fee | MITライセンス。商用利用、改変、再配布が許容される: https://godotengine.org/license/ | Free/source availableとして案内されるが、ライセンスと拡張の確認が必要 |

## Decision

Godot Engine 4.7 Standard + GDScriptを採用します。

## Reasons

- Phase 0の空リポジトリから、小さく起動可能なプロジェクトを作りやすい。
- 2D盤面、横画面UI、データ駆動、ローカライズ、JSON検証との相性がよい。
- MITライセンスで長期的なライセンスリスクが低い。
- Unity Editorなしでもプロジェクトファイルを軽量にレビューできる。
- 本作の重点は物理や高精細3Dよりも、ゲーム状態、データ、UI、通信ログ、バランス検証である。

## Rejected Alternatives

### Unity 6

不採用理由:

- iOS/Android/Steam、課金、ネットワーク、商用運用では最も実績がある。
- 一方でPhase 0の小さな開始にはプロジェクト重量とEditor依存が大きい。
- ライセンスと利用条件の継続確認が必要で、個人または小規模開発では運用判断の負荷がある。

Unityは、将来GodotでSteam SDK/IAP/オンライン運用に重大な制約が判明した場合の移行候補として残します。

### Defold

不採用理由:

- 軽量2Dエンジンとして魅力がある。
- ただし、本作で必要な大規模データ、複雑UI、長期的なオンライン対戦、Steam/IAP周辺ではGodotのシーン/ノード/エディタ/コミュニティ資産の方が扱いやすいと判断しました。

## Consequences

- GDScript中心で、C#依存を避けます。
- サーバー権威型オンライン対戦は、Godot単体で完結させず、Phase 8で外部バックエンドを設計します。
- ゲームデータはJSONから開始し、必要に応じてGodot ResourceやSQLiteへ移行します。
- CIではまずNode.jsによるデータ検証を行い、Godotヘッドレス実行はエクスポート設定確定後に追加します。

## Non-Adopted Technologies Kept Under Review

- Unity Netcode/UGS: 課金、ランキング、認証、運用が重くなった場合に再評価。
- Nakama/Colyseus/独自Nodeバックエンド: Phase 8で通信要件と費用を比較。
- gdUnit4/GUT: Godot側ロジックが増えた段階で導入検討。
