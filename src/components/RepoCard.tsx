import type { Repo } from "../types/github";

interface RepoCardProps {
    repo: Repo;
}

export default function RepoCard({ repo }: RepoCardProps) {
    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-white border rounded-2xl shadow-sm hover:shadow-md transition">
            <img
                src={repo.owner.avatar_url}
                alt={repo.owner.login}
                className="w-16 h-16 rounded-full"
            />
            <div className="flex flex-col gap-1">
                <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-semibold text-blue-600 hover:underline"
                >
                    {repo.name}
                </a>
                <p className="text-gray-700 text-sm line-clamp-2">
                    {repo.description}
                </p>

                <div className="mt-1 flex flex-wrap gap-4 text-sm text-gray-600">
                    <span>⭐ {repo.stargazers_count.toLocaleString()}</span>
                    <span>👤 {repo.owner.login}</span>
                    {repo.language && <span>💻 {repo.language}</span>}
                </div>
            </div>
        </div>
    );
}
