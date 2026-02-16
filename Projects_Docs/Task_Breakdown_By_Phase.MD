# ALiN Experience - Detailed Task Breakdown

**Version:** 1.0  
**Based on:** Sprint Roadmap 2.0  
**Objective:** Granular engineering checklist for execution.

---

## 🏗️ Phase 1: Foundation (Weeks 1-4)
*Goal: Core infrastructure, authentication, and database operational.*

### 🟢 Sprint 1: Project Setup & Auth
*Focus: Environment, CI/CD, and User Management*

#### **Backend (Laravel API)**
- [ ] Initialize Laravel 11 project structure.
- [ ] Configure `sanctum` for API Token Authentication.
- [ ] Set up MySQL connection details (`.env`).
- [ ] Connect Redis for Queues & Caching.
- [ ] Implement `AuthController`:
  - `POST /api/otp/request` (Twilio/local mock)
  - `POST /api/otp/verify` (Issues Sanctum Token)
- [ ] Create User Roles & Permissions (Spatie Permission): `admin`, `branch_manager`, `rider`, `customer`.

#### **Mobile (Expo)**
- [ ] Initialize Expo Managed workflow + TypeScript.
- [ ] Setup `Expo Router` for file-based routing.
- [ ] Integrate `NativeWind` (TailwindCSS) for styling.
- [ ] Create **Auth Screens**:
  - `LoginScreen` (Phone Input).
  - `OtpVerificationScreen`.
- [ ] Setup `Axios` interceptors for JWT injection.

#### **DevOps**
- [ ] Provision staging server (VPS/Cloud).
- [ ] Setup Firebase Project (for Auth & Messaging).
- [ ] Configure GitHub Actions for linting/testing.

**✅ Acceptance Criteria:**
> Rider can request OTP, verify it, and receive a valid JWT token.

---

### 🟢 Sprint 2: Database & Admin Skeleton
*Focus: Models, Migrations, and Basic Admin Pnael*

#### **Backend (Laravel)**
- [ ] Create Migrations:
  - `riders`: `vehicle_type`, `license_no`, `status`
  - `branches`: `lat`, `lng`, `radius`
  - `rider_documents`: `url`, `type`, `verification_status`
- [ ] Define Eloquent Models & Relationships (`Rider hasOne User`).

#### **Web Admin (Filament)**
- [ ] Install FilamentPHP 3.x.
- [ ] Create **Branch Resource**:
  - List View: Table of branches.
  - Create/Edit: Form with Google Maps Pin Picker.
- [ ] Create **Rider Resource**:
  - List View: Filter by status (Pending, Active).
  - View Page: Show profile details placeholder.

**✅ Acceptance Criteria:**
> Admin can log in to Filament to create a Branch and view empty Rider lists.

---

## 🚚 Phase 2: Rider & Dispatch Core (Weeks 5-8)
*Goal: Riders can register, get approved, and the system can handle vehicle types.*

### 🟡 Sprint 3: Driver Onboarding
*Focus: Mobile Registration Flow*

#### **Mobile (Rider App)**
- [ ] **Registration Form**: Name, Email, Vehicle Type dropdown.
- [ ] **Document Upload**:
  - Integration with `expo-image-picker`.
  - Upload to S3/MinIO via Signed URL.
- [ ] **Status Screen**: "Under Review" state handling.
- [ ] **Profile Screen**: View/Edit basics.

#### **Backend (API)**
- [ ] `POST /api/rider/register`: Handle multipart form data.
- [ ] `POST /api/rider/docs`: Secure file upload endpoint.
- [ ] Implement `RiderService`: Status transition logic (`draft` -> `submitted`).

**✅ Acceptance Criteria:**
> New user can complete registration and upload 2 photos. Status changes to "Submitted".

---

### 🟡 Sprint 4: Approval & Vehicle Mgmt
*Focus: Branch Portal Workflow*

#### **Web Admin (Branch Portal)**
- [ ] **Rider Approval Flow**:
  - Document Preview Modal (prevent download, view only).
  - "Approve" button triggers status -> `active`.
  - "Reject" button requires comment input.
- [ ] **Vehicle Type Config**:
  - managed crud for `Motorcycle`, `Van`, `Truck`.
  - Base rates per km/kg config.

#### **Services**
- [ ] Notification Listener: Send "Approved" Push Notification (FCM) when admin clicks approve.

**✅ Acceptance Criteria:**
> Branch Manager can reject a rider with a reason, then Approve them after re-upload.

---

## 📦 Phase 3: Deliveries & Operations (Weeks 9-12)
*Goal: The core business loop - Dispatching jobs to riders.*

### 🔵 Sprint 5: Dispatch Engine
*Focus: Job Creation & Broadcast*

#### **Backend (Core Logic)**
- [ ] **Geo-Spatial Logic**:
  - Implement Haversine formula or MySQL 8 GIS functions.
  - Query: `Find ACTIVE riders within X km of Pickup Point`.
