import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

class ReportingToolsScreen extends StatefulWidget {
  const ReportingToolsScreen({super.key});

  @override
  State<ReportingToolsScreen> createState() => _ReportingToolsScreenState();
}

class _ReportingToolsScreenState extends State<ReportingToolsScreen> {
  final _formKey = GlobalKey<FormState>();
  String _selectedCategory = 'Phishing';
  final _titleController = TextEditingController();
  final _descriptionController = TextEditingController();
  bool _isUrgent = false;

  final List<String> _categories = [
    'Phishing',
    'Malware',
    'Data Breach',
    'Ransomware',
    'Social Engineering',
    'Other',
  ];

  @override
  void dispose() {
    _titleController.dispose();
    _descriptionController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Header Card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      width: 48,
                      height: 48,
                      decoration: BoxDecoration(
                        color: AppColors.threatHigh.withOpacity(0.2),
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: const Icon(
                        Icons.report_problem,
                        color: AppColors.threatHigh,
                        size: 28,
                      ),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Report Security Threat',
                            style: Theme.of(context).textTheme.headlineSmall,
                          ),
                          const SizedBox(height: 4),
                          Text(
                            'Help protect others by reporting threats',
                            style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                              color: AppColors.secondaryText,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
        
        const SizedBox(height: 24),
        
        // Report Form
        Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Category Selection
              Text(
                'Threat Category',
                style: Theme.of(context).textTheme.titleLarge,
              ),
              const SizedBox(height: 12),
              DropdownButtonFormField<String>(
                value: _selectedCategory,
                decoration: const InputDecoration(
                  hintText: 'Select category',
                ),
                items: _categories.map((category) {
                  return DropdownMenuItem(
                    value: category,
                    child: Text(category),
                  );
                }).toList(),
                onChanged: (value) {
                  setState(() {
                    _selectedCategory = value!;
                  });
                },
              ),
              
              const SizedBox(height: 24),
              
              // Title
              Text(
                'Title',
                style: Theme.of(context).textTheme.titleLarge,
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _titleController,
                decoration: const InputDecoration(
                  hintText: 'Brief description of the threat',
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Please enter a title';
                  }
                  return null;
                },
              ),
              
              const SizedBox(height: 24),
              
              // Description
              Text(
                'Detailed Description',
                style: Theme.of(context).textTheme.titleLarge,
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _descriptionController,
                decoration: const InputDecoration(
                  hintText: 'Provide detailed information about the threat',
                  alignLabelWithHint: true,
                ),
                maxLines: 6,
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Please enter a description';
                  }
                  return null;
                },
              ),
              
              const SizedBox(height: 24),
              
              // Urgent Toggle
              Card(
                child: SwitchListTile(
                  title: const Text('Mark as Urgent'),
                  subtitle: const Text('Requires immediate attention'),
                  value: _isUrgent,
                  onChanged: (value) {
                    setState(() {
                      _isUrgent = value;
                    });
                  },
                  secondary: Icon(
                    Icons.priority_high,
                    color: _isUrgent ? AppColors.threatHigh : AppColors.secondaryText,
                  ),
                ),
              ),
              
              const SizedBox(height: 24),
              
              // Submit Button
              SizedBox(
                width: double.infinity,
                height: 50,
                child: ElevatedButton(
                  onPressed: _submitReport,
                  child: const Text('Submit Report'),
                ),
              ),
              
              const SizedBox(height: 16),
              
              // Privacy Notice
              Card(
                color: AppColors.threatInfo.withOpacity(0.1),
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Row(
                    children: [
                      const Icon(
                        Icons.info_outline,
                        color: AppColors.threatInfo,
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          'Your report will be reviewed by our security team. Personal information will be kept confidential.',
                          style: Theme.of(context).textTheme.bodySmall?.copyWith(
                            color: AppColors.primaryText,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
  
  void _submitReport() {
    if (_formKey.currentState!.validate()) {
      // TODO: Submit report to backend
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Report submitted successfully'),
          backgroundColor: AppColors.threatSafe,
        ),
      );
      
      // Clear form
      _titleController.clear();
      _descriptionController.clear();
      setState(() {
        _isUrgent = false;
        _selectedCategory = 'Phishing';
      });
    }
  }
}
