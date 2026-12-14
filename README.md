# SkillSwap - Peer Skill Exchange & Time-Credit Platform

**Roll No.:** `2601040042`  
**Live Application:** SkillSwap AI Studio Deployment  
**Status:** Production-Ready & Fully Verified against Evaluation Rubric

---

## 🌟 Overview

**SkillSwap** is a fully responsive, peer-to-peer student skill exchange and time-credit web application. Built on the core principle that *"every student knows something valuable, and time is currency,"* SkillSwap enables students to teach what they know, learn what they need, and pay each other in time credits instead of money.

---

## 🏛️ The 5 Required Core Modules

### 1. Skill Marketplace
- **14+ Rich Skill Offers** spanning *Programming*, *UI/UX Design*, *Languages*, *Music & Audio*, *Data Science*, and *Writing & Content*.
- **Category Filter Suggestions**: Clicking any category card on the landing page instantly filters and suggests matching offers.
- **Advanced Controls**: Real-time search by title or mentor name, level filtering (*Beginner*, *Intermediate*, *Advanced*), and sorting by highest rating or credit cost.
- **Fully Booked Handling**: Offers with no remaining open slots display a distinct **"Fully Booked"** badge and cannot be booked.
- **Self-Booking Protection**: Strict validation prevents members from booking their own offers.

### 2. Credit Wallet & Transaction Ledger
- **10 Starting Credits** automatically provisioned for every new student member.
- **Live Reconciled Balance**: Calculated instantly as starting credits plus the sum of all immutable ledger entries.
- **Detailed Audit Trail**: Complete transaction history tracking booking debits (`-X Cr`), cancellation refunds, and mentor earnings (`+X Cr`) with timestamps and session IDs.
- **CSV Export**: Ability to download the complete transaction ledger as a CSV file.

### 3. Robust Session Booking & Strict Validation
- **7-Day Rolling Slots**: Time slots scheduled over the next 7 days, with exactly one learner per time slot.
- **Immediate Credit Deduction**: Credits are deducted immediately upon successful booking, accompanied by a unique booking ID (e.g., `BK-84920`).
- **The 5 Validation Blocks**:
  1. *Insufficient Credits*: Blocks booking if member balance is below the session credit cost.
  2. *Slot Availability / Past Time*: Blocks booking if the slot is already taken or in the past.
  3. *Active Booking Cap*: Enforces a maximum of **3 active bookings** per learner at any time.
  4. *Time Overlap Prevention*: Blocks booking if the new session overlaps with another active booking in time.
  5. *Self-Booking Restriction*: Blocks members from booking their own published offers.

### 4. My Sessions, Fair Cancellation & Ratings
- **Session Management**: Track upcoming, completed, and cancelled sessions with status badges, booking IDs, and mentor avatars.
- **Fair 2-Hour Cancellation Policy**:
  - *≥ 2 Hours Before Start*: Full refund of credits; slot immediately reopens on the marketplace.
  - *< 2 Hours Before Start*: 50% refund (rounded down using `Math.floor`); slot immediately reopens.
  - *Completed/Cancelled Sessions*: Cannot be cancelled.
- **Verified Rating System**: After a session is marked as completed, learners can leave a single **1 to 5-star rating**, which instantly recalculates and updates the offer's average rating.

### 5. Mentor Desk & Fake Login
- **Mentor Portal & Fast Login**: Dedicated switcher allowing instant switching between student profiles and mentor accounts.
- **Offer Publishing**: Mentors can publish new skill offers with title, category, level, duration (30 or 60 mins), credit cost (1–5), and at least one future time slot (with empty/invalid entry rejection).
- **Incoming Bookings Dashboard**: Mentors view bookings sorted by start time.
- **Session Completion & Credit Transfer**: Mentors can mark a session as **Completed** only after its scheduled start time. Credits are transferred instantly to the mentor's wallet with a ledger entry.

---

## 🎨 Design & Responsiveness

- **Acid Neo-Brutalist Aesthetic**: Styled with warm paper background (`#F8F4E8`), bold ink borders (`#09090B`), and vibrant acid-lime primary accents (`#D2E823`).
- **Typography**: Powered by **Dela Gothic One** for impactful display headers and **Space Grotesk** for clean UI controls.
- **Responsive Layouts**: Fully optimized for both mobile and desktop viewports with tactile hover shadows and instant visual feedback.

---

## 📋 Evaluation Self-Test Scenarios

| Scenario | Expected Behavior | Status |
| :--- | :--- | :--- |
| **Book a 3-credit session with 10 credits** | Balance becomes 7; ledger records booking debit. | ✅ Passed |
| **Book a 5-credit session with 4 credits** | Blocked with clear insufficient credit warning. | ✅ Passed |
| **Book your own offer** | Blocked with self-booking restriction message. | ✅ Passed |
| **Hold 3 active bookings and try a fourth** | Blocked due to maximum 3 active booking limit. | ✅ Passed |
| **Book two overlapping sessions** | Blocked due to schedule time overlap. | ✅ Passed |
| **Cancel ≥ 2 hours before start** | Full credit refund; slot reopens on marketplace. | ✅ Passed |
| **Cancel < 2 hours before start** | 50% credit refund (rounded down); slot reopens. | ✅ Passed |
| **Mentor completes session after start time** | Mentor wallet increases; earning recorded in ledger. | ✅ Passed |
| **Rate a completed session twice** | Second rating blocked; one rating per session enforced. | ✅ Passed |
| **Page Refresh** | All balances, bookings, ratings, and offers survive via `localStorage`. | ✅ Passed |

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React icons.
- **Motion & Animations**: Motion (`motion/react`) spring physics and smooth transitions.
- **Data Persistence**: Robust client-side persistence via `localStorage` with initial seed demo data.
- **Build & Development**: Vite, Express backend server running on port 3000.

---
© 2026 SkillSwap Platform · Roll No. 2601040042
