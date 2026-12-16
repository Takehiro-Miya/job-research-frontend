
import { useState, type FormEvent } from "react";

const API_URL = "https://job-research-api-knde.onrender.com";

export default function PostPage() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [category, setCategory] = useState("エンジニア");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newJob = {
      title,
      company,
      category,
      salary: Number(salary),
      location,
      description,
    };

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/jobs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          job: newJob,
        }),
      });

      if (!response.ok) {
        throw new Error("求人の投稿に失敗しました");
      }

      const data = await response.json();

      console.log("投稿成功：", data);
      alert("求人情報を投稿しました！");

      // フォームを空に戻す
      setTitle("");
      setCompany("");
      setCategory("エンジニア");
      setSalary("");
      setLocation("");
      setDescription("");
    } catch (error) {
      console.error(error);
      alert("求人の投稿に失敗しました。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-900">
        求人を投稿する
      </h1>

      <p className="mt-2 text-gray-600">
        求人情報を入力してください。
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
      >
        <div>
          <label className="mb-2 block font-semibold">
            求人タイトル
          </label>

          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            placeholder="例：フロントエンドエンジニア"
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            会社名
          </label>

          <input
            type="text"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            required
            placeholder="例：株式会社ABC"
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            カテゴリー
          </label>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
          >
            <option value="エンジニア">エンジニア</option>
            <option value="デザイン">デザイン</option>
            <option value="マーケティング">マーケティング</option>
            <option value="営業">営業</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            年収（万円）
          </label>

          <input
            type="number"
            value={salary}
            onChange={(event) => setSalary(event.target.value)}
            required
            min="1"
            placeholder="例：400"
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            勤務地
          </label>

          <input
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            required
            placeholder="例：東京都"
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            求人の説明
          </label>

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
            rows={5}
            placeholder="仕事内容や応募条件などを入力してください。"
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "投稿中..." : "求人を投稿する"}
        </button>
      </form>
    </main>
  );
}
