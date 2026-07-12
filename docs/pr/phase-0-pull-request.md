# Pull Request Draft: Phase 0 Repository Foundation

## Summary

Phase 0として、リポジトリ基盤、技術選定ADR、Godot最小プロジェクト、データ検証、CI、Issue/PRテンプレート、初期Issueドラフトを追加しました。

## Changed Files

- `README.md`
- `CONTRIBUTING.md`
- `LICENSE`
- `.gitignore`
- `project.godot`
- `scenes/Main.tscn`
- `src/ui/main.gd`
- `data/`
- `docs/`
- `.github/`
- `scripts/`
- `tests/`
- `package.json`

## Verification

```powershell
npm install
npm run ci
%TEMP%\godot-4.7-stable\Godot_v4.7-stable_win64.exe --version
%TEMP%\godot-4.7-stable\Godot_v4.7-stable_win64.exe --headless --path . --quit-after 1
```

Results:

- `npm run ci`: passed
- Godot version: `4.7.stable.official.5b4e0cb0f`
- Headless boot: passed

## Screenshots

Graphical screenshot is still pending. This environment verified the boot scene through Godot headless startup.

## Unresolved Items

- GitHubリモート未設定のため、実Issue/PRは未作成。
- Graphical editor launch and screenshot capture are pending.
- Export presetsはPhase 1以降で追加。

## Related Issues

- EPIC-000
- ISSUE-001

## Breaking Changes

None. This is the initial project foundation.

## Next Phase Tasks

- GameStateとPlayerStateを実装する。
- RNG管理とダイス抽選を実装する。
- データスキーマと検証を拡張する。
- 2〜6人の自動進行を簡易画面またはテストで確認する。
- Godotヘッドレス実行をCIへ追加する。
