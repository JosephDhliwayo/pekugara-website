const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
)

export default function DocsPage() {
  const sections = [
    { id: 'what',     label: '1. What is Pekugara?' },
    { id: 'why',      label: '2. Why Use Pekugara?' },
    { id: 'start',    label: '3. Getting Started' },
    { id: 'students', label: '4. For Renters' },
    { id: 'landlords',label: '5. For Landlords' },
    { id: 'safety',   label: '6. Safety & Moderation' },
    { id: 'account',  label: '7. Account & Profile' },
    { id: 'notifs',   label: '8. Notifications' },
    { id: 'faq',      label: '9. FAQ' },
  ]

  return (
    <div className="docs-page">
      {/* Header */}
      <div className="docs-header">
        <a href="/" className="docs-back">← Back to Pekugara</a>
        <div className="docs-title-wrap">
          <img src="/icon.png" alt="Pekugara" className="docs-logo" />
          <div>
            <h1>User Documentation</h1>
            <p>Version 1.0.0 · Student housing, simplified.</p>
          </div>
          <a
            href="/pekugara-user-documentation.pdf"
            download="Pekugara-User-Documentation.pdf"
            className="docs-download-btn"
          >
            <DownloadIcon /> Download PDF
          </a>
        </div>
      </div>

      <div className="docs-body">
        {/* Sidebar TOC */}
        <aside className="docs-toc">
          <p className="docs-toc-title">Table of Contents</p>
          <nav>
            {sections.map(s => (
              <a key={s.id} href={`#${s.id}`} className="docs-toc-link">{s.label}</a>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="docs-content">

          {/* 1 */}
          <section id="what" className="docs-section">
            <h2>1. What is Pekugara?</h2>
            <p>
              Pekugara is an award-winning rental housing app that connects renters across Zimbabwe,
              including university and college students, with verified landlords offering affordable,
              safe accommodation.
              The name <em>Pekugara</em> comes from the Shona word meaning <em>"a place to stay"</em>,
              and that is exactly what the platform delivers.
            </p>
            <div className="docs-note">
              Pekugara was named <strong>1st Runner Up, Upcoming Mobile App (Local Development)</strong> at the
              Zimbabwe ICT Excellence Awards on 4 December 2026, presented by the Ministry of ICT, Postal &amp; Courier Services.
            </div>
            <p>
              Whether you are a renter or student searching for a safe, affordable place to stay, or a
              landlord looking to fill your property with reliable tenants, Pekugara provides a trusted,
              transparent, and easy-to-use environment to make that connection happen.
            </p>
          </section>

          {/* 2 */}
          <section id="why" className="docs-section">
            <h2>2. Why Use Pekugara?</h2>

            <h3>For Renters</h3>
            <p>
              Finding accommodation in Zimbabwe has traditionally been stressful, unreliable,
              and unsafe. Pekugara solves this by:
            </p>
            <ul>
              <li><strong>Verified listings only</strong>: every property is reviewed and approved by the Pekugara moderation team before appearing in the feed. No fake listings.</li>
              <li><strong>Verified landlords</strong>: landlords can earn a verified badge after identity review, giving renters confidence in who they are dealing with.</li>
              <li><strong>Transparent pricing</strong>: rent prices are always displayed upfront. One small 30-day pass ($2 for students, $3 for other renters) is the only fee Pekugara charges you.</li>
              <li><strong>Direct communication</strong>: message landlords in the app or call them directly. No third-party agents, no commissions.</li>
              <li><strong>Safe environment</strong>: a built-in reporting and blocking system protects renters from harassment or fraud.</li>
              <li><strong>Map view</strong>: see listings on a map, and students can see the distance to their campus.</li>
              <li><strong>Reviews</strong>: read ratings of properties and landlords from other renters.</li>
            </ul>

            <h3>For Landlords</h3>
            <ul>
              <li><strong>Free listings</strong>: post your property to thousands of renters actively searching for housing, at no cost.</li>
              <li><strong>Organised bookings</strong>: all viewing requests and tenant confirmations are managed in one place.</li>
              <li><strong>Pre-qualified leads</strong>: renters pay for a pass before they can see your address or contact you, so the people who reach out are serious.</li>
              <li><strong>Verified badge</strong>: get a verification badge that increases renter trust and improves listing visibility.</li>
              <li><strong>Private contact details</strong>: your phone number and exact address are only shown to renters with an active pass, and you can always talk in the in-app chat.</li>
              <li><strong>Occupancy tracking</strong>: see at a glance how many spots are filled and how many are still available.</li>
            </ul>
          </section>

          {/* 3 */}
          <section id="start" className="docs-section">
            <h2>3. Getting Started</h2>

            <h3>3.1 Creating an Account</h3>
            <ol>
              <li>Open the Pekugara app.</li>
              <li>On the Welcome screen, tap:
                <ul>
                  <li><strong>"Find a Room"</strong>: to register as a renter. If you are a student, switch on "I'm a student" and pick your university to get the $2 student price and campus-distance search.</li>
                  <li><strong>"List your property"</strong>: to register as a landlord.</li>
                  <li><strong>"I already have an account"</strong>: to log in.</li>
                </ul>
              </li>
              <li>Fill in your details: name, phone number or email, and a password. Students also choose their university.</li>
              <li>Read and accept the <strong>Terms of Service and EULA</strong>.</li>
              <li>Tap <strong>"Create Account"</strong>.</li>
            </ol>
            <div className="docs-note">
              Your account is created instantly. Renters can browse listings immediately. Landlords can post listings immediately, but listings require admin approval before going live.
            </div>

            <h3>3.2 Logging In</h3>
            <ol>
              <li>Tap <strong>"I already have an account"</strong> on the Welcome screen.</li>
              <li>Enter your registered <strong>phone number or email</strong> and your <strong>password</strong>.</li>
              <li>Tap <strong>"Log in"</strong>. You can also turn on Face ID or fingerprint login from your Account tab.</li>
            </ol>

            <h3>3.3 Account Verification</h3>
            <p>
              Getting <strong>verified</strong> adds a visible badge to your profile and increases trust with other users.
            </p>
            <ul>
              <li><strong>Renters:</strong> Account → Account Verification → submit supporting details.</li>
              <li><strong>Landlords:</strong> Account → Account Verification → admin reviews property and identity details.</li>
            </ul>
            <p>Once approved, a green <strong>Verified</strong> badge will appear on your profile and listings.</p>
          </section>

          {/* 4 */}
          <section id="students" className="docs-section">
            <h2>4. For Renters</h2>
            <p>Renters have six tabs: <strong>Home</strong>, <strong>Sharing</strong>, <strong>Map</strong>, <strong>Saved</strong>, <strong>Messages</strong> and <strong>Account</strong>.</p>

            <h3>4.1 Browsing the Home Feed</h3>
            <p>After logging in, you land on the <strong>Home</strong> screen with <strong>Featured Listings</strong> at the top and <strong>All Listings</strong> below. Every listing has been approved by our team.</p>
            <ul>
              <li>Use the <strong>search bar</strong> to search by city, suburb or area.</li>
              <li>Use the <strong>filter chips</strong> to show only Furnished, WiFi, Parking, Bills included or Ensuite places.</li>
              <li>Pull down to <strong>refresh</strong> listings.</li>
            </ul>

            <h3>4.2 Map</h3>
            <p>Open the <strong>Map</strong> tab to see listings on a map and find places in the area you want. Exact pins and full addresses are shown once you have an active pass.</p>

            <h3>4.3 Saving Listings</h3>
            <p>Tap the <strong>heart icon</strong> on any listing card to save it. Access saved listings from the <strong>Saved</strong> tab.</p>

            <h3>4.4 Viewing a Listing in Detail</h3>
            <p>Tap any listing card to see the full detail screen: photo gallery, price, rooms, amenities, reviews, the landlord card and available actions. Without a pass you see the city; the full address and map unlock with a pass.</p>

            <h3>4.5 The 30-Day Pass (Booking Fee)</h3>
            <p>One small payment gives you a <strong>30-day pass</strong> that unlocks, on every listing:</p>
            <ul>
              <li>full addresses and map locations,</li>
              <li>messaging and calling landlords,</li>
              <li>viewing requests, and</li>
              <li>messaging people who posted sharing ads.</li>
            </ul>
            <div className="docs-table-wrap">
              <table>
                <thead><tr><th>Who</th><th>Price for 30 days</th></tr></thead>
                <tbody>
                  <tr><td>Students (you chose your university when you signed up)</td><td><strong>$2 USD</strong></td></tr>
                  <tr><td>All other renters</td><td><strong>$3 USD</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>The student price applies for 4 years from when your account was created. The app always shows your price before you pay.</p>

            <h3>4.6 Paying with EcoCash</h3>
            <ol>
              <li>On any listing, tap <strong>"Unlock all locations"</strong>, or try to message or call a landlord. The Booking Fee screen opens and shows your price.</li>
              <li>Enter your <strong>EcoCash number</strong> (077 or 078) and tap <strong>"Pay $2"</strong> or <strong>"Pay $3"</strong>.</li>
              <li>A payment prompt appears on your phone. Enter your <strong>EcoCash PIN</strong> on that prompt. Pekugara never sees your PIN.</li>
              <li>Keep the screen open. The app confirms the payment automatically and unlocks everything.</li>
            </ol>
            <div className="docs-note">
              Payments are processed securely by Pesepay. If the prompt does not arrive, the app explains what went wrong and you can try again or choose <strong>"Pay on the website instead"</strong>.
            </div>

            <h3>4.7 Requesting a Viewing</h3>
            <ol>
              <li>With an active pass, open a listing and tap <strong>"Request a Viewing"</strong>.</li>
              <li>Write a short message (for example, when you are available).</li>
              <li>Tap <strong>"Send Request"</strong>. You are notified when the landlord confirms or declines.</li>
            </ol>

            <h3>4.8 Messaging and Calling Landlords</h3>
            <p>With an active pass, every listing shows two buttons:</p>
            <ul>
              <li><strong>Message</strong>: opens an in-app chat. All conversations are in the <strong>Messages</strong> tab.</li>
              <li><strong>Call</strong>: calls the landlord's phone directly.</li>
            </ul>
            <p>Once a landlord confirms your booking, your Home screen shows your confirmed housing with Message and Call buttons for your landlord.</p>

            <h3>4.9 Siyakwamukela AI: Your Housing Assistant</h3>
            <p>
              Not sure where to start? Chat with <strong>Siyakwamukela AI</strong>, Pekugara's built-in AI housing
              assistant. Describe what you're looking for (budget, city, university, amenities) and it will
              recommend listings that match, based on your conversation.
            </p>
            <div className="docs-note">
              Your messages are only used to generate recommendations during your session and are never used to train AI models. See our <a href="/privacy-policy">Privacy Policy</a> for details.
            </div>

            <h3>4.10 Viewing Your Booking Requests</h3>
            <p>Go to <strong>Account → My Viewing Requests</strong> to see all requests and their status:</p>
            <div className="docs-table-wrap">
              <table>
                <thead><tr><th>Status</th><th>Meaning</th></tr></thead>
                <tbody>
                  <tr><td><span className="docs-badge pending">Pending</span></td><td>The landlord has not yet responded.</td></tr>
                  <tr><td><span className="docs-badge confirmed">Confirmed</span></td><td>The landlord accepted your request.</td></tr>
                  <tr><td><span className="docs-badge rejected">Rejected</span></td><td>The landlord declined your request.</td></tr>
                  <tr><td><span className="docs-badge cancelled">Cancelled</span></td><td>You or the landlord cancelled the request.</td></tr>
                </tbody>
              </table>
            </div>

            <h3>4.11 House &amp; Room Sharing</h3>
            <p>
              Already have a place but need a roommate to split rent with? Open the <strong>Sharing</strong> tab
              to post your own ad or browse ads from others. There are two ways to post:
            </p>
            <ul>
              <li>If you have a confirmed booking through Pekugara, your sharing ad is <strong>verified automatically</strong> and goes live immediately.</li>
              <li>If your place isn't booked through Pekugara, you can still post. Your ad is reviewed by our team before it becomes visible to others.</li>
            </ul>
            <p>Messaging a sharing ad poster uses the same 30-day pass as messaging a landlord. One payment unlocks both.</p>

            <h3>4.12 Reviews</h3>
            <p>
              Once you have booked a place or chatted with a landlord, you can rate and review the <strong>property</strong> and the <strong>landlord</strong>. Landlords can
              also review tenants. Listings show their overall rating and the latest reviews. See what others have
              said about you in <strong>Account → Reviews about me</strong>.
            </p>

            <h3>4.13 Invite Friends, Get a Free Pass</h3>
            <ol>
              <li>Go to <strong>Account → Invite friends</strong> and share your invite code.</li>
              <li>Your friend enters the code when they join.</li>
              <li>When <strong>5 friends you invited become active</strong> on Pekugara, you get a <strong>free 30-day pass</strong>.</li>
            </ol>
            <div className="docs-note">One free pass per person. Invite rewards are for renters; landlord accounts are not eligible.</div>
          </section>

          {/* 5 */}
          <section id="landlords" className="docs-section">
            <h2>5. For Landlords</h2>

            <h3>5.1 The Landlord Dashboard</h3>
            <p>After logging in, landlords see a <strong>Dashboard</strong> showing total listings, confirmed bookings, and pending requests.</p>

            <h3>5.2 Adding a New Listing</h3>
            <p>Tap <strong>"Add new listing"</strong> from the dashboard and fill in:</p>
            <ul>
              <li><strong>Basic Info:</strong> title, description, monthly rent in USD.</li>
              <li><strong>Location:</strong> city, address, nearest university, distance in km.</li>
              <li><strong>Rooms:</strong> bedrooms, bathrooms, max tenant capacity.</li>
              <li><strong>Amenities:</strong> Furnished, Ensuite, WiFi, Parking, Utilities Included.</li>
              <li><strong>Photos:</strong> minimum 5, maximum 10. First photo is the cover image.</li>
            </ul>
            <p>Tap <strong>"Publish Listing"</strong> to submit for admin review. Once approved it goes live to all renters.</p>

            <h3>5.3 Managing Your Listings</h3>
            <p>Go to <strong>My Listings</strong> to manage properties, view occupancy, and respond to booking requests:</p>
            <div className="docs-table-wrap">
              <table>
                <thead><tr><th>Action</th><th>Result</th></tr></thead>
                <tbody>
                  <tr><td><strong>Confirm</strong></td><td>The renter is marked as housed and their Home screen shows your property.</td></tr>
                  <tr><td><strong>Reject</strong></td><td>Request is declined. The renter can apply elsewhere.</td></tr>
                  <tr><td><strong>Remove</strong></td><td>Removes a confirmed renter. They are notified that the housing was cancelled.</td></tr>
                </tbody>
              </table>
            </div>

            <h3>5.4 How Renters Contact You</h3>
            <p>
              Renters with an active pass can message you in the app, call you, and send viewing requests.
              Your phone number and exact address stay hidden from everyone else. Landlords have five tabs:
              <strong> Home</strong>, <strong>Properties</strong>, <strong>Browse</strong>, <strong>Messages</strong> and <strong>Account</strong>.
              Listing your property is always free.
            </p>

            <h3>5.5 Getting Verified</h3>
            <ol>
              <li>Go to <strong>Account → Account Verification</strong>.</li>
              <li>Tap <strong>"Request Verification"</strong>.</li>
              <li>Enter supporting notes and submit.</li>
            </ol>
            <p>An admin will review your submission and notify you of the outcome.</p>
          </section>

          {/* 6 */}
          <section id="safety" className="docs-section">
            <h2>6. Safety &amp; Moderation</h2>

            <h3>6.1 Content Moderation</h3>
            <ul>
              <li>All listings are <strong>reviewed by a human admin</strong> before going live.</li>
              <li>The in-app chat has a built-in <strong>offensive language filter</strong> that blocks abusive messages before they are sent.</li>
            </ul>

            <h3>6.2 Reporting a User or Listing</h3>
            <p><strong>To report a listing:</strong></p>
            <ol>
              <li>Open the listing Detail screen.</li>
              <li>Tap the <strong>flag icon</strong> in the top-right corner.</li>
              <li>Select a reason: Inappropriate Content, Spam/Misleading, Fraud/Scam, Harassment/Abuse, or Other.</li>
              <li>Tap <strong>Submit Report</strong>.</li>
            </ol>
            <p><strong>To report a user from chat:</strong></p>
            <ol>
              <li>Open the chat, tap the <strong>⋮ menu</strong>.</li>
              <li>Tap <strong>"Report [Name]"</strong>, select a reason and submit.</li>
            </ol>
            <div className="docs-note">
              All reports are reviewed within 24 hours. False reports made in bad faith may result in action against the reporting account.
            </div>

            <h3>6.3 Blocking a User</h3>
            <ol>
              <li>Open your chat with that user.</li>
              <li>Tap the <strong>⋮ menu → "Block [Name]"</strong>.</li>
              <li>Confirm by tapping <strong>"Block"</strong>.</li>
            </ol>
            <p>Blocking removes their listings from your feed and automatically notifies the moderation team.</p>

            <h3>6.4 Managing Blocked Users</h3>
            <p>Go to <strong>Account → Safety → Blocked users</strong> to view or unblock anyone you have blocked.</p>
          </section>

          {/* 7 */}
          <section id="account" className="docs-section">
            <h2>7. Account &amp; Profile Management</h2>

            <h3>7.1 Editing Your Profile</h3>
            <ol>
              <li>Go to the <strong>Account</strong> tab.</li>
              <li>Tap <strong>"Edit"</strong> next to Personal Info.</li>
              <li>Update your name, phone number, university (students) or bio. Email cannot be changed.</li>
              <li>Tap <strong>"Save"</strong>.</li>
            </ol>

            <h3>7.2 Logging Out</h3>
            <p>Go to <strong>Account</strong> → tap the <strong>logout icon</strong> → confirm <strong>"Log out"</strong>.</p>

            <h3>7.3 Deleting Your Account</h3>
            <div className="docs-warning">
              Account deletion is permanent and cannot be undone. All your data (listings, bookings, messages, and profile) will be erased.
            </div>
            <p>Go to <strong>Account → Delete Account</strong> and confirm twice in the prompts.</p>

            <h3>7.4 Getting Help</h3>
            <p>Go to <strong>Account → Help &amp; Support → Contact Support</strong> to message us on WhatsApp at <a href="https://wa.me/263771283006" target="_blank" rel="noreferrer">+263 77 128 3006</a>.</p>
          </section>

          {/* 8 */}
          <section id="notifs" className="docs-section">
            <h2>8. Notifications</h2>
            <p>Pekugara sends both <strong>in-app</strong> and <strong>push notifications</strong> to keep you informed in real time.</p>
            <div className="docs-table-wrap">
              <table>
                <thead><tr><th>Notification</th><th>Who receives it</th><th>Meaning</th></tr></thead>
                <tbody>
                  <tr><td>New booking request</td><td>Landlord</td><td>A renter submitted a viewing request.</td></tr>
                  <tr><td>Booking confirmed</td><td>Renter</td><td>A landlord accepted your viewing request.</td></tr>
                  <tr><td>Booking rejected</td><td>Renter</td><td>A landlord declined your viewing request.</td></tr>
                  <tr><td>Booking cancelled</td><td>Renter</td><td>Your confirmed housing was cancelled.</td></tr>
                <tr><td>New message</td><td>Everyone</td><td>Someone sent you a chat message.</td></tr>
                  <tr><td>Invite update</td><td>Renter</td><td>Someone you invited became active, or you earned your free pass.</td></tr>
                </tbody>
              </table>
            </div>
            <p>Access all notifications from <strong>Account → the bell icon</strong> in the top-right corner.</p>
          </section>

          {/* 9 */}
          <section id="faq" className="docs-section">
            <h2>9. Frequently Asked Questions</h2>
            <div className="docs-faq">
              {[
                { q: 'Is Pekugara free to use?', a: 'Creating an account, browsing listings and saving listings are free. To see full addresses, message or call landlords and request viewings, you buy a 30-day pass: $2 USD for students and $3 USD for other renters, paid with EcoCash.' },
                { q: 'Why is there a fee, and why is it different for students?', a: 'The pass shows landlords that you are serious and protects them from unannounced visits, which keeps good landlords on Pekugara. Students get a lower price ($2). You count as a student if you chose your university when you signed up, for 4 years from when your account was created.' },
                { q: 'How long does the pass last?', a: '30 days from the moment your payment is confirmed. It covers every listing and sharing ad, so you never pay per listing. When it ends, you can buy a new one.' },
                { q: 'How do I get a free pass?', a: 'Go to Account → Invite friends and share your code. When 5 friends you invited become active on Pekugara, you get a free 30-day pass (one per person, renters only).' },
                { q: 'How do I know a listing is genuine?', a: 'Every listing on Pekugara is manually reviewed and approved by our moderation team before it appears in the feed. You can also check whether the landlord has a Verified badge on their profile.' },
                { q: 'I paid but the listing was taken. Can I get a refund?', a: 'The pass unlocks every listing on the platform for 30 days. It is not tied to a specific listing, so it is not refundable once paid. You can keep using it for other places.' },
                { q: 'My EcoCash prompt did not arrive. What do I do?', a: 'Check that you entered a valid EcoCash number (077 or 078) and that your phone has signal, then tap Try again. You can also choose "Pay on the website instead". If you were charged but nothing unlocked, message Support on WhatsApp at +263 77 128 3006.' },
                { q: 'Who can see phone numbers?', a: 'Phone numbers are private. A landlord\'s number is only available to renters with an active pass, through the Call button. You can always talk safely in the in-app chat instead.' },
                { q: 'What happens if a landlord never responds to my request?', a: 'You can cancel a pending request at any time from Account → My Viewing Requests and send a request to a different property. If a landlord is consistently unresponsive, you may report them.' },
                { q: 'Does it cost anything to list my property as a landlord?', a: 'No. Posting listings on Pekugara is completely free for landlords.' },
                { q: 'How long does admin approval take for a new listing?', a: 'Listings are typically reviewed within 24 hours. You will receive an in-app notification once your listing is approved and live.' },
                { q: 'What should I do if I experience harassment?', a: 'Block the user immediately from the chat screen (⋮ menu → Block). This removes them from your feed and automatically notifies our moderation team, who will review the case within 24 hours.' },
                { q: 'Can I use Pekugara if I am not a student?', a: 'Yes. Pekugara is open to any renter, not just students. The "I\'m a student" option during sign-up is optional. Students get the lower $2 price and campus-distance search.' },
                { q: 'How does House & Room Sharing work?', a: 'If you already have accommodation and want to split rent, post a sharing ad from the Sharing tab. Ads from renters with a confirmed Pekugara booking go live instantly; ads from anyone else are reviewed by our team first. Messaging a sharing ad poster uses the same 30-day pass as messaging a landlord.' },
              ].map(({ q, a }) => (
                <div key={q} className="docs-faq-item">
                  <p className="docs-faq-q">{q}</p>
                  <p className="docs-faq-a">{a}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="docs-footer">
            <p>For further support, message us on WhatsApp at <a href="https://wa.me/263771283006" target="_blank" rel="noreferrer">+263 77 128 3006</a></p>
            <p>© 2026 Pekugara. All rights reserved.</p>
          </div>
        </main>
      </div>
    </div>
  )
}
