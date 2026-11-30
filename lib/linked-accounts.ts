import { authClient } from "@/lib/auth-client";

/** A sign-in method; `id` is the account row, which unlinking asks for. */
export type LinkedAccount = { id: string; providerId: string };

let pending: Promise<LinkedAccount[]> | null = null;

/**
 * The signed-in user's sign-in methods (providerId is "credential" for a
 * password, else "google", "github"…). Shared by the Account tab's sections, so
 * opening it sends one request instead of one per section; `fresh` after a
 * change. A failure isn't cached.
 */
export function loadLinkedAccounts(fresh = false): Promise<LinkedAccount[]> {
  if (fresh || !pending) {
    const next = authClient.listAccounts().then((res) => {
      if (res?.error || !res?.data) throw new Error(res?.error?.message ?? "list_accounts_failed");
      return res.data.map(({ id, providerId }) => ({ id, providerId }));
    });
    pending = next;
    next.catch(() => {
      if (pending === next) pending = null;
    });
  }
  return pending;
}
