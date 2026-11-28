export default function Loading({ message = 'Loading...' }) {
  return (
    <div className="py-6 text-center text-sm text-gray-600" role="status">
      <p>{message}</p>
    </div>
  );
}
