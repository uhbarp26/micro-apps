import SimpleLayout from '../components/SimpleLayout';
import SimpleDashboardMetrics from '../components/SimpleDashboardMetrics';
import SimpleAlertsNotifications from '../components/SimpleAlertsNotifications';

export default function HomePage() {
  return (
    <SimpleLayout title="Overview" showExportButton={true}>
      <div className="space-y-8">
        <SimpleDashboardMetrics />
        <SimpleAlertsNotifications />
      </div>
    </SimpleLayout>
  );
}