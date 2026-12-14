import { cookies } from "next/headers";
import { SUBSCRIPTION_STATUS_COOKIE, SUBSCRIPTION_TOKEN_COOKIE } from "@/proxy";
import { getSubscription } from "./api";

export interface SubscriptionState {
  subscribed: boolean;
  subscribedAt: string | null;
}

export async function getSubscriptionState(): Promise<SubscriptionState> {
  const jar = await cookies();
  const token = jar.get(SUBSCRIPTION_TOKEN_COOKIE)?.value;
  const statusCookie = jar.get(SUBSCRIPTION_STATUS_COOKIE)?.value;

  if (!token || statusCookie !== "active") {
    return { subscribed: false, subscribedAt: null };
  }

  const subscription = await getSubscription(token);
  if (!subscription || subscription.status !== "active") {
    return { subscribed: false, subscribedAt: null };
  }

  return {
    subscribed: true,
    subscribedAt: subscription.subscribedAt,
  };
}
