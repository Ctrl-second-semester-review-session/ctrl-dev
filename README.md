# 後期審査会 チーム開発リポジトリ

### アプリテーマ（仮）：ポチッとカエル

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
- PR作成時は関連する Issue 番号（例: `Close #2`）を必ず記載する
- レビュアーは動作確認・コードの可読性・ルール遵守を確認したうえで Approve する

## 3. タスク管理（Issue / Projects）
- **Notion 開発ホーム**：<https://app.notion.com/p/437326bf4c2381fd960dc5074a6f2328>
- **運用方針**：全体のタスクはNotion、コードの作業はIssueで管理します。
- 作業を始める前に必ず **Issue** を作成し、担当者（Assignees）・期限・完了条件を設定する
- GitHub Projects のステータス（**未着手 → 作業中 → レビュー中 → 完了**）を進捗に合わせて更新する
- 
- 作業完了後は Issue に作業結果をコメントして Close する

## 4. 企画書/要件定義書URL
-　**企画書**:<https://docs.google.com/spreadsheets/d/146jR5411D8v1JbmlRgEv7RwPc3QrmH4aqANmF3XVlp0/edit?usp=sharing>. 

-　**要件定義書**:<https://docs.google.com/spreadsheets/d/1TtTUbYMU0Rhc9OuVXZmDPtp7xL9XY_JlSeyNUEjbzS8/edit?usp=sharing>

-　**設計書**:未定

## 5. 使用技術（予定）
- **Frontend**: React / TypeScript
- **Backend**: Java / Spring Boot
- **Database**: PostgreSQL
- **Test**: 未
