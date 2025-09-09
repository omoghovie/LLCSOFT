import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostById, updatePost, deletePost } from '../store/postsSlice';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const post = useSelector((state) => state.posts.currentPost);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ title: '', body: '' });

  useEffect(() => {
    dispatch(fetchPostById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (post) {
      setFormData({ title: post.title, body: post.body });
    }
  }, [post]);

  if (!post) {
    return <div className="text-center mt-8">Loading...</div>;
  }

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    await dispatch(updatePost({ ...post, ...formData }));
    setIsEditing(false);
  };

  const handleDelete = async () => {
    await dispatch(deletePost(post.id));
    navigate('/');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        {isEditing ? (
          <div className="space-y-4">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
            <textarea
              name="body"
              value={formData.body}
              onChange={handleChange}
              className="w-full p-2 border rounded h-40"
            />
            <div className="space-x-4">
              <button
                onClick={handleSave}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
            <p className="text-gray-700 mb-8">{post.body}</p>
            {post.userId === 1 && (
              <div className="space-x-4 mb-8">
                <button
                  onClick={handleEdit}
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            )}
          </>
        )}

        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Comments</h2>
          <div className="space-y-4">
            {post.comments?.map((comment) => (
              <div key={comment.id} className="bg-gray-50 p-4 rounded">
                <h3 className="font-semibold">{comment.email}</h3>
                <p className="text-gray-700">{comment.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
