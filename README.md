# ポチッとカエル｜後期審査会 チーム開発リポジトリ

> **大切なルール（まずここだけ確認）**
> - `main` / `develop` への **直接 push は禁止**
> - PR は **自分以外のメンバー 1 人以上の Approve** が必須
> - 全体のタスクは **Notion**、コードの作業は **GitHub Issue** で管理

---

## 🔗 開発リンク・資料

| 項目 | リンク / 状況 |
| :--- | :--- |
| **Notion 開発ホーム** | [開発ホームを開く](https://app.notion.com/p/437326bf4c2381fd960dc5074a6f2328) |
| **企画書・要件定義書** | 講師へ直接共有済み |

---

## 🌿 1. ブランチ運用ルール

開発は統合ブランチ `develop` から作業用ブランチを切って進めます。

| ブランチ名 | 用途 | 派生元 | マージ先 | 直接 push |
| :--- | :--- | :---: | :---: | :---: |
| `main` | 提出・本番用 | - | - | 禁止 |
| `develop` | 開発統合用 | `main` | `main` | 禁止 |
| `feature/<Issue番号>-<概要>` | 新機能開発（例: `feature/2-login`） | `develop` | `develop` | - |
| `fix/<Issue番号>-<概要>` | バグ・不具合修正（例: `fix/5-error`） | `develop` | `develop` | - |

---

## 🔀 2. PR・レビューのルール

1. PR 作成時は関連する Issue 番号（例: `Close #2`）を必ず記載する
2. レビュアーは **動作確認・コードの可読性・ルール遵守** を確認して Approve する
3. **自分以外のメンバー 1 人以上の Approve** が付いてから merge する

---

## 📋 3. タスク管理（Notion / Issue / Projects）

- **役割分担**：全体のタスク・進捗は **Notion**、実装・コードの作業は **GitHub Issue** で管理する
- **作業開始前**：必ず Issue を作成し、担当者（Assignees）・期限・完了条件を設定する
- **ステータス更新**：GitHub Projects のボードを進捗に合わせて更新する
  `未着手` → `作業中` → `レビュー中` → `完了`
- **作業完了時**：Issue に作業結果をコメントし、`完了` にして Close する

---

## 🛠️ 4. 使用技術

| 領域 | 技術 |
| :--- | :--- |
| **Frontend** | React / TypeScript |
| **Backend** | Java / Spring Boot |
| **Database** | PostgreSQL |
| **Test** | 未定 |
