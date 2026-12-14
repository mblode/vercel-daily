"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { SUBSCRIPTION_STATUS_COOKIE, SUBSCRIPTION_TOKEN_COOKIE } from "@/proxy";
import {
  activateSubscription,
  ApiError,
  createSubscription,
  deactivateSubscription,
} from "./api";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export async function subscribeAction(): Promise<{ subscribed: boolean; error?: string }> {
  const jar = await cookies();
  let token = jar.get(SUBSCRIPTION_TOKEN_COOKIE)?.value;

  try {
    if (!token) {
      const created = await createSubscription();
      token = created.token;
    }

    try {
      await activateSubscription(token);
    } catch (error) {
      if (error instanceof ApiError && (error.status === 400 || error.status === 404)) {
        const created = await createSubscription();
        token = created.token;
        await activateSubscription(token);
      } else {
        throw error;
      }
    }

    jar.set(SUBSCRIPTION_TOKEN_COOKIE, token, COOKIE_OPTIONS);
    jar.set(SUBSCRIPTION_STATUS_COOKIE, "active", COOKIE_OPTIONS);
    revalidatePath("/", "layout");
    return { subscribed: true };
  } catch {
    return { subscribed: false, error: "Could not activate subscription. Please try again." };
  }
}

export async function unsubscribeAction(): Promise<{ subscribed: boolean; error?: string }> {
  const jar = await cookies();
  const token = jar.get(SUBSCRIPTION_TOKEN_COOKIE)?.value;

  try {
    if (token) {
      await deactivateSubscription(token);
    }
    jar.set(SUBSCRIPTION_STATUS_COOKIE, "inactive", COOKIE_OPTIONS);
    revalidatePath("/", "layout");
    return { subscribed: false };
  } catch {
    return { subscribed: true, error: "Could not update subscription. Please try again." };
  }
}
