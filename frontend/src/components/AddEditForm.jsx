import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API_BASE_URL from "../api";

function AddEditForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (id) {
      async function fetchPost() {
        const response = await fetch(`${API_BASE_URL}/api/v1/posts/${id}`);
        const data = await response.json();
        setTitle(data.data.title);
        setContent(data.data.content);
      }
      fetchPost();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = id ? "PUT" : "POST";
    const url = id
      ? `${API_BASE_URL}/api/v1/posts/${id}`
      : `${API_BASE_URL}/api/v1/posts`;

    setError("");
    setIsSaving(true);

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (!response.ok) {
        throw new Error(`Unable to save post (${response.status}).`);
      }

      navigate("/");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to save post.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <div>{id ? "Edit Form" : "Add Form"}</div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          required
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <textarea
          placeholder="Content"
          value={content}
          required
          onChange={(e) => setContent(e.target.value)}></textarea>
        <br />
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={isSaving}>
          {isSaving ? (id ? "Updating..." : "Adding...") : id ? "Update" : "Add"}
        </button>
      </form>
    </>
  );
}

export default AddEditForm;
