import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../models/community_post.dart';
import '../widgets/community_post_card.dart';

class CommunityScreen extends StatefulWidget {
  const CommunityScreen({super.key});

  @override
  State<CommunityScreen> createState() => _CommunityScreenState();
}

class _CommunityScreenState extends State<CommunityScreen> {
  final List<CommunityPost> _posts = [
    CommunityPost(
      id: '1',
      author: 'Sarah Johnson',
      authorAvatar: 'SJ',
      title: 'New phishing scam targeting mobile users',
      content: 'I received a suspicious SMS claiming to be from my bank. Be careful with any texts asking for personal information.',
      timestamp: DateTime.now().subtract(const Duration(hours: 2)),
      likes: 24,
      comments: 8,
      isVerified: true,
    ),
    CommunityPost(
      id: '2',
      author: 'Michael Chen',
      authorAvatar: 'MC',
      title: 'Best practices for remote work security',
      content: 'Sharing some tips I learned about securing home networks and VPN usage.',
      timestamp: DateTime.now().subtract(const Duration(hours: 5)),
      likes: 42,
      comments: 15,
      isVerified: true,
    ),
    CommunityPost(
      id: '3',
      author: 'Emily Rodriguez',
      authorAvatar: 'ER',
      title: 'Question about password managers',
      content: 'What password manager does everyone recommend? Looking for something secure and user-friendly.',
      timestamp: DateTime.now().subtract(const Duration(hours: 8)),
      likes: 18,
      comments: 23,
      isVerified: false,
    ),
    CommunityPost(
      id: '4',
      author: 'David Park',
      authorAvatar: 'DP',
      title: 'Ransomware attack on local business',
      content: 'A company in our area was hit by ransomware. They didn\'t have proper backups. Learn from their mistake!',
      timestamp: DateTime.now().subtract(const Duration(days: 1)),
      likes: 67,
      comments: 31,
      isVerified: true,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        // New Post Button
        Container(
          padding: const EdgeInsets.all(16),
          color: AppColors.secondaryBackground,
          child: SizedBox(
            width: double.infinity,
            child: ElevatedButton.icon(
              onPressed: () {
                _showNewPostDialog(context);
              },
              icon: const Icon(Icons.add),
              label: const Text('Create New Post'),
            ),
          ),
        ),
        
        // Posts List
        Expanded(
          child: ListView.separated(
            padding: const EdgeInsets.all(16),
            itemCount: _posts.length,
            separatorBuilder: (context, index) => const SizedBox(height: 16),
            itemBuilder: (context, index) {
              return CommunityPostCard(post: _posts[index]);
            },
          ),
        ),
      ],
    );
  }
  
  void _showNewPostDialog(BuildContext context) {
    final titleController = TextEditingController();
    final contentController = TextEditingController();
    
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Create New Post'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: titleController,
              decoration: const InputDecoration(
                labelText: 'Title',
                hintText: 'Enter post title',
              ),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: contentController,
              decoration: const InputDecoration(
                labelText: 'Content',
                hintText: 'Share your thoughts...',
              ),
              maxLines: 4,
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () {
              // TODO: Submit post
              Navigator.pop(context);
            },
            child: const Text('Post'),
          ),
        ],
      ),
    );
  }
}
