import { useEffect, useState } from "react";

type HealthDbResponse = {
  status: string;
  healthCheckRows: number;
};

export function HealthCheckBanner() {
  const [data, setData] = useState<HealthDbResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("http://localhost:8080/api/health/db", {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json() as Promise<HealthDbResponse>;
      })
      .then((json) => setData(json))
      .catch((err: unknown) => {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      });

    return () => controller.abort();
  }, []);

  if (error) {
    return <p>DB疎通エラー: {error}</p>;
  }
  if (!data) {
    return <p>DB疎通確認中...</p>;
  }
  return (
    <p>
      DB疎通: {data.status}（件数: {data.healthCheckRows}）
    </p>
  );
}
