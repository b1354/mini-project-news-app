
interface ErrorFallbackProps {
  error?: Error;
  resetError: () => void;
}

const ErrorFallback = ({ error, resetError }: ErrorFallbackProps) => {
  return (
    <div role="alert">
      <h2>Something went wrong</h2>
      <p>{error?.message ?? 'An unexpected error occurred.'}</p>

      <button onClick={resetError}>
        Try again
      </button>
    </div>
  );
};

export default ErrorFallback;
