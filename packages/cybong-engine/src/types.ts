export interface HumanReviewTask {
  id: string
  source: string
  aiSuggestion: unknown
  assignedTo?: string
  status: "pending" | "reviewing" | "approved" | "rejected"
}
