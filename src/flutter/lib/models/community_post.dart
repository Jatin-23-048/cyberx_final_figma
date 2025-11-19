class CommunityPost {
  final String id;
  final String author;
  final String authorAvatar;
  final String title;
  final String content;
  final DateTime timestamp;
  final int likes;
  final int comments;
  final bool isVerified;

  CommunityPost({
    required this.id,
    required this.author,
    required this.authorAvatar,
    required this.title,
    required this.content,
    required this.timestamp,
    required this.likes,
    required this.comments,
    required this.isVerified,
  });
}
