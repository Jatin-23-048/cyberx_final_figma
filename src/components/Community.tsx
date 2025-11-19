import { useState, useEffect } from "react";
import { MessageSquare, ThumbsUp, Reply, Send, Plus, Search, Hash } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import StorageService, { CommunityPost } from "../services/StorageService";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner@2.0.3";

export function Community() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [isPostDetailOpen, setIsPostDetailOpen] = useState(false);
  
  // Create post form
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("Discussion");
  const [newPostTags, setNewPostTags] = useState("");
  
  // Reply form
  const [replyContent, setReplyContent] = useState("");
  
  const { user, updateUser } = useAuth();

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    const loadedPosts = StorageService.getCommunityPosts();
    setPosts(loadedPosts);
  };

  const handleCreatePost = () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    const tags = newPostTags.split(',').map(tag => tag.trim()).filter(tag => tag);
    StorageService.createPost(newPostTitle, newPostContent, newPostCategory, tags);
    
    // Update user community points
    if (user) {
      updateUser({ communityPoints: user.communityPoints + 10 });
    }
    
    loadPosts();
    toast.success("Post created successfully! +10 Community Points");
    
    // Reset form
    setNewPostTitle("");
    setNewPostContent("");
    setNewPostCategory("Discussion");
    setNewPostTags("");
    setIsCreatePostOpen(false);
  };

  const handleLike = (postId: number) => {
    StorageService.toggleLike(postId);
    loadPosts();
    const post = posts.find(p => p.id === postId);
    toast.success(post?.liked ? "Like removed" : "Post liked!");
  };

  const handleReply = () => {
    if (!replyContent.trim() || !selectedPost) return;
    
    StorageService.addReply(selectedPost.id, replyContent);
    
    // Update user community points
    if (user) {
      updateUser({ communityPoints: user.communityPoints + 5 });
    }
    
    loadPosts();
    setReplyContent("");
    toast.success("Reply posted! +5 Community Points");
    
    // Refresh selected post
    const updatedPosts = StorageService.getCommunityPosts();
    const updatedPost = updatedPosts.find(p => p.id === selectedPost.id);
    if (updatedPost) {
      setSelectedPost(updatedPost);
    }
  };

  const handleViewPost = (post: CommunityPost) => {
    setSelectedPost(post);
    setIsPostDetailOpen(true);
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || post.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["Discussion", "Question", "Threat Alert", "Best Practices", "News"];

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Community</h2>
          <p className="text-muted-foreground">Connect with cybersecurity enthusiasts</p>
        </div>
        <Dialog open={isCreatePostOpen} onOpenChange={setIsCreatePostOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Post
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Post</DialogTitle>
              <DialogDescription>
                Share your thoughts, questions, or discoveries with the community
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="What's your post about?"
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={newPostCategory} onValueChange={setNewPostCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  placeholder="Share your thoughts..."
                  className="min-h-32"
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input
                  id="tags"
                  placeholder="phishing, security, tips"
                  value={newPostTags}
                  onChange={(e) => setNewPostTags(e.target.value)}
                />
              </div>

              <Button onClick={handleCreatePost} className="w-full">
                Create Post
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <MessageSquare className="h-6 w-6 mx-auto mb-2 text-blue-600" />
            <p className="text-xl font-bold">{posts.length}</p>
            <p className="text-xs text-muted-foreground">Total Posts</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <ThumbsUp className="h-6 w-6 mx-auto mb-2 text-green-600" />
            <p className="text-xl font-bold">{posts.reduce((sum, p) => sum + p.likes, 0)}</p>
            <p className="text-xs text-muted-foreground">Total Likes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Reply className="h-6 w-6 mx-auto mb-2 text-purple-600" />
            <p className="text-xl font-bold">{posts.reduce((sum, p) => sum + p.replies, 0)}</p>
            <p className="text-xs text-muted-foreground">Total Replies</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search discussions..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(cat => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleViewPost(post)}>
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarImage src={post.avatar} />
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{post.author}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{post.time}</span>
                    </div>
                    <CardTitle className="text-lg mb-2">{post.title}</CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.content}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 flex-wrap mb-3">
                  <Badge variant="outline">{post.category}</Badge>
                  {post.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      <Hash className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLike(post.id);
                    }}
                    className={post.liked ? "text-blue-600" : ""}
                  >
                    <ThumbsUp className={`h-4 w-4 mr-1 ${post.liked ? 'fill-blue-600' : ''}`} />
                    {post.likes}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Reply className="h-4 w-4 mr-1" />
                    {post.replies}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No posts found</p>
              <Button className="mt-4" onClick={() => setIsCreatePostOpen(true)}>
                Create the first post
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Post Detail Dialog */}
      <Dialog open={isPostDetailOpen} onOpenChange={setIsPostDetailOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          {selectedPost && (
            <div className="space-y-6">
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <Avatar>
                    <AvatarImage src={selectedPost.avatar} />
                    <AvatarFallback>{selectedPost.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{selectedPost.author}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{selectedPost.time}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{selectedPost.title}</h3>
                    <p className="text-sm text-muted-foreground">{selectedPost.content}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap mb-4">
                  <Badge variant="outline">{selectedPost.category}</Badge>
                  {selectedPost.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      <Hash className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(selectedPost.id)}
                    className={selectedPost.liked ? "text-blue-600" : ""}
                  >
                    <ThumbsUp className={`h-4 w-4 mr-1 ${selectedPost.liked ? 'fill-blue-600' : ''}`} />
                    {selectedPost.likes}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Reply className="h-4 w-4 mr-1" />
                    {selectedPost.replies}
                  </Button>
                </div>
              </div>

              {/* Replies Section */}
              <div className="border-t pt-6">
                <h4 className="font-semibold mb-4">Replies ({selectedPost.replies})</h4>
                
                {selectedPost.replies_data && selectedPost.replies_data.length > 0 ? (
                  <div className="space-y-4 mb-6">
                    {selectedPost.replies_data.map((reply) => (
                      <div key={reply.id} className="flex gap-3 p-3 rounded-lg border">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={reply.avatar} />
                          <AvatarFallback>{reply.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-sm">{reply.author}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{reply.time}</span>
                          </div>
                          <p className="text-sm">{reply.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground mb-6">No replies yet. Be the first to reply!</p>
                )}

                {/* Reply Form */}
                <div className="space-y-2">
                  <Label>Add a reply</Label>
                  <Textarea
                    placeholder="Share your thoughts..."
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    className="min-h-24"
                  />
                  <Button onClick={handleReply} disabled={!replyContent.trim()}>
                    <Send className="h-4 w-4 mr-2" />
                    Post Reply
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
