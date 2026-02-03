import React, { useState } from 'react';
import { Comment, User } from '../types';
import UserAvatar from './UserAvatar';

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (content: string) => void;
}

const CommentSection: React.FC<CommentSectionProps> = ({ comments, onAddComment }) => {
  const [newComment, setNewComment] = useState('');
  const [showAll, setShowAll] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment);
      setNewComment('');
    }
  };

  const displayedComments = showAll ? comments : comments.slice(0, 2);

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="mt-4 space-y-4">
      {/* Comments List */}
      {displayedComments.length > 0 && (
        <div className="space-y-3">
          {displayedComments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <UserAvatar src={comment.user.avatar} alt={comment.user.name} size="sm" />
              <div className="flex-1">
                <div className="bg-gray-100 rounded-2xl px-4 py-2">
                  <p className="font-semibold text-sm text-gray-900">{comment.user.name}</p>
                  <p className="text-sm text-gray-800">{comment.content}</p>
                </div>
                <div className="flex items-center gap-4 mt-1 px-4">
                  <span className="text-xs text-gray-500">{formatTimestamp(comment.timestamp)}</span>
                  <button className="text-xs font-semibold text-gray-600 hover:text-blue-600">
                    Like
                  </button>
                  <button className="text-xs font-semibold text-gray-600 hover:text-blue-600">
                    Reply
                  </button>
                  {comment.likes > 0 && (
                    <span className="text-xs text-gray-500">❤️ {comment.likes}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Show More/Less Button */}
      {comments.length > 2 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm font-semibold text-gray-600 hover:text-gray-900"
        >
          {showAll ? 'Show less' : `View ${comments.length - 2} more comment${comments.length - 2 > 1 ? 's' : ''}`}
        </button>
      )}

      {/* Add Comment Form */}
      <form onSubmit={handleSubmit} className="flex gap-2 items-center">
        <UserAvatar
          src="https://ui-avatars.com/api/?name=You&background=3b82f6&color=fff"
          alt="Your avatar"
          size="sm"
        />
        <div className="flex-1 relative">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="w-full bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          />
        </div>
        {newComment.trim() && (
          <button
            type="submit"
            className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
          >
            Post
          </button>
        )}
      </form>
    </div>
  );
};

export default CommentSection;
