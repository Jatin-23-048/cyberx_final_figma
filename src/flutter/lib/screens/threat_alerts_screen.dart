import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../models/threat_alert.dart';
import '../widgets/threat_alert_card.dart';

class ThreatAlertsScreen extends StatefulWidget {
  const ThreatAlertsScreen({super.key});

  @override
  State<ThreatAlertsScreen> createState() => _ThreatAlertsScreenState();
}

class _ThreatAlertsScreenState extends State<ThreatAlertsScreen> {
  String _selectedFilter = 'All';
  
  final List<ThreatAlert> _alerts = [
    ThreatAlert(
      id: '1',
      title: 'Critical Ransomware Attack',
      description: 'New ransomware variant targeting healthcare systems. Immediate action required.',
      severity: ThreatSeverity.high,
      category: 'Malware',
      timestamp: DateTime.now().subtract(const Duration(hours: 2)),
      isActive: true,
    ),
    ThreatAlert(
      id: '2',
      title: 'Phishing Campaign Detected',
      description: 'Widespread phishing emails impersonating major banks. Be cautious of suspicious links.',
      severity: ThreatSeverity.medium,
      category: 'Phishing',
      timestamp: DateTime.now().subtract(const Duration(hours: 5)),
      isActive: true,
    ),
    ThreatAlert(
      id: '3',
      title: 'Software Vulnerability Patched',
      description: 'Critical security update available for popular web browsers. Update recommended.',
      severity: ThreatSeverity.low,
      category: 'Vulnerability',
      timestamp: DateTime.now().subtract(const Duration(hours: 8)),
      isActive: true,
    ),
    ThreatAlert(
      id: '4',
      title: 'Data Breach Notification',
      description: 'Major social media platform reported unauthorized access. Change your password.',
      severity: ThreatSeverity.high,
      category: 'Data Breach',
      timestamp: DateTime.now().subtract(const Duration(days: 1)),
      isActive: false,
    ),
    ThreatAlert(
      id: '5',
      title: 'Security Best Practices',
      description: 'Enable two-factor authentication on all important accounts for enhanced security.',
      severity: ThreatSeverity.info,
      category: 'Advisory',
      timestamp: DateTime.now().subtract(const Duration(days: 2)),
      isActive: true,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final filteredAlerts = _selectedFilter == 'All'
        ? _alerts
        : _alerts.where((alert) => 
            _selectedFilter == 'Active' ? alert.isActive : !alert.isActive
          ).toList();
    
    return Column(
      children: [
        // Filter Chips
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          color: AppColors.secondaryBackground,
          child: Row(
            children: [
              _buildFilterChip('All'),
              const SizedBox(width: 8),
              _buildFilterChip('Active'),
              const SizedBox(width: 8),
              _buildFilterChip('Resolved'),
            ],
          ),
        ),
        
        // Alerts List
        Expanded(
          child: filteredAlerts.isEmpty
              ? Center(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(
                        Icons.security,
                        size: 64,
                        color: AppColors.secondaryText,
                      ),
                      const SizedBox(height: 16),
                      Text(
                        'No alerts found',
                        style: Theme.of(context).textTheme.titleLarge?.copyWith(
                          color: AppColors.secondaryText,
                        ),
                      ),
                    ],
                  ),
                )
              : ListView.separated(
                  padding: const EdgeInsets.all(16),
                  itemCount: filteredAlerts.length,
                  separatorBuilder: (context, index) => const SizedBox(height: 12),
                  itemBuilder: (context, index) {
                    return ThreatAlertCard(alert: filteredAlerts[index]);
                  },
                ),
        ),
      ],
    );
  }
  
  Widget _buildFilterChip(String label) {
    final isSelected = _selectedFilter == label;
    return FilterChip(
      label: Text(label),
      selected: isSelected,
      onSelected: (selected) {
        setState(() {
          _selectedFilter = label;
        });
      },
      selectedColor: AppColors.primary,
      backgroundColor: AppColors.mutedBackground,
      labelStyle: TextStyle(
        color: isSelected ? AppColors.primaryText : AppColors.secondaryText,
      ),
    );
  }
}
