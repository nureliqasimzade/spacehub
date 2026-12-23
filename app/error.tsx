"use client";

interface ErrorProps {
    error: Error;
    retry: () => void;
}

export default function ErrorPage({ retry }: ErrorProps) {
    return (
        <div className="px-4 py-24 text-center">
            <h1 className="text-3xl font-bold text-red-300">Something went wrong!</h1>

            <p className="my-5 text-muted">We could not load this page.</p>

            <button
                onClick={() => retry()}
                className="rounded-lg bg-primary px-6 py-3 font-semibold text-space"
            >
                Try Again
            </button>
        </div>
    );
}
