
import { useEffect, useMemo, useState } from "react";
import JobCard from "../components/JobCard";
import type { Job } from "../types";

const categories = [
    "エンジニア",
    "デザイン",
    "マーケティング",
    "営業",
];

const salaryOptions = [
    { label: "指定なし", value: 0 },
    { label: "300万円以上", value: 300 },
    { label: "400万円以上", value: 400 },
    { label: "500万円以上", value: 500 },
];

export default function SearchPage() {
    // 求人情報を保存するstate
    const [jobs, setJobs] = useState<Job[]>([]);
async function handleDelete(id: number) {
    const confirmed = window.confirm("この求人を削除しますか？");

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:3000/api/jobs/${id}`,
            {
                method: "DELETE",
            }
        );

        if (!response.ok) {
            throw new Error("求人の削除に失敗しました");
        }

        setJobs((currentJobs) =>
            currentJobs.filter((job) => job.id !== id)
        );

        alert("求人を削除しました！");
    } catch (error) {
        console.error(error);
        alert("求人の削除に失敗しました。");
    }
}
    // 検索条件を保存するstate
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [minimumSalary, setMinimumSalary] = useState(0);

    // 読み込み状態とエラー状態
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Rails APIから求人情報を取得
    useEffect(() => {
        fetch("http://localhost:3000/api/jobs")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("求人情報の取得に失敗しました");
                }

                return response.json();
            })
            .then((data: Job[]) => {
                setJobs(data);
            })
            .catch((error: unknown) => {
                console.error(error);
                setError("求人情報を取得できませんでした。");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    // 検索条件に合う求人だけを抽出
    const filteredJobs = useMemo(() => {
        return jobs.filter((job) => {
            const matchesCategory =
                selectedCategories.length === 0 ||
                selectedCategories.includes(job.category);

            const matchesSalary = job.salary >= minimumSalary;

            return matchesCategory && matchesSalary;
        });
    }, [jobs, selectedCategories, minimumSalary]);

    // カテゴリー選択の処理
    function handleCategoryChange(category: string) {
        setSelectedCategories((currentCategories) => {
            if (currentCategories.includes(category)) {
                return currentCategories.filter(
                    (item) => item !== category
                );
            }

            return [...currentCategories, category];
        });
    }

    return (
        <main className="mx-auto max-w-6xl px-6 py-10">
            <h1 className="text-3xl font-bold text-gray-900">
                求人を探す
            </h1>

            <p className="mt-2 text-gray-600">
                条件を指定して、あなたに合った仕事を探しましょう。
            </p>

            <div className="mt-8 grid gap-8 md:grid-cols-[240px_1fr]">
                {/* 検索条件 */}
                <aside className="rounded-xl border border-gray-200 bg-white p-6">
                    <h2 className="text-lg font-bold">
                        検索条件
                    </h2>

                    {/* カテゴリー検索 */}
                    <div className="mt-6">
                        <h3 className="font-semibold">
                            カテゴリー
                        </h3>

                        <div className="mt-3 space-y-3">
                            {categories.map((category) => (
                                <label
                                    key={category}
                                    className="flex items-center gap-2"
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(category)}
                                        onChange={() =>
                                            handleCategoryChange(category)
                                        }
                                    />
                                    {category}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* 最低給与 */}
                    <div className="mt-8">
                        <label
                            htmlFor="salary-filter"
                            className="font-semibold"
                        >
                            最低給与
                        </label>

                        <select
                            id="salary-filter"
                            value={minimumSalary}
                            onChange={(event) =>
                                setMinimumSalary(Number(event.target.value))
                            }
                            className="mt-3 w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                        >
                            {salaryOptions.map((option) => (
                                <option
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </aside>

                {/* 求人一覧 */}
                <section>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-900">
                            求人一覧
                        </h2>

                        {!loading && !error && (
                            <p className="text-sm text-gray-600">
                                {filteredJobs.length}件の求人
                            </p>
                        )}
                    </div>

                    {/* 読み込み中 */}
                    {loading ? (
                        <p className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
                            求人情報を読み込んでいます...
                        </p>
                    ) : error ? (
                        /* エラー */
                        <p className="rounded-xl border border-gray-200 bg-white p-8 text-center text-red-500">
                            {error}
                        </p>
                    ) : (
                        /* 検索結果 */
                        <div className="space-y-4">
                            {filteredJobs.length > 0 ? (
                                filteredJobs.map((job) => (
                                    <JobCard
    key={job.id}
    job={job}
    onDelete={handleDelete}
/>
                                ))
                            ) : (
                                <p className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
                                    検索に一致する求人がありません。
                                </p>
                            )}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
