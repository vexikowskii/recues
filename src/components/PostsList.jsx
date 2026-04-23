import { useEffect, useState } from "react";
import PostCard from "./PostCard.jsx";
import "./PostsList.css";

function PostsList() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [hiddenPostIds, setHiddenPostIds] = useState([]);

    const fetchPosts = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");

            if (!response.ok) {
                throw new Error("Nie udało się pobrać postów. Spróbuj ponownie.");
            }

            const data = await response.json();

            setPosts(data.slice(0, 10));
            setHiddenPostIds([]);
        } catch (err) {
            setPosts([]);
            setError(err instanceof Error ? err.message : "Wystąpił nieznany błąd.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleToggleBody = (postId) => {
        setHiddenPostIds((currentIds) =>
            currentIds.includes(postId)
                ? currentIds.filter((id) => id !== postId)
                : [...currentIds, postId]
        );
    };

    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    const visiblePosts = posts
        .filter((post) =>
            post.title.toLowerCase().includes(normalizedSearchTerm)
        )
        .sort((firstPost, secondPost) => {
            if (sortBy === "title") {
                return firstPost.title.localeCompare(secondPost.title);
            }

            if (sortBy === "oldest") {
                return firstPost.id - secondPost.id;
            }

            return secondPost.id - firstPost.id;
        });

    return (
        <section className="posts-section">
            <div className="posts-container">
                <div className="posts-header">
                    <div>
                        <h1>Lista postów</h1>
                        <p>Pobieranie danych z API w React</p>
                    </div>

                    <button className="reload-btn" onClick={fetchPosts} disabled={loading}>
                        Pobierz ponownie
                    </button>
                </div>

                <div className="posts-toolbar">
                    <label className="toolbar-field">
                        <span>Wyszukaj po tytule</span>
                        <input
                            type="search"
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Np. qui est esse"
                        />
                    </label>

                    <label className="toolbar-field">
                        <span>Sortowanie</span>
                        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                            <option value="newest">Od najnowszych</option>
                            <option value="oldest">Od najstarszych</option>
                            <option value="title">Alfabetycznie</option>
                        </select>
                    </label>
                </div>

                {loading && (
                    <p className="info-message">Ładowanie danych...</p>
                )}

                {error && !loading && (
                    <div className="error-box">
                        <strong>Nie udało się pobrać danych.</strong>
                        <span>{error}</span>
                        <button className="retry-btn" onClick={fetchPosts}>
                            Spróbuj ponownie
                        </button>
                    </div>
                )}

                {!loading && !error && visiblePosts.length === 0 && (
                    <p className="info-message">
                        Nie znaleziono postów pasujących do podanego tytułu.
                    </p>
                )}

                {!loading && !error && visiblePosts.length > 0 && (
                    <div className="posts-grid">
                        {visiblePosts.map((post) => (
                            <PostCard
                                key={post.id}
                                post={post}
                                isBodyHidden={hiddenPostIds.includes(post.id)}
                                onToggleBody={handleToggleBody}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default PostsList;
