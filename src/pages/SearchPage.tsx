
import { useEffect, useMemo, useState } from "react";
import JobCard from "../components/JobCard";
import type { Job } from "../types";

const API_URL = "https://job-research-api-knde.onrender.com";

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
    const [jobs, setJobs] = useState<Job[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [minimumSalary, setMinimumSalary] = useState(0);
    const [editingJob, setEditingJob] = useState<Job | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Rails APIから求人情報を取得
    useEffect(() => {
        fetch(`${API_URL}/api/jobs`)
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

    // 求人の削除
    async function handleDelete(id: number) {
        const confirmed = window.confirm("この求人を削除しますか？");

        if (!confirmed) return;

        try {
            const response = await fetch(
                `${API_URL}/api/jobs/${id}`,
                { method: "DELETE" }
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

    // 編集する求人を選択
    function handleEdit(job: Job) {
        setEditingJob(job);
    }

    // カテゴリー選択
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
                <aside className="rounded-xl border border-gray-200 bg-white p-6">
                    <h2 className="text-lg font-bold">検索条件</h2>

                    <div className="mt-6">
                        <h3 className="font-semibold">カテゴリー</h3>

                        <div className="mt-3 space-y-3">
                            {categories.map((category) => (
                                <label
                                    key={category}
                                    className="flex items-center gap-2"
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(category)}
                                        onChange={() => handleCategoryChange(category)}
                                    />
                                    {category}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8">
                        <label htmlFor="salary-filter" className="font-semibold">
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
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </aside>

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

                    {loading ? (
                        <p className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
                            求人情報を読み込んでいます...
                        </p>
                    ) : error ? (
                        <p className="rounded-xl border border-gray-200 bg-white p-8 text-center text-red-500">
                            {error}
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {filteredJobs.length > 0 ? (
                                filteredJobs.map((job) => (
                                    <JobCard
                                        key={job.id}
                                        job={job}
                                        onDelete={handleDelete}
                                        onEdit={handleEdit}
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
