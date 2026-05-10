import { memo, useState } from "react";
import Button from "../common/Button/Button";
import Card from "../common/Card/Card";
import Modal from "../common/Modal/Modal";
import styles from "./Post.module.css";

function Post({ post }) {
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [commentDraft, setCommentDraft] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleAddComment = () => {
    if (!commentDraft.trim()) return;
    setComments((prevComments) => [
      ...prevComments,
      {
        id: Date.now(),
        text: commentDraft.trim(),
      },
    ]);
    setCommentDraft("");
  };

  return (
    <Card className={styles.post}>

      <div className={styles.postHeader}>
        <img
          src={post.author.avatar}
          alt={post.author.name}
          className={styles.avatar}
        />
        <div>
          <h3>{post.author.name}</h3>
          <p>{post.time}</p>
        </div>
      </div>

      <p className={styles.content}>
        {post.content}
      </p>

      {post.image && (
        <img
          src={post.image}
          alt="Post content"
          className={styles.postImage}
        />
      )}

      <div className={styles.actions}>
        <Button
          onClick={handleLike}
          variant={isLiked ? "primary" : "secondary"}
        >
          ❤️ {likes} Likes
        </Button>
        <Button
          variant="secondary"
          onClick={() => setShowComments(true)}
        >
          💬 {comments.length} Comments
        </Button>
        <Button
          variant="secondary"
          onClick={() => setIsBookmarked((current) => !current)}
        >
          {isBookmarked ? "🔖 Saved" : "🔖 Save"}
        </Button>
      </div>

      <Modal
        isOpen={showComments}
        title="Comments"
        onClose={() => setShowComments(false)}
      >
        <div className={styles.commentInput}>
          <input
            type="text"
            value={commentDraft}
            onChange={(event) => setCommentDraft(event.target.value)}
            placeholder="Write a comment..."
          />
          <Button onClick={handleAddComment}>Add</Button>
        </div>
        <div className={styles.commentList}>
          {comments.length ? (
            comments.map((comment) => (
              <p key={comment.id} className={styles.commentItem}>
                {comment.text}
              </p>
            ))
          ) : (
            <p className={styles.emptyText}>No comments yet.</p>
          )}
        </div>
      </Modal>
    </Card>
  );
}

export default memo(Post);