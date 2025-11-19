import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../models/educational_content.dart';
import '../widgets/content_card.dart';

class EducationalContentScreen extends StatefulWidget {
  const EducationalContentScreen({super.key});

  @override
  State<EducationalContentScreen> createState() => _EducationalContentScreenState();
}

class _EducationalContentScreenState extends State<EducationalContentScreen> {
  String _selectedCategory = 'All';
  
  final List<EducationalContent> _content = [
    EducationalContent(
      id: '1',
      title: 'Understanding Phishing Attacks',
      description: 'Learn how to identify and protect yourself from phishing attempts.',
      category: 'Phishing',
      duration: '10 min',
      difficulty: 'Beginner',
      imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3',
      isCompleted: false,
    ),
    EducationalContent(
      id: '2',
      title: 'Password Security Best Practices',
      description: 'Create strong passwords and manage them securely.',
      category: 'Security',
      duration: '15 min',
      difficulty: 'Beginner',
      imageUrl: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7',
      isCompleted: true,
    ),
    EducationalContent(
      id: '3',
      title: 'Two-Factor Authentication Guide',
      description: 'Set up 2FA to add an extra layer of security to your accounts.',
      category: 'Security',
      duration: '12 min',
      difficulty: 'Intermediate',
      imageUrl: 'https://images.unsplash.com/photo-1633265486064-086b219458ec',
      isCompleted: false,
    ),
    EducationalContent(
      id: '4',
      title: 'Ransomware: Prevention and Response',
      description: 'Understand ransomware threats and how to protect your data.',
      category: 'Malware',
      duration: '20 min',
      difficulty: 'Advanced',
      imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b',
      isCompleted: false,
    ),
    EducationalContent(
      id: '5',
      title: 'Social Engineering Tactics',
      description: 'Recognize manipulation techniques used by cybercriminals.',
      category: 'Awareness',
      duration: '18 min',
      difficulty: 'Intermediate',
      imageUrl: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f',
      isCompleted: false,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final categories = ['All', ...{..._content.map((c) => c.category)}];
    final filteredContent = _selectedCategory == 'All'
        ? _content
        : _content.where((c) => c.category == _selectedCategory).toList();
    
    return Column(
      children: [
        // Category Filter
        Container(
          padding: const EdgeInsets.symmetric(vertical: 12),
          color: AppColors.secondaryBackground,
          height: 60,
          child: ListView.separated(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            scrollDirection: Axis.horizontal,
            itemCount: categories.length,
            separatorBuilder: (context, index) => const SizedBox(width: 8),
            itemBuilder: (context, index) {
              final category = categories[index];
              final isSelected = _selectedCategory == category;
              return FilterChip(
                label: Text(category),
                selected: isSelected,
                onSelected: (selected) {
                  setState(() {
                    _selectedCategory = category;
                  });
                },
                selectedColor: AppColors.primary,
                backgroundColor: AppColors.mutedBackground,
                labelStyle: TextStyle(
                  color: isSelected ? AppColors.primaryText : AppColors.secondaryText,
                ),
              );
            },
          ),
        ),
        
        // Content List
        Expanded(
          child: ListView.separated(
            padding: const EdgeInsets.all(16),
            itemCount: filteredContent.length,
            separatorBuilder: (context, index) => const SizedBox(height: 16),
            itemBuilder: (context, index) {
              return ContentCard(content: filteredContent[index]);
            },
          ),
        ),
      ],
    );
  }
}
