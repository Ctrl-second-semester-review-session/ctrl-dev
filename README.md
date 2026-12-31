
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
- **Test**: JUnit / Gradle（`./gradlew test`）

## 6. 環境構築

### リポジトリのクローン

### リポジトリのクローン

```bash
git clone [https://github.com/Ctrl-second-semester-review-session/ctrl-dev.git](https://github.com/Ctrl-second-semester-review-session/ctrl-dev.git)
cd ctrl-dev
git checkout develop
```

お迎え連絡アプリのモノレポ構成（バックエンド／フロントエンド）です。

### ディレクトリ構成

- `backend/` — Spring Boot（Java 21 / Spring Boot 4.1系 / Gradle 9系 / PostgreSQL）
- `frontend/` — Vite 8系 + React 19.3 + TypeScript 6.0系

### 前提環境

- Java 21
- Gradle（Wrapper `./gradlew` 利用可）
- Node.js 24 以上（実測: `v24.18.0`）/ npm
- PostgreSQL 15 以上（Homebrew 実測: `17.12` / ローカル DB: `pochitto_kaeru`）

### データベース作成・初期化（`pochitto_kaeru`）

PostgreSQL を起動したうえで、`pochitto_kaeru` データベースを作成します。

```bash
brew services start postgresql@17
pg_isready -h localhost -p 5432
psql -h localhost -U postgres -c "CREATE DATABASE pochitto_kaeru;"

```

Homebrew 環境では `postgres` ユーザーが存在せず `-U postgres` が失敗することがあります。エラーが出たら、`-U` を自分の Mac のユーザー名（例: `自分のユーザー名`）にして実行してください。

必要に応じて `schema.sql` を手動適用してください。

```bash
psql -h localhost -U postgres -d pochitto_kaeru -f backend/src/main/resources/schema.sql
psql -h localhost -U postgres -d pochitto_kaeru -c "\dt"

```

### バックエンド（Eclipse / STS）セットアップ

1. Eclipse に `backend/` を既存の Gradle プロジェクトとしてインポートする（`settings.gradle` の `rootProject.name` は既存プロジェクトとの衝突を避けるため `ctrl-dev-backend` に設定）。
2. 実行構成 `ctrl-dev-backend - CtrlDevApplication` の **環境** タブに以下を設定する。
* `SPRING_DATASOURCE_URL`: `jdbc:postgresql://localhost:5432/pochitto_kaeru`
* `SPRING_DATASOURCE_USERNAME`: `<DBユーザー名>`
* `SPRING_DATASOURCE_PASSWORD`: `<DBパスワード>`


3. `CtrlDevApplication.java` を Spring Boot アプリケーションとして起動する（ポート `8080`）。

#### DB 疎通確認

```bash
curl -s http://localhost:8080/api/health/db

```

期待されるレスポンス例:

```json
{"healthCheckRows":1,"status":"ok"}

```

### テスト実行（DB・環境変数が必要）

`./gradlew bootRun` だけでなく **`./gradlew test` の実行にも PostgreSQL の起動と環境変数（`SPRING_DATASOURCE_*`）が必要**です。

```bash
export SPRING_DATASOURCE_URL="jdbc:postgresql://localhost:5432/pochitto_kaeru"
export SPRING_DATASOURCE_USERNAME="postgres"
export SPRING_DATASOURCE_PASSWORD="<DBパスワード>"

cd backend
./gradlew test

```

### フロントエンド起動・ビルド

```bash
cd frontend
npm install
npm run build
npm run dev

```

ブラウザで `http://localhost:5173/` を開き、画面表示と `/api/health/db` の疎通・CORS エラーがないことを確認する。
起動直後や再起動前後に `DB疎通エラー: Failed to fetch` が出ても、バックエンド起動完了・ポート／CORS 状態が整った後に再読み込みして `DB疎通: ok（件数: 1）` になれば問題ありません。


---



### 乗換API（NAVITIME API）の環境変数設定と疎通確認

経路検索機能では **NAVITIME API（RapidAPI）** を利用します。APIキーはチーム内で共有せず、**各自で RapidAPI のアカウントを作成して取得**し、必ず環境変数で渡してください。

#### 環境変数名
バックエンド（Eclipse の実行構成「環境」タブ、またはターミナル）に以下を設定します。

- `NAVITIME_API_KEY`: `<各自で取得したAPIキー>`


> **注意**
> - APIキーの値は共有したり、`application.properties`・ソースコード・リポジトリ（GitHub）に直書きしたりしないでください。
> - ターミナルで `bootRun` や `test` を実行する場合は、起動前に `export` してください。

#### 各自での登録手順
1. RapidAPI に各自でアカウント作成・ログインします。
2. `NAVITIME Route (totalnavi)` の **Pricing** タブから、無料プラン（Basic / $0.00）を **Subscribe** します。
   - **カード登録を求められた場合はそこで止め、共有チャットやリーダーに連絡して確認**してください。
3. 画面上の `X-RapidAPI-Key`（各自の値）をコピーし、環境変数 `NAVITIME_API_KEY` に設定します。


#### ターミナルでの設定・試し方（直接疎通確認）

アプリ側に経路検索エンドポイントがまだ実装されていないため、ここでは環境変数を使って **NAVITIME API（`route_transit`）を直接呼び出して** 疎通確認を行います。

```bash
# 1. 環境変数に各自で取得したAPIキーをセット
export NAVITIME_API_KEY="<各自で取得したAPIキー>"

# 2. 乗換API（route_transit）を直接呼び出して確認（例: 横浜駅→品川駅）
curl -s -G "https://navitime-route-totalnavi.p.rapidapi.com/route_transit" \
  -H "x-rapidapi-key: ${NAVITIME_API_KEY}" \
  -H "x-rapidapi-host: navitime-route-totalnavi.p.rapidapi.com" \
  --data-urlencode "start=35.465786,139.622313" \
  --data-urlencode "goal=35.628471,139.738760" \
  --data-urlencode "start_time=2026-12-30T19:00:00" \
  -w "\nHTTP_STATUS:%{http_code}\n"
```

正常時: HTTP 200 と経路情報の JSON（items 配列など）が返る

異常時（401 / 403 など）: NAVITIME_API_KEY が未設定、または RapidAPI 側でサブスクライブ（無料プラン契約）が完了しているか確認する




