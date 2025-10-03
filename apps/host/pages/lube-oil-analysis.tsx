import SimpleLayout from '../components/SimpleLayout';

export default function LubeOilAnalysis() {
  return (
    <SimpleLayout title="Lube Oil Analysis" showExportButton={true}>
      <div className="space-y-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Lube Oil Analysis</h2>
          <p className="text-gray-600 mb-4">
            Track lubricating oil condition and machinery health indicators.
          </p>
          <div className="bg-cyan-50 p-4 rounded-lg border border-cyan-200">
            <p className="text-sm text-cyan-800">
              <strong>18 samples</strong> pending analysis across the fleet.
            </p>
          </div>
        </div>
      </div>
    </SimpleLayout>
  );
}