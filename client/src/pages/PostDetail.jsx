import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faComments,
  faUser,
  faReply,
  faThumbsUp,
  faCalendarAlt,
  faArrowLeft,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { useApi } from "../hooks/useApi";
import { postsApi, commentsApi } from "../services/apiService";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import Button from "../components/common/Button";
import { formatDate } from "../utils/helpers";

const PostDetail = () => {
  const { id } = useParams();
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Fetch post details including comments
  const {
    data: postData,
    loading: postLoading,
    error: postError,
    refetch: refetchPost,
  } = useApi(() => postsApi.getById(id));

  // Handle comment submission
  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      setSubmitting(true);
      // Using user_id 1 as a placeholder - in a real app, this would be the logged-in user's ID
      await commentsApi.create({
        post_id: parseInt(id),
        user_id: 1, // Placeholder user ID
        content: newComment,
      });

      // Clear the form and refetch post data to show the new comment
      setNewComment("");
      refetchPost();
    } catch (error) {
      console.error("Error posting comment:", error);
    } finally {
      setSubmitting(false);
    }
  };

  if (postLoading) return <LoadingSpinner />;
  if (postError) return <ErrorMessage message={postError.message} />;

  const { post, comments } = postData || { post: null, comments: [] };

  if (!post) return <div className="text-center py-10">Post not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link
          to="/forum"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
          Back to Forum
        </Link>

        {/* Post details */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="p-6 border-b border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {post.title}
            </h1>

            <div className="flex items-center text-sm text-gray-500 mb-4">
              <div className="flex items-center mr-4">
                <FontAwesomeIcon icon={faUser} className="mr-2" />
                <span>{post.user_name || "Anonymous"}</span>
              </div>
              <div className="flex items-center mr-4">
                <FontAwesomeIcon icon={faCalendarAlt} className="mr-2" />
                <span>{formatDate(post.created_at)}</span>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon={faComments} className="mr-2" />
                <span>{comments.length} comments</span>
              </div>
            </div>

            <div className="prose max-w-none">
              <p className="text-gray-700 whitespace-pre-line">
                {post.content}
              </p>
            </div>
          </div>
        </div>

        {/* Comments section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              <FontAwesomeIcon icon={faComments} className="mr-2" />
              Comments ({comments.length})
            </h2>
          </div>

          <div className="divide-y divide-gray-100">
            {comments.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                No comments yet. Be the first to comment!
              </div>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-4">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                        <FontAwesomeIcon
                          icon={faUser}
                          className="text-primary-600"
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium text-gray-900">
                          {comment.user_name || "Anonymous"}
                        </h4>
                        <span className="text-xs text-gray-500">
                          {formatDate(comment.created_at)}
                        </span>
                      </div>
                      <div className="text-sm text-gray-700 whitespace-pre-line">
                        {comment.content}
                      </div>
                      <div className="mt-2 flex items-center space-x-4">
                        <button className="text-xs text-gray-500 hover:text-primary-600 flex items-center">
                          <FontAwesomeIcon icon={faThumbsUp} className="mr-1" />
                          Like
                        </button>
                        <button className="text-xs text-gray-500 hover:text-primary-600 flex items-center">
                          <FontAwesomeIcon icon={faReply} className="mr-1" />
                          Reply
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Add comment form */}
          <div className="p-6 bg-gray-50">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Add a Comment
            </h3>
            <form onSubmit={handleSubmitComment}>
              <div className="mb-4">
                <textarea
                  className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:border-primary-500"
                  rows="4"
                  placeholder="Write your comment here..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                ></textarea>
              </div>
              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={submitting || !newComment.trim()}
                  className="flex items-center"
                >
                  {submitting ? (
                    "Posting..."
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faPaperPlane} className="mr-2" />
                      Post Comment
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