- [ ] **Job Board API**:
  - `POST /api/job`: Create job from admin.
  - `GET /api/jobs/offers`: List for riders.
- [ ] **Redis Queue**:
  - DispatchJob: Pushes notification to filtered rider list.

#### **Web Admin (Branch)**
- [ ] **Create Job Form**:
  - Sender/Receiver details.
  - Map Pin selection.
  - Vehicle Type requirement.
  - "Broadcast Now" action.

**✅ Acceptance Criteria:**
> Admin creates a job -> All active riders within 5km receive a push notification.

---

### 🔵 Sprint 6: Rider Job Lifecycle
*Focus: Acceptance & POD*

#### **Mobile (Rider App)**
- [ ] **Offer Card**: "New Job! 3.5km away - Earn ₱150".
- [ ] **Accept Action**: Race condition handling (Optimistic locking).
- [ ] **Active Job View**:
  - "Pickup" State: Show directions to Branch.
  - "Dropoff" State: Show directions to Customer.
- [ ] **Camera Module**:
  - Capture POD photo.
  - Canvas for E-Signature.

#### **Backend**
- [ ] State Machine: `created` -> `assigned` -> `picked_up` -> `delivered`.
- [ ] `POST /api/job/{id}/pod`: Store proof.

**✅ Acceptance Criteria:**
> Rider accepts job, simulates pickup, takes photo at dropoff, job marks as "Complete".

---

## 🛒 Phase 4: Customer Experience (Weeks 13-16)
*Goal: Public booking interface.*

### 🟣 Sprint 7: Customer Booking
*Focus: Pricing & Creation*

#### **Mobile (Customer App)**
- [ ] **Location Picker**: Google Places Autocomplete.
- [ ] **Pricing Widget**: Call `GET /api/quote` -> Show price.
- [ ] **Booking Form**: Note, Contact Info.
- [ ] **Rider Search UI**: Pulse animation while waiting for assignment.

#### **Backend**
- [ ] Pricing Engine: `(Base + (Distance * Rate) + Surge)`.

**✅ Acceptance Criteria:**
> Customer enters A and B locations, sees price ₱120, creates booking.

---

### 🟣 Sprint 8: Real-Time Tracking
*Focus: Firebase Integration*

#### **Mobile (Rider)**
- [ ] Background Geolocation Task (Expo).
- [ ] Write to Firebase RDB: `/locations/{rider_id}` every 10s.

#### **Mobile (Customer)**
- [ ] Read from Firebase RDB: Listen to assigned rider's coordinates.
- [ ] Animate Marker on MapView.

**✅ Acceptance Criteria:**
> Customer watches Rider icon move on map in real-time.

---

## 💰 Phase 5: Finance & Payments (Weeks 17-20)
*Goal: Revenue collection and Ledger.*

### 🟠 Sprint 9: Online Payments (Maya)
*Focus: Checkout API*

#### **Backend**
- [ ] **Maya Service**:
  - `createCheckout()`: Generate payment URL.
  - `WebhookHandler`: Valldate signature & update job status.
- [ ] **Idempotency**: Prevent double-charging.

#### **Mobile (Customer)**
- [ ] WebView integration for Payment Link.
- [ ] Polling/Socket integration for "Payment Success" confirmation.

**✅ Acceptance Criteria:**
> Customer pays via Card/Wallet, screen auto-updates to "Paid", Job is broadcasted.

---

### 🟠 Sprint 10: The Ledger & COD
*Focus: Internal Accounting*

#### **Backend**
- [ ] **Ledger Table**: Immutable double-entry records.
  - Credit Rider Wallet (Earnings).
  - Debit Platform Commission.
- [ ] **COD Workflow**:
  - New Status: `cod_remittance_pending`.
  - Branch Admin: "Mark as Remitted" button.

**✅ Acceptance Criteria:**
> Completion of ₱200 job credits ₱160 to Rider Wallet (20% comm).

---

## 🚀 Phase 6: Scale & Polish (Weeks 21-24)
*Goal: Production readiness.*

### 🔴 Sprint 11: Payouts
*Focus: Disbursing money*

#### **Mobile (Rider)**
- [ ] **Wallet Screen**: Current Balance, History.
- [ ] **Withdraw Button**: Request payout + Maya details.

#### **HQ Portal**
- [ ] **Payout Audit**: List requests > ₱5,000 for manual review.
- [ ] **Bulk Action**: "Approve Selected" -> Triggers Maya Disbursement.

### 🔴 Sprint 12: Analytics & Launch
*Focus: HQ Insights*

#### **HQ Portal**
- [ ] **Dashboard Widgets**: Map Heatmap, Revenue Charts.
- [ ] **Exports**: CSV Dump for Finance Dept.

#### **QA/Ops**
- [ ] Load Test: 100 concurrent jobs.
- [ ] Penetration Test: API endpoint security.
- [ ] App Store / Play Store Submission.

**✅ Acceptance Criteria:**
> System handles load, apps are approved by stores, Finance signs off on Ledger.
