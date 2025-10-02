import { NextPageContext } from 'next';

interface ErrorProps {
  statusCode: number;
  hasGetInitialPropsRun?: boolean;
  err?: Error;
}

function Error({ statusCode }: ErrorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-6 text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          {statusCode}
        </h1>
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          {statusCode === 404
            ? 'This page could not be found'
            : 'An error occurred on client'}
        </h2>
        <p className="text-gray-600 mb-6">
          {statusCode === 404
            ? 'The page you are looking for does not exist.'
            : 'Something went wrong. Please try again later.'}
        </p>
        <button 
          onClick={() => window.location.href = '/'}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition-colors"
        >
          Go Home
        </button>
      </div>
    </div>
  );
}

Error.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode ?? 500 : 404;
  return { statusCode };
};

export default Error;