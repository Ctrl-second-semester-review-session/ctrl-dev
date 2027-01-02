# コーディング規約（ポチッとカエル / ctrl-dev）

> 対象：バックエンド（Java 21 / Spring Boot 4.1系）およびフロントエンド（React 19.3 / TypeScript 6.0系）
> 基準：詳細設計書 `01_記入ルール`（`RULE-01`〜`RULE-14`）と整合させています。

---

## 1. 共通ルール

- **文字コード / 改行コード**：UTF-8 / LF
- **インデント**：半角スペース（全角スペース ` ` やタブの混入を禁止）
  - Java / Gradle：半角スペース **4つ**
  - TypeScript / React：半角スペース **2つ**
- **boolean（真偽値）の命名**：`is` / `has` / `can` で始める（例：`isActive`, `hasTransfer`）
- **JSON の項目名**：DBカラム名からアンダースコア（`_`）を除いた **camelCase** にする（例：`departure_station_id` → `departureStationId`）
- **機密情報の禁止**：APIキー（`NAVITIME_API_KEY` など）やDB接続情報をソースコードに直接書かない。必ず環境変数経由で参照する

---

## 2. バックエンド（Java / Spring Boot）

### 2.1 パッケージ構成
小文字で記述し、役割ごとにパッケージを分けます。

```text
backend/src/main/java/<base-package>/
├── controller/   # HTTPリクエスト受付・レスポンス返却
├── service/      # 業務ロジック・外部API連携・トランザクション制御
├── repository/   # DBアクセス（Spring Data JPA / JDBC）
├── entity/       # DBテーブルに対応するEntityクラス
├── dto/          # Request / Response 用のDTOクラス
├── config/       # CORS・Bean定義などの設定クラス
└── exception/    # 共通例外・エラーハンドリング
```

### 2.2 命名規則（詳細設計書 `01_記入ルール` 準拠）

| 対象 | 形式 | 例 |
| --- | --- | --- |
| パッケージ名 | 小文字 | `controller`, `service`, `repository` |
| クラス名（一般） | PascalCase | `RouteController`, `RouteService`, `RouteRepository` |
| Entity クラス | テーブル名（複数形）を単数形にした PascalCase | `routes` → `Route`, `users` → `User` |
| DTO クラス | `〇〇Request` / `〇〇Response` | `RouteRequest`, `RouteResponse` |
| メソッド名 | camelCase（動詞で始める） | `findById`, `calculateArrivalTime` |
| 変数名 | camelCase | `departureTime`, `delayMinutes` |
| 定数名 | `UPPER_SNAKE_CASE` | `MAX_DELAY_MINUTES` |

### 2.3 実装上の注意

* 入力チェックは `jakarta.validation`（`@Valid`, `@NotNull`, `@Min`, `@Max` など）を Request DTO に付ける
* 外部乗換API（NAVITIME API）の呼び出しは **トランザクションの外** で行い、検索結果・到着予定時刻は **DB に保存しない**
* 10秒のタイムアウトやAPIエラー時は、アプリを落とさずに適切なHTTPステータス（`503` など）とエラーレスポンスを返す

---

## 3. フロントエンド（React / TypeScript）

### 3.1 フォルダ構成

```text
frontend/src/
├── pages/        # 画面単位のコンポーネント（SCR-01〜07に対応）
├── components/   # 再利用するUI部品（ボタン、入力欄、モーダル等）
├── api/          # バックエンド通信処理（fetch / 型付きAPIクライアント）
├── types/        # APIリクエスト・レスポンスなどの型定義
├── utils/        # 連絡文の組み立て・日時フォーマット等の共通関数
└── constants/    # 定数（エラー文言、入力制限値など）
```

### 3.2 命名規則

| 対象 | 形式 | 例 |
| --- | --- | --- |
| コンポーネント / 型 / Interface | PascalCase | `HomePage.tsx`, `PickupResponse` |
| 関数 / 変数 / フック | camelCase（関数は動詞で始める） | `buildPickupMessage`, `useActivePickup` |
| 定数 | `UPPER_SNAKE_CASE` | `MAX_DELAY_MINUTES` |
| API型（Request / Response） | `〇〇Request` / `〇〇Response` | `DepartureTimeRequest`, `PickupResponse` |
| boolean | `is` / `has` / `can` で始める | `isSubmitting`, `canEdit` |

### 3.3 実装上の注意

* `any` の使用は避け、APIの入出力には `types/` で定義した型を使う
* 連絡文の生成（`buildPickupMessage`）など、画面側で完結する計算・表示整形は `utils/` に切り出す
* 二重送信防止のため、「帰る」「登録」「5分早く／遅く」などのボタンは通信中 `disabled` にする

---

## 4. コメントの書き方

* **Java（Javadoc）**：クラスや公開メソッドの上には、役割・引数・戻り値・例外の概要を簡潔に書く
```java
/**
 * 変更後の出発日時をもとに到着予定時刻を再計算する。
 * 外部APIの検索結果はDBに保存しない。
 */
public DepartureTimeResponse changeDepartureTime(DepartureTimeRequest request) {

```


* **TypeScript（JSDoc）**：`utils/` の共通関数や分かりにくい条件には `/** ... */` で補足する
* **インラインコメント（`//`）**：コードを見れば分かる「何をしているか」ではなく、**「なぜそうしているか」**（例：二重送信防止のため、無料プラン制限のため等）を書く
* **仮置きメモ**：未解決の箇所は `// TODO: 内容` の形式で残す

---

## 5. Git / PR の基本（おさらい）

* `main` / `develop` へ直接 push しない（必ず作業ブランチから PR を作成する）
* PR 本文には `Refs #<Issue番号>` を記載する（自動クローズは使わず、PL が確認して閉じる）
* コミット前にはビルド・テスト（`./gradlew test` / `npm run build`）が通ることを確認する
EOF


