import "./PostCard.css";

function PostCard({ post, isBodyHidden, onToggleBody }) {
    return (
        <article className="post-card">
            <span className="post-id">Post #{post.id}</span>
            <h2>{post.title}</h2>

            {!isBodyHidden && <p>{post.body}</p>}

            <button
                className="toggle-btn"
                onClick={() => onToggleBody(post.id)}
                type="button"
            >
                {isBodyHidden ? "Pokaż treść" : "Ukryj treść"}
            </button>
        </article>
    );
}

export default PostCard;
