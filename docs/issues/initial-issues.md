# Initial Issue Drafts

These are GitHub-ready drafts. Replace temporary numbers after creating real GitHub Issues.

## EPIC-000: MVP全体開発

### Purpose

iOS、Android、Steam向けPC版で遊べる横画面の対戦型オリジナル人生ボードゲームMVPを完成させる。

### Implementation

Phase 0〜11を順番に実施し、各フェーズで設計、実装、テスト、レビューを行う。

### Out of Scope

既存作品の固有表現の流用、本番課金の早期有効化、100マス詳細コンテンツのPhase 0投入。

### Acceptance Criteria

MVP完了条件一覧を満たし、CPU戦とオンライン戦を最後まで完了できる。

### Tests

単体、統合、確率、CPU自動戦、オンライン同期、保存、ビルド検証。

### Dependencies

None.

### Risks

オンライン同期、バランス、モバイル操作、Steam連携、課金検証。

## ISSUE-001: Phase 0 リポジトリと要件整理

### Purpose

新規開発者がREADMEだけでローカル起動できる開発基盤を作る。

### Implementation

README、CONTRIBUTING、LICENSE、ADR、docs構成、Godot空プロジェクト、CI、Issue/PRテンプレート、用語集を追加する。

### Out of Scope

本格ゲームロジック、100マス詳細、オンライン対戦、課金。

### Acceptance Criteria

`npm run ci` が成功し、Godotで最小起動画面を開ける。

### Tests

Repository validation、data validation、Node test。

### Dependencies

None.

### Risks

ローカルにGodotがない環境では起動確認が手動になる。

## ISSUE-002: Phase 1 コアルール・データ基盤

Purpose: 2〜6人のゲームを自動進行できるルール基盤を作る。
Acceptance Criteria: 簡易画面または自動実行でゲームが最後まで進む。
Tests: dice、turn、asset、save、event、CPU評価の単体テスト。

## ISSUE-003: Phase 2 100マス盤面と移動

Purpose: 100マス以上の盤面と移動処理を実装する。
Acceptance Criteria: 人間プレイヤーがダイスで移動し、イベントを処理してゴールできる。
Tests: map validation、movement、trigger、camera smoke。

## ISSUE-004: Phase 3 学生・準備期コンテンツ

Purpose: 学生区間の内容を精査して実装する。
Acceptance Criteria: 学生区間だけで複数回遊び、異なる初期状態が作られる。
Tests: section events、job fallback、parameter changes。

## ISSUE-005: Phase 4 社会人・成人期コンテンツ

Purpose: 職業、給料、生活費、昇進、転職、副業、ローン、人生イベントを実装する。
Acceptance Criteria: 職業差で収入とリスクが明確に変わる。
Tests: job validation、salary cycle、loan, parameters。

## ISSUE-006: Phase 5 株式・不動産・事業

Purpose: 複数資産戦略が成立する経済システムを実装する。
Acceptance Criteria: 現金、株、不動産、事業中心の戦略が成立する。
Tests: market, property, business, total asset。

## ISSUE-007: Phase 6 カード・ダイス育成

Purpose: カード構築とダイス成長でプレイ方針を変えられるようにする。
Acceptance Criteria: 異なるダイスとカード構築に意味がある。
Tests: card timing、temporary probability、evolution。

## ISSUE-008: Phase 7 CPU

Purpose: CPUを含む2〜6人戦を最後まで遊べるようにする。
Acceptance Criteria: 3段階難易度とCPU思考ログがある。
Tests: auto match、decision score、hidden info constraints。

## ISSUE-009: Phase 8 オンライン対戦

Purpose: 合言葉ルームとランダムマッチでオンライン対戦を実装する。
Acceptance Criteria: 異なる端末間で2〜6人戦を最後まで完了できる。
Tests: room、ready、reconnect、server-authoritative sync。

## ISSUE-010: Phase 9 UI・仮アート・演出

Purpose: 開発者以外でも基本操作を理解できる横画面UIを作る。
Acceptance Criteria: 主要画面とチュートリアルが揃う。
Tests: desktop/mobile screenshot、text fit、input checks。

## ISSUE-011: Phase 10 保存・ランキング・課金基盤

Purpose: 保存、ランキング、課金抽象化を実装する。
Acceptance Criteria: モックまたはサンドボックスで購入フローを検証できる。
Tests: save migration、ranking validation、purchase mock。

## ISSUE-012: Phase 11 MVP安定化

Purpose: MVP提出前の安定化と検証を行う。
Acceptance Criteria: 主要な進行不能バグがなく、CPU戦とオンライン戦を最後まで完了できる。
Tests: auto matches、load、memory、platform smoke、save corruption、disconnect。
