# 後期審査会 チーム開発リポジトリ

### アプリテーマ：ポチッとカエル

> **基本ルール**
> - `main` / `develop` への **直接 push は禁止**
> - PR は **自分以外のメンバー1人以上の Approve** が必須
> - **GitHubに個人名の入った資料（企画書・要件定義書・Notion）のURLは載せない**

## 1. ブランチ運用ルール
- **`main` ブランチに直接 push しない**
- 開発は統合ブランチ `develop` から作業用ブランチを切って進める

### ブランチ命名規則
| ブランチ名 | 用途 | 派生元 | マージ先 |
| :--- | :--- | :--- | :--- |
| `main` | 提出・本番用（直接push禁止） | - | - |
| `develop` | 開発統合用（直接push禁止） | `main` | `main` |
| `feature/<Issue番号>-<概要>` | 新機能開発（例: `feature/2-login`） | `develop` | `develop` |
| `fix/<Issue番号>-<概要>` | バグ・不具合修正（例: `fix/5-error`） | `develop` | `develop` |

## 2. プルリクエスト（PR）・レビューのルール
- **自分以外のメンバー1人以上がレビューで OK（Approve）してから merge する**
- PR作成時は関連する Issue 番号（例: `Refs #2`）を必ず記載する
- レビュアーは動作確認・コードの可読性・ルール遵守を確認したうえで Approve する

## 3. タスク管理 (Issue / Projects)
- **運用方針**：タスクとスケジュールは **Issue** と **Projects** で管理
- 作業を始める前に必ず **Issue** を作成し、担当者 (Assignees)・期限・完了条件を設定する
- GitHub Projects のステータス (**未着手 → 作業中 → レビュー中 → 完了**) を進捗に合わせて更新する
- **クローズのルール**：「レビュー中」は確認待ちのため **Issue は閉じない (Open のままにする)**。
 確認・レビューが終わり、ステータスを **「完了」に変更したタイミングで Issue を PLがClose** する
- 作業が終わったら Issue に「結果」をコメントし、`レビュー中` にする（自分では閉じない）
- 詳しい書き方・使い方は [issueの見方・書き方](docs/issue-guide.md) にそろえる

## 4. 資料
- 企画書・要件定義書・Notionのリンクは、個人名を含むためGitHubには記載せず、**講師に直接共有**しています

## 5. 使用技術
- **Frontend**: React / TypeScript
- **Backend**: Java / Spring Boot
- **Database**: PostgreSQL
- **Test**: 未
