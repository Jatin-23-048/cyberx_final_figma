import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../models/threat_alert.dart';

class RecentAlertsWidget extends StatelessWidget {
  const RecentAlertsWidget({super.key});

  @override
  Widget build(BuildContext context) {
    final alerts = [
      _AlertItem(
        title: 'Critical Ransomware Attack',
        time: '2h ago',
        severity: ThreatSeverity.high,
      ),
      _AlertItem(
        title: 'Phishing Campaign Detected',
        time: '5h ago',
        severity: ThreatSeverity.medium,
      ),
      _AlertItem(
        title: 'Software Vulnerability Patched',
        time: '8h ago',
        severity: ThreatSeverity.low,
      ),
    ];

    return Card(
      child: ListView.separated(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        itemCount: alerts.length,
        separatorBuilder: (context, index) => const Divider(height: 1),
        itemBuilder: (context, index) {
          final alert = alerts[index];
          return ListTile(
            leading: Container(
              width: 40,
              height: 40,
              decoration: BoxDecoration(
                color: _getSeverityColor(alert.severity).withOpacity(0.2),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Icon(
                Icons.warning_amber,
                color: _getSeverityColor(alert.severity),
              ),
            ),
            title: Text(alert.title),
            subtitle: Text(alert.time),
            trailing: const Icon(Icons.chevron_right),
            onTap: () {},
          );
        },
      ),
    );
  }

  Color _getSeverityColor(ThreatSeverity severity) {
    switch (severity) {
      case ThreatSeverity.high:
        return AppColors.threatHigh;
      case ThreatSeverity.medium:
        return AppColors.threatMedium;
      case ThreatSeverity.low:
        return AppColors.threatLow;
      case ThreatSeverity.info:
        return AppColors.threatInfo;
    }
  }
}

class _AlertItem {
  final String title;
  final String time;
  final ThreatSeverity severity;

  _AlertItem({
    required this.title,
    required this.time,
    required this.severity,
  });
}
