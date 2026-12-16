
type HeaderProps = {
    currentPage: "search" | "post";
};

export default function Header({ currentPage }: HeaderProps) {
    return (
        <header className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <a href="/" className="text-xl font-bold text-blue-600">
                    Endeed
                </a>

                <nav className="flex items-center gap-6">
                    <a
                        href="/"
                        className={
                            currentPage === "search"
                                ? "font-bold text-blue-600"
                                : "text-gray-600 hover:text-blue-600"
                        }
                    >
                        求人を探す
                    </a>

                    <a
                        href="/post"
                        className={
                            currentPage === "post"
                                ? "font-bold text-blue-600"
                                : "text-gray-600 hover:text-blue-600"
                        }
                    >
                        求人を投稿する
                    </a>
                </nav>
            </div>
        </header>
    );
}
