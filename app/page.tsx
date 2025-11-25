"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  const [localhostUrl, setLocalhostUrl] = useState("");
  const [tunnelUrl, setTunnelUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setTunnelUrl("");

    try {
      const response = await fetch("/api/tunnel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: localhostUrl }),
      });

      const data = await response.json();

      if (response.ok) {
        setTunnelUrl(data.tunnelUrl);
      } else {
        setError(data.error || "Failed to create tunnel");
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col items-center gap-8 py-32 px-16 bg-white dark:bg-black rounded-lg shadow-lg">
        <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
          Tunnelify
        </h1>
        <p className="text-center text-zinc-600 dark:text-zinc-400">
          Enter your localhost URL to make it globally accessible
        </p>
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <Input
            type="url"
            placeholder="http://localhost:3000"
            value={localhostUrl}
            onChange={(e) => setLocalhostUrl(e.target.value)}
            required
          />
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creating Tunnel..." : "Make Global"}
          </Button>
        </form>
        {error && (
          <p className="text-red-500 text-center">{error}</p>
        )}
        {tunnelUrl && (
          <div className="w-full">
            <a
              href={tunnelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-blue-600 dark:text-blue-400 underline break-all text-lg font-medium"
            >
              {tunnelUrl}
            </a>
          </div>
        )}
      </main>
    </div>
  );
}
