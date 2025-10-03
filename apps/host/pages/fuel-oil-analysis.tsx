import SimpleLayout from '../components/SimpleLayout';

export default function FuelOilAnalysis() {
  return (
    <SimpleLayout title="Fuel Oil Analysis" showExportButton={true}>
      <div className="space-y-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Fuel Oil Analysis</h2>
          <p className="text-gray-600 mb-4">
            Monitor and analyze fuel oil quality parameters across your fleet.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-medium text-gray-900">Latest Analysis</h3>
              <p className="text-sm text-gray-600 mt-1">87 Quality Index</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-medium text-gray-900">Samples Processed</h3>
              <p className="text-sm text-gray-600 mt-1">124 this month</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="font-medium text-gray-900">Pending Analysis</h3>
              <p className="text-sm text-gray-600 mt-1">18 samples</p>
            </div>
          </div>
        </div>
      </div>
    </SimpleLayout>
  );
}