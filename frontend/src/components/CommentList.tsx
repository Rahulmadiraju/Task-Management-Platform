import React, { useEffect, useState } from "react";
import client from "../api/apiClient";

export default function CommentList({ taskId }: { taskId: string }) {
  const [comments, setComments] = useState<any[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetchComments();
  }, [taskId]);

  async function fetchComments() {
    try {
      const res = await client.get(`/comments/task/${taskId}`);
      setComments(res.data.comments || []);
    } catch (err) {
      console.error("Failed to fetch comments", err);
    }
  }

  async function add() {
    if (!text.trim()) return;
    try {
      const res = await client.post("/comments", { taskId, content: text });
      if (res.data.ok) {
        setText("");
        fetchComments();
      } else {
        alert("Failed to add comment");
      }
    } catch (err) {
      console.error("Error adding comment", err);
      alert("Failed to add comment");
    }
  }

  return (
    <div className="card">
      <h4>Comments</h4>
      <div className="comment-list">
        {comments.map((c) => (
          <div key={c.id} className="small">
            <b>{c.user?.name}</b>: {c.content}
          </div>
        ))}
      </div>
      <textarea
        className="input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
      />
      <button className="button" onClick={add} disabled={!text.trim()}>
        Add
      </button>
    </div>
  );
}
