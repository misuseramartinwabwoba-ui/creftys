import type { HumanReviewTask } from "./types";
export type { HumanReviewTask };
export function submitForReview(task: HumanReviewTask): HumanReviewTask {
  return { ...task, status: "pending" };
}
