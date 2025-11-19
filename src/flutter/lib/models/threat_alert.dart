enum ThreatSeverity {
  info,
  low,
  medium,
  high,
}

class ThreatAlert {
  final String id;
  final String title;
  final String description;
  final ThreatSeverity severity;
  final String category;
  final DateTime timestamp;
  final bool isActive;

  ThreatAlert({
    required this.id,
    required this.title,
    required this.description,
    required this.severity,
    required this.category,
    required this.timestamp,
    required this.isActive,
  });
}
