
import type { Job } from "../types";

type JobCardProps = {
    job: Job;
};

export default function JobCard({ job }: JobCardProps) {
    return (
        <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div>
                <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                    {job.category}
                </span>

                <h2 className="mt-3 text-xl font-bold text-gray-900">
                    {job.title}
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                    {job.company}
                </p>

                <p className="font-bold text-blue-600">
                    {job.salary}万円〜
                </p>

                <p className="mt-4 text-sm text-gray-600">
                    勤務地：{job.location}
                </p>

                <p className="mt-3 leading-7 text-gray-700">
                    {job.description}
                </p>
            </div>
        </article>
    );
}
