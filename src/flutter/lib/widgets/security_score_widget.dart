import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

class SecurityScoreWidget extends StatelessWidget {
  const SecurityScoreWidget({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Security Score',
                  style: Theme.of(context).textTheme.headlineSmall,
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  decoration: BoxDecoration(
                    color: AppColors.threatSafe.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    'Good',
                    style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: AppColors.threatSafe,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Row(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Text(
                  '85',
                  style: Theme.of(context).textTheme.displayLarge?.copyWith(
                    color: AppColors.threatSafe,
                  ),
                ),
                Text(
                  '/100',
                  style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                    color: AppColors.secondaryText,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            LinearProgressIndicator(
              value: 0.85,
              backgroundColor: AppColors.mutedBackground,
              valueColor: const AlwaysStoppedAnimation(AppColors.threatSafe),
              minHeight: 8,
              borderRadius: BorderRadius.circular(4),
            ),
            const SizedBox(height: 16),
            Text(
              'Your security practices are strong. Keep up the good work!',
              style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                color: AppColors.secondaryText,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
