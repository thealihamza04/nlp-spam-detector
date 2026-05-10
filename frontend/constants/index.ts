export interface Suggestion {
  id: string
  label: string
  text: string
  type: 'Spam' | 'Safe'
}

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'

export const SUGGESTIONS: Suggestion[] = [
  {
    id: "lottery",
    label: "Lottery Claim",
    text: "URGENT! Your mobile number has won a £2,000 cash prize! Call 09051111 right now to claim. T&Cs apply.",
    type: "Spam"
  },
  {
    id: "locked",
    label: "Account Locked",
    text: "ALERT: Your bank account has been locked due to suspicious activity. Verify your identity immediately at http://secure-bank-login-update.com.",
    type: "Spam"
  },
  {
    id: "catchup",
    label: "Catch Up",
    text: "Hey, are you free tonight? Let's catch up and grab some dinner. Let me know!",
    type: "Safe"
  },
  {
    id: "project",
    label: "Project Slides",
    text: "Could you please send over the latest project reports and slides for tomorrow's meeting? Thanks!",
    type: "Safe"
  }
]
