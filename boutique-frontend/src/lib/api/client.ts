import { withLoading } from "@/lib/loading/loadingStore";

export type ApiEnvelope<T> = {
  data: T;
  message?: string;
};

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const readErrorMessage = async (res: Response) => {
  try {
    const body = await res.json();
    if (typeof body?.message === "string") return body.message;
  } catch {
  }
  return `${res.status} ${res.statusText}`.trim();
};

export const apiJson = async <T,>(
  url: string,
  options?: RequestInit & { skipLoader?: boolean },
): Promise<ApiEnvelope<T>> => {
  const req = async () => {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers ?? {}),
      },
      cache: "no-store",
    });

    if (!res.ok) {
      throw new ApiError(await readErrorMessage(res), res.status);
    }

    return (await res.json()) as ApiEnvelope<T>;
  };

  return options?.skipLoader ? req() : withLoading(req());
};
