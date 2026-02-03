import React, { useState, useEffect, useRef } from 'react';
import { Post, Comment } from '../types';
import PostCard from './PostCard';
import CreatePost from './CreatePost';

const Feed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef<HTMLDivElement>(null);

  // Initialize with some sample posts
  useEffect(() => {
    const initialPosts = generateSamplePosts(5);
    setPosts(initialPosts);
  }, []);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMorePosts();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [hasMore, loading]);

  const loadMorePosts = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const newPosts = generateSamplePosts(3);
      setPosts((prev) => [...prev, ...newPosts]);
      setLoading(false);
      // Simulate end of feed after 20 posts
      if (posts.length >= 20) {
        setHasMore(false);
      }
    }, 1000);
  };

  const handleCreatePost = (content: string, images: string[]) => {
    const newPost: Post = {
      id: Date.now().toString(),
      user: {
        id: 'current-user',
        name: 'You',
        username: 'you',
        avatar: 'https://ui-avatars.com/api/?name=You&background=3b82f6&color=fff',
      },
      content,
      images: images.length > 0 ? images : undefined,
      timestamp: new Date(),
      likes: 0,
      comments: [],
      isLiked: false,
      shares: 0,
    };
    setPosts([newPost, ...posts]);
  };

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleComment = (postId: string, content: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      user: {
        id: 'current-user',
        name: 'You',
        username: 'you',
        avatar: 'https://ui-avatars.com/api/?name=You&background=3b82f6&color=fff',
      },
      content,
      timestamp: new Date(),
      likes: 0,
    };

    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
  };

  const handleShare = (postId: string) => {
    // Placeholder for share functionality
    alert('Share functionality - This would open a share dialog');
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, shares: post.shares + 1 } : post
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 py-6">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Social Feed</h1>
          <p className="text-gray-600">Share your thoughts with the world</p>
        </div>

        {/* Create Post */}
        <CreatePost onCreatePost={handleCreatePost} />

        {/* Posts Feed */}
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
              onComment={handleComment}
              onShare={handleShare}
            />
          ))}
        </div>

        {/* Infinite Scroll Loader */}
        {hasMore && (
          <div ref={observerTarget} className="py-8">
            {loading && (
              <div className="flex flex-col items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600">Loading more posts...</p>
              </div>
            )}
          </div>
        )}

        {/* End of Feed */}
        {!hasMore && (
          <div className="py-8 text-center">
            <p className="text-gray-500 font-medium">You've reached the end of your feed</p>
            <p className="text-gray-400 text-sm mt-2">Check back later for more posts</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper function to generate sample posts
function generateSamplePosts(count: number): Post[] {
  const users = [
    { name: 'Sarah Johnson', username: 'sarahj', avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=ef4444&color=fff' },
    { name: 'Mike Chen', username: 'mikechen', avatar: 'https://ui-avatars.com/api/?name=Mike+Chen&background=10b981&color=fff' },
    { name: 'Emily Rodriguez', username: 'emilyrod', avatar: 'https://ui-avatars.com/api/?name=Emily+Rodriguez&background=f59e0b&color=fff' },
    { name: 'David Kim', username: 'davidk', avatar: 'https://ui-avatars.com/api/?name=David+Kim&background=8b5cf6&color=fff' },
    { name: 'Jessica Taylor', username: 'jesst', avatar: 'https://ui-avatars.com/api/?name=Jessica+Taylor&background=ec4899&color=fff' },
  ];

  const contents = [
    "Just finished an amazing hike! The view from the top was absolutely breathtaking. Nature never ceases to amaze me 🌄",
    "Working on a new project and loving every minute of it. Sometimes the best work happens when you're truly passionate about what you're doing 💻",
    "Coffee and coding - the perfect combination for a productive morning ☕️",
    "Throwback to last summer's road trip. Can't wait to travel again soon!",
    "Learning something new every day. Today's lesson: never stop being curious 📚",
    "Weekend vibes! Who else is ready to relax and recharge? 😊",
    "Just tried this new recipe and it turned out amazing! Cooking is my favorite way to unwind after a long day 🍝",
    "Grateful for the little things in life. Taking a moment to appreciate all the good around us ❤️",
  ];

  const imageUrls = [
    ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
    ['https://images.unsplash.com/photo-1551033406-611cf9a28f67?w=800', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800'],
    ['https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800'],
    [],
    ['https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800'],
  ];

  const posts: Post[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const user = users[Math.floor(Math.random() * users.length)];
    const content = contents[Math.floor(Math.random() * contents.length)];
    const images = Math.random() > 0.5 ? imageUrls[Math.floor(Math.random() * imageUrls.length)] : undefined;
    const timestamp = new Date(now - Math.random() * 7 * 24 * 60 * 60 * 1000); // Random time in past week

    const numComments = Math.floor(Math.random() * 5);
    const comments: Comment[] = [];
    
    for (let j = 0; j < numComments; j++) {
      const commentUser = users[Math.floor(Math.random() * users.length)];
      comments.push({
        id: `${Date.now()}-${i}-${j}`,
        user: { ...commentUser, id: `user-${j}` },
        content: "Great post! Thanks for sharing 😊",
        timestamp: new Date(timestamp.getTime() + Math.random() * 24 * 60 * 60 * 1000),
        likes: Math.floor(Math.random() * 20),
      });
    }

    posts.push({
      id: `${Date.now()}-${i}`,
      user: { ...user, id: `user-${i}` },
      content,
      images,
      timestamp,
      likes: Math.floor(Math.random() * 500),
      comments,
      isLiked: Math.random() > 0.5,
      shares: Math.floor(Math.random() * 100),
    });
  }

  return posts;
}

export default Feed;
