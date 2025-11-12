// src/App.tsx
import RepoList from "./components/RepoList";

export default function App() {
    return (
        <div className="min-h-screen bg-gray-100">
            <header className="py-6 text-center bg-white shadow">
                <h1 className="text-3xl font-bold text-gray-800">
                    Trending GitHub Repositories
                </h1>
                <p className="text-gray-500 text-sm mt-1">
                    Created in the last 10 days
                </p>
            </header>

            <main className="pb-10">
                <RepoList />
            </main>
        </div>
    );
}
