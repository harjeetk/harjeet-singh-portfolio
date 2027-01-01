const tabs = document.querySelectorAll(".tab");
const views = document.querySelectorAll("[data-view]");
const clock = document.getElementById("clock");
const projectItems = document.querySelectorAll(".project-item");
const projectBackBtn = document.getElementById("project-back-btn");
const appFilterButtons = document.querySelectorAll(".app-filter");
const filterEmpty = document.getElementById("filter-empty");
const otherProjects = document.querySelector(".other-projects");
const accTriggers = document.querySelectorAll(".acc-trigger");
const revealSections = document.querySelectorAll(".reveal-section");
const orbitSkills = document.querySelectorAll(".orbit-skill");
const experienceYears = document.querySelectorAll(".experience-years");
const disabledLinks = document.querySelectorAll("a[aria-disabled='true']");

const detailTitle = document.getElementById("detail-title");
const detailDescription = document.getElementById("detail-description");
const descriptionToggle = document.getElementById("description-toggle");
const detailLink = document.getElementById("detail-link");
const detailShots = document.getElementById("detail-shots");
const detailIcon = document.getElementById("detail-icon");
const detailCategory = document.getElementById("detail-category");
const detailRole = document.getElementById("detail-role");
const detailScale = document.getElementById("detail-scale");
const detailShowcaseKicker = document.getElementById("detail-showcase-kicker");
const detailShowcaseTitle = document.getElementById("detail-showcase-title");
const detailImpact = document.getElementById("detail-impact");
const detailChallenges = document.getElementById("detail-challenges");
const detailStack = document.getElementById("detail-stack");
const detailContributions = document.getElementById("detail-contributions");
const detailComparisons = document.getElementById("detail-comparisons");

const projectData = {
  gomoney: {
    title: "ANZ goMoney",
    icon: "ANZ",
    iconImage: "./assets/anz/anz-logo.svg",
    iconLogo: true,
    category: "Finance • Mobile banking app by ANZ New Zealand",
    role: "Mobile Application Developer (EY)",
    scale: "ANZ New Zealand • Nov 2026 – Present",
    description:
      "ANZ goMoney is ANZ New Zealand’s mobile banking app for everyday banking — checking balances with Quick Balance, moving money, automatic payments, notifications, sending money to NZ accounts by mobile number, overseas payments, statements, card management, home loan and KiwiSaver. I am currently working on GoMoney at EY, on client engagement with ANZ since November 2026.",
    link: "https://www.anz.co.nz/banking-with-anz/ways-to-bank/gomoney/",
    linkLabel: "About ANZ goMoney",
    showcaseKicker: "Current Project",
    showcaseTitle: "Everyday banking for ANZ New Zealand customers",
    shots: [
      {
        title: "Everyday Banking",
        eyebrow: "ANZ goMoney",
        detail: "Balances, Quick Balance and moving money between accounts.",
      },
      {
        title: "Payments",
        eyebrow: "ANZ goMoney",
        detail: "Automatic payments, sending money to NZ accounts by mobile number, and overseas payments.",
      },
      {
        title: "Cards & Statements",
        eyebrow: "ANZ goMoney",
        detail: "Card management, statements and notifications for account activity.",
      },
      {
        title: "Home Loan & KiwiSaver",
        eyebrow: "ANZ goMoney",
        detail: "Home loan and KiwiSaver visibility alongside everyday banking.",
      },
    ],
    impact: [
      ["Nov 2026", "engagement start"],
      ["Current", "project at EY"],
      ["4.2★", "Google Play rating"],
      ["22.7K", "Google Play reviews"],
    ],
    challenges: [
      {
        problem: "Everyday banking journeys have to stay reliable and secure for ANZ New Zealand customers.",
        solution: "Currently working on the ANZ GoMoney app at EY, on client engagement with ANZ since November 2026.",
        result: "Ongoing — current project.",
      },
    ],
    stack: ["iOS Development", "Swift", "SwiftUI", "Mobile Banking", "Clean Architecture", "Release Reliability"],
    contributions: [
      "Current project at EY",
      "Client engagement with ANZ",
      "Mobile app development",
      "Production banking app delivery",
    ],
    comparisons: [
      { label: "Engagement", before: "Nov 2026", after: "Current", value: 100 },
    ],
  },
  onsurity: {
    title: "Onsurity - Employee Healthcare",
    icon: "OS",
    iconImage: "./assets/onsurity/icon.jpg",
    category: "Health & Fitness app by Onsurity",
    role: "Senior iOS Engineer",
    scale: "App Store: 4.58 stars, 1,406 ratings, iOS 15.1+",
    description:
      "A comprehensive employee healthcare app for medicine delivery, doctor teleconsultations, lab tests, family health plans, fitness tracking with HealthKit, policy details, digital health cards, claims, and hospitalization support.",
    link: "https://apps.apple.com/in/app/onsurity-employee-healthcare/id1510755114",
    shots: [
      {
        image: "./assets/onsurity/screen-1.jpg",
        title: "Healthcare Home",
        eyebrow: "App Store Screenshot",
        detail: "Production Onsurity iPhone screen from the public App Store listing.",
      },
      {
        image: "./assets/onsurity/screen-2.png",
        title: "Member Benefits",
        eyebrow: "App Store Screenshot",
        detail: "Real App Store asset showing the employee healthcare experience.",
      },
      {
        image: "./assets/onsurity/screen-3.png",
        title: "Care Services",
        eyebrow: "App Store Screenshot",
        detail: "Public product screen for healthcare services and member actions.",
      },
      {
        image: "./assets/onsurity/screen-4.png",
        title: "Doctor Consults",
        eyebrow: "App Store Screenshot",
        detail: "Teleconsultation and care journey screenshot from the live listing.",
      },
      {
        image: "./assets/onsurity/screen-5.png",
        title: "Health Coverage",
        eyebrow: "App Store Screenshot",
        detail: "Policy and healthcare plan experience from the App Store.",
      },
      {
        image: "./assets/onsurity/screen-6.jpg",
        title: "Support Flow",
        eyebrow: "App Store Screenshot",
        detail: "Final public screenshot imported into the portfolio showcase.",
      },
    ],
    impact: [
      ["35%", "memory reduction"],
      ["4.58", "App Store rating"],
      ["1,406", "App Store ratings"],
      ["7.35.8", "current public version"],
    ],
    challenges: [
      {
        problem: "Heavy healthcare screens were increasing memory pressure on mid-range devices.",
        solution: "Audited view lifecycles, reduced retained image payloads, and tightened reusable UI ownership.",
        result: "Reduced memory usage by 35% while keeping key care journeys responsive.",
      },
      {
        problem: "Support and consultation journeys depended on reliable real-time communication.",
        solution: "Integrated chat and push notification flows with resilient state handling and recovery paths.",
        result: "Improved user confidence for appointment, claim, and consultation updates.",
      },
      {
        problem: "Production crashes were concentrated around edge-case API and navigation states.",
        solution: "Used Crashlytics triage, defensive parsing, and safer coordinator transitions.",
        result: "Resolved major crash clusters and improved release stability.",
      },
    ],
    stack: ["Swift", "UIKit", "MVVM", "Alamofire", "Firebase", "Push Notifications", "REST APIs", "Crashlytics"],
    contributions: [
      "Performance optimization",
      "Crash debugging",
      "Chat and notification integration",
      "Healthcare workflow reliability",
      "API error handling",
      "Release stability support",
    ],
    comparisons: [
      { label: "Memory Usage", before: "Baseline", after: "-35%", value: 35 },
      { label: "Crash Clusters", before: "5+", after: "Resolved", value: 82 },
      { label: "User Scale", before: "Growing", after: "50K+", value: 72 },
    ],
  },
  geokey: {
    title: "Geokey - Simple And Secure Access",
    icon: "GK",
    iconImage: "./assets/geokey/icon.jpg",
    category: "Business access app by Geokey, Inc.",
    role: "iOS Owner",
    scale: "App Store: Business, 217 ratings, iOS 16.6+",
    description:
      "A multi-dimensional mobile access solution for businesses, replacing key fobs with phone-based access, map and list access points, push proximity prompts, admin-controlled permissions, and optional two-factor identification.",
    link: "https://apps.apple.com/us/app/geokey/id1143945512",
    shots: [
      {
        image: "./assets/geokey/screen-1.jpg",
        title: "Nearby Access",
        eyebrow: "App Store Screenshot",
        detail: "Production Geokey iPhone screen from the public App Store listing.",
      },
      {
        image: "./assets/geokey/screen-2.jpg",
        title: "Access Points",
        eyebrow: "App Store Screenshot",
        detail: "Real mobile access workflow for finding and interacting with available points.",
      },
      {
        image: "./assets/geokey/screen-3.jpg",
        title: "Secure Entry",
        eyebrow: "App Store Screenshot",
        detail: "Public product screen showing the access experience users rely on.",
      },
      {
        image: "./assets/geokey/screen-4.jpg",
        title: "Property Access",
        eyebrow: "App Store Screenshot",
        detail: "Real App Store asset for the property access journey.",
      },
      {
        image: "./assets/geokey/screen-5.jpg",
        title: "Admin Control",
        eyebrow: "App Store Screenshot",
        detail: "Permissions and access-control surfaces from the production app listing.",
      },
      {
        image: "./assets/geokey/screen-6.jpg",
        title: "Activity Context",
        eyebrow: "App Store Screenshot",
        detail: "Access-related product context from the live app listing.",
      },
      {
        image: "./assets/geokey/screen-7.jpg",
        title: "Mobile Key",
        eyebrow: "App Store Screenshot",
        detail: "Final App Store screenshot imported into the portfolio showcase.",
      },
    ],
    impact: [
      ["0", "critical post-launch bugs"],
      ["3", "lock SDKs integrated"],
      ["217", "App Store ratings"],
      ["3.27.0", "current public version"],
    ],
    challenges: [
      {
        problem: "Bluetooth lock SDKs had different connection models and failure cases.",
        solution: "Created consistent integration boundaries around TTLock, Noke, and MasterLock workflows.",
        result: "Shipped stable access flows with zero critical post-launch bugs.",
      },
      {
        problem: "Field users needed confidence during permission sync and unlock attempts.",
        solution: "Designed clear loading, retry, and state feedback patterns around hardware operations.",
        result: "Reduced ambiguity during the most important access moments.",
      },
      {
        problem: "Hardware failures were difficult to reproduce during QA.",
        solution: "Improved logging, failure classification, and crash triage discipline.",
        result: "Cut bug resolution time by roughly 50%.",
      },
    ],
    stack: ["Swift", "UIKit", "MVVM", "Core Bluetooth", "REST APIs", "Firebase", "Crashlytics", "SDK Integration"],
    contributions: [
      "End-to-end iOS delivery",
      "Bluetooth SDK integrations",
      "Access state architecture",
      "Crash and failure triage",
      "Mentoring and review standards",
      "Release readiness",
    ],
    comparisons: [
      { label: "Critical Bugs", before: "Risk", after: "0", value: 100 },
      { label: "Bug Triage", before: "Manual", after: "-50%", value: 50 },
      { label: "SDK Coverage", before: "1", after: "3", value: 90 },
    ],
  },
  appmysite: {
    title: "AppMySite - SaaS App Builder Runtime",
    icon: "AM",
    iconImage: "./assets/appmysite/appmysite.webp",
    category: "SaaS platform powering customer-generated apps",
    role: "SDE II, Mobile",
    scale: "5 Android preview apps + iOS TestFlight flows",
    description:
      "AppMySite is not a single consumer app. It is a SaaS app-builder where customers create their own apps, then use preview containers to review the mobile experience before publishing. My work focused on the shared mobile runtime, architecture, startup performance, release stability, and cross-platform delivery across generated app products.",
    link: "https://play.google.com/store/apps/dev?id=9178623881698908927&hl=en_IN",
    linkLabel: "Preview apps on Google Play",
    showcaseKicker: "SaaS Preview Products",
    showcaseTitle: "Preview containers customers use before launch",
    shots: [
      {
        title: "Custom App",
        eyebrow: "Preview Product",
        productIconImage: "./assets/appmysite/customapp.webp",
        detail: "Customer-built apps without an existing website, rendered through a configurable native preview runtime.",
      },
      {
        title: "Web to App",
        eyebrow: "Preview Product",
        productIconImage: "./assets/appmysite/webtoapp.webp",
        detail: "Website-based app previews where customers validate layout, navigation, and user journeys before launch.",
      },
      {
        title: "WordPress",
        eyebrow: "Preview Product",
        productIconImage: "./assets/appmysite/wp.webp",
        detail: "WordPress-powered app previews that help customers check content, design, and native behavior.",
      },
      {
        title: "WooCommerce",
        eyebrow: "Preview Product",
        productIconImage: "./assets/appmysite/woo.webp",
        detail: "Commerce app previews for catalog, cart, and shopping experiences before store submission.",
      },
      {
        title: "Shopify",
        eyebrow: "Preview Product",
        productIconImage: "./assets/appmysite/shopify.webp",
        detail: "Shopify storefront previews focused on mobile shopping flows and generated app consistency.",
      },
    ],
    impact: [
      ["5", "preview app products"],
      ["25%", "faster launch path"],
      ["30%", "fewer config errors"],
      ["9 mo", "Android Kotlin contribution"],
    ],
    challenges: [
      {
        problem: "One mobile runtime needed to support many customer app types without making each generated app feel fragile.",
        solution: "Kept shared architecture boundaries clean across Custom, Web to App, WordPress, WooCommerce, and Shopify preview flows.",
        result: "Made the demo apps a reliable way for customers to review their app experience before publishing.",
      },
      {
        problem: "Generated app startup had too much work happening before the first useful screen.",
        solution: "Reworked startup sequencing, lazy loading, and memory-heavy initialization paths.",
        result: "Improved launch performance by about 25%.",
      },
      {
        problem: "Configuration complexity across SaaS products made mobile releases more error-prone.",
        solution: "Improved modular ownership, hardened risky configuration paths, and aligned fixes with release cycles.",
        result: "Reduced build configuration errors by roughly 30% and improved release confidence.",
      },
    ],
    stack: ["Swift", "UIKit", "SwiftUI", "Kotlin", "MVVM", "Combine", "Async/Await", "Firebase", "REST APIs", "CI/CD", "WordPress", "WooCommerce", "Shopify"],
    contributions: [
      "Shared mobile runtime architecture",
      "Generated app preview flows",
      "Performance profiling and launch optimization",
      "Android Kotlin development",
      "Release configuration cleanup",
      "AI-assisted delivery with Cursor",
    ],
    comparisons: [
      { label: "Preview Coverage", before: "Single flow", after: "5 products", value: 88 },
      { label: "Launch Path", before: "Heavy startup", after: "-25%", value: 69 },
      { label: "Config Errors", before: "Baseline", after: "-30%", value: 30 },
    ],
  },
  parooz: {
    title: "Parooz Dating - Connect, Date & Find Love",
    icon: "PZ",
    iconImage: "./assets/other-apps/parooz.jpg",
    category: "Lifestyle dating app by Tevis, LLC",
    role: "iOS Engineer, last organization",
    scale: "App Store: 4.2 stars, 6 ratings, iOS 14.0+",
    description:
      "A dating and social matching app focused on nearby discovery, profile browsing, swipe-based matching, and chat after mutual interest. This belongs in the featured list because it was part of my previous organization and represents shipped consumer app work.",
    link: "https://apps.apple.com/us/app/parooz-dating/id1538520865",
    shots: [
      {
        image: "./assets/other-apps/parooz/screen-1.png",
        title: "Match Discovery",
        eyebrow: "App Store Screenshot",
        detail: "Nearby profile discovery, user matching, and dating-oriented onboarding flows.",
      },
      {
        image: "./assets/other-apps/parooz/screen-2.png",
        title: "Swipe Flow",
        eyebrow: "App Store Screenshot",
        detail: "Swipe and mutual-interest paths designed around lightweight decision making.",
      },
      {
        image: "./assets/other-apps/parooz/screen-3.png",
        title: "Chat After Match",
        eyebrow: "App Store Screenshot",
        detail: "Messaging experience after both users express interest.",
      },
      {
        image: "./assets/other-apps/parooz/screen-4.png",
        title: "Profile Experience",
        eyebrow: "App Store Screenshot",
        detail: "Public product screen from the live Parooz listing.",
      },
      {
        image: "./assets/other-apps/parooz/screen-5.png",
        title: "Dating Journey",
        eyebrow: "App Store Screenshot",
        detail: "Additional App Store screenshot showing the dating app experience.",
      },
    ],
    impact: [
      ["4.2", "App Store rating"],
      ["3.4", "public version"],
      ["iOS 14", "minimum requirement"],
      ["Dating", "consumer product"],
    ],
    challenges: [
      {
        problem: "Dating apps depend on smooth onboarding, profile browsing, and low-friction matching.",
        solution: "Worked across user-facing flows where stability and interaction polish directly affect retention.",
        result: "Contributed to a live App Store product with profile discovery, matching, and chat experiences.",
      },
      {
        problem: "Location and profile state can make matching flows fragile if permissions or data are stale.",
        solution: "Handled edge cases around app state, profile data, and user journey continuity.",
        result: "Improved confidence in the core match-and-message experience.",
      },
    ],
    stack: ["Swift", "UIKit", "REST APIs", "Location", "Push Notifications", "Chat", "Firebase"],
    contributions: [
      "Dating flow implementation",
      "Profile and match UX",
      "Chat-oriented product surfaces",
      "Bug fixing and stability work",
    ],
    comparisons: [
      { label: "App Store Presence", before: "Internal build", after: "Live app", value: 84 },
      { label: "Core Flow", before: "Profile browse", after: "Match + chat", value: 76 },
    ],
  },
  instahop: {
    title: "instaHOP - AI Travel Assistant",
    icon: "IH",
    iconImage: "./assets/instahop/icon.png",
    category: "Travel app by HopoHop Experiences Inc.",
    role: "iOS Engineer",
    scale: "App Store: Travel, 86 MB, iOS 16.0+, version 3.9.4",
    description:
      "An AI-powered personal travel assistant that curates personalized itineraries for seamless journeys, helping travelers plan around schedules, budgets, preferences, hotels, airlines, and cruise experiences.",
    link: "https://apps.apple.com/us/app/instahop/id1500252345",
    shots: [
      {
        image: "./assets/instahop/screen-1.png",
        title: "Trip Discovery",
        eyebrow: "Product Screenshot",
        detail: "Real InstaHop product screen imported into the portfolio showcase.",
      },
      {
        image: "./assets/instahop/screen-2.png",
        title: "Travel Planning",
        eyebrow: "Product Screenshot",
        detail: "Personalized travel flow used to support itinerary decisions.",
      },
      {
        image: "./assets/instahop/screen-3.png",
        title: "AI Itinerary",
        eyebrow: "Product Screenshot",
        detail: "Travel assistant experience centered on user preferences.",
      },
      {
        image: "./assets/instahop/screen-4.png",
        title: "Journey Context",
        eyebrow: "Product Screenshot",
        detail: "Screen from the live product listing showing trip context.",
      },
      {
        image: "./assets/instahop/screen-5.png",
        title: "Experience Matching",
        eyebrow: "Product Screenshot",
        detail: "Product screen for matching travelers with relevant experiences.",
      },
      {
        image: "./assets/instahop/screen-6.png",
        title: "Travel Assistant",
        eyebrow: "Product Screenshot",
        detail: "Final imported screenshot for the InstaHop showcase.",
      },
    ],
    impact: [
      ["3.9.4", "current App Store version"],
      ["86 MB", "App Store app size"],
      ["iOS 16", "minimum requirement"],
      ["AI", "personalized itinerary product"],
    ],
    challenges: [
      {
        problem: "Travel flows needed to respond to a user location without feeling noisy.",
        solution: "Balanced live location events with itinerary context and focused recommendation states.",
        result: "Created a more personalized journey experience.",
      },
      {
        problem: "Geofencing features needed to stay understandable to travelers.",
        solution: "Designed clear state transitions and nearby action surfaces around location changes.",
        result: "Made context-aware moments feel useful instead of intrusive.",
      },
      {
        problem: "Heavy UI screens had to handle travel images, itinerary content, and API-backed state without feeling sluggish.",
        solution: "Managed image loading, API data binding, and screen-state updates so the interface stayed readable while content loaded.",
        result: "Kept rich travel screens responsive even with image-heavy and data-heavy flows.",
      },
    ],
    stack: ["Swift", "UIKit", "MapKit", "Core Location", "Geofencing", "REST APIs", "MVVM", "Firebase"],
    contributions: [
      "Location-aware product flows",
      "Geofencing implementation",
      "Live map experience",
      "Personalized recommendation UX",
      "API integration",
      "Mobile interaction polish",
    ],
    comparisons: [
      { label: "Journey Context", before: "Static", after: "Live", value: 84 },
      { label: "Discovery", before: "Manual", after: "Nearby", value: 68 },
      { label: "Itinerary UX", before: "Linear", after: "Contextual", value: 76 },
    ],
  },
  rinkrats: {
    title: "Rink Rats - Hockey Community App",
    icon: "RR",
    iconImage: "./assets/other-apps/rinkrats.jpg",
    category: "Sports app by Stickup LLC",
    role: "Backend Developer",
    scale: "App Store: 4.0 stars, 13 ratings, iOS 16.0+",
    description:
      "A hockey community app for pickup games, leagues, tournaments, player profiles, rosters, waitlists, friends, and messaging. My work was backend-focused rather than iOS ownership.",
    link: "https://apps.apple.com/us/app/rink-rats/id1622957353",
    showcaseKicker: "Backend Contribution",
    showcaseTitle: "API, chat, and scheduled jobs behind the app",
    shots: [
      {
        image: "./assets/other-apps/rinkrats/screen-1.png",
        title: "Hockey Community",
        eyebrow: "App Store Screenshot",
        detail: "Created backend APIs in PHP for app workflows.",
      },
      {
        image: "./assets/other-apps/rinkrats/screen-2.png",
        title: "Player Network",
        eyebrow: "App Store Screenshot",
        detail: "Added chat system using Socket.IO with Node.js.",
      },
      {
        image: "./assets/other-apps/rinkrats/screen-3.png",
        title: "Team Workflows",
        eyebrow: "App Store Screenshot",
        detail: "Used scheduled jobs for backend maintenance and workflow automation.",
      },
    ],
    impact: [
      ["API", "PHP backend"],
      ["Chat", "Socket.IO + Node.js"],
      ["Cron", "scheduled jobs"],
      ["4.0", "App Store rating"],
    ],
    challenges: [
      {
        problem: "The product needed reliable backend support for hockey community workflows.",
        solution: "Built APIs in PHP and supported realtime chat with Socket.IO and Node.js.",
        result: "Enabled app features around players, messaging, and scheduled backend tasks.",
      },
    ],
    stack: ["PHP", "Node.js", "Socket.IO", "Cron Jobs", "REST APIs"],
    contributions: ["Backend API development", "Realtime chat", "Scheduled jobs"],
    comparisons: [
      { label: "Ownership", before: "Mobile only", after: "Backend systems", value: 72 },
    ],
  },
  gorannet: {
    title: "GoranNet 4G - Subscription Utility",
    icon: "GN",
    iconImage: "./assets/other-apps/gorannet.jpg",
    category: "Utilities app by GORANNET",
    role: "Initial iOS Developer",
    scale: "App Store: 4.0 stars, 427 ratings, iOS 13.0+",
    description:
      "A telecom utility app for managing subscriptions, wallet recharge, plan purchase, account usage, and support. I was the initial developer through version 3.1.",
    link: "https://apps.apple.com/us/app/gorannet-4g/id1477473056",
    showcaseKicker: "Early Product Build",
    showcaseTitle: "Initial app foundation through version 3.1",
    shots: [
      {
        image: "./assets/other-apps/gorannet/screen-1.png",
        title: "Account Control",
        eyebrow: "App Store Screenshot",
        detail: "Subscription and account management flows for telecom customers.",
      },
      {
        image: "./assets/other-apps/gorannet/screen-2.png",
        title: "Recharge Flow",
        eyebrow: "App Store Screenshot",
        detail: "Wallet recharge and plan purchase experiences.",
      },
      {
        image: "./assets/other-apps/gorannet/screen-3.png",
        title: "Usage Overview",
        eyebrow: "App Store Screenshot",
        detail: "Public screenshot from the GoranNet App Store listing.",
      },
    ],
    impact: [
      ["427", "App Store ratings"],
      ["4.0", "App Store rating"],
      ["3.1", "developed through"],
      ["Utility", "telecom product"],
    ],
    challenges: [
      {
        problem: "Telecom customers needed a mobile path for subscription and plan management.",
        solution: "Helped build the initial iOS app foundation through version 3.1.",
        result: "Supported core account, recharge, and subscription workflows.",
      },
    ],
    stack: ["Swift", "UIKit", "REST APIs", "Payments", "Account Management"],
    contributions: ["Initial iOS development", "Subscription flows", "Plan and wallet UX"],
    comparisons: [
      { label: "Product Stage", before: "Initial build", after: "v3.1 foundation", value: 74 },
    ],
  },
  clubamerica: {
    title: "Club America - Official Sports App",
    icon: "CA",
    iconImage: "./assets/other-apps/clubamerica.jpg",
    category: "Sports app by Club de Futbol America",
    role: "iOS Maintenance and Enhancements",
    scale: "App Store: 4.7 stars, 130 ratings, iOS 16.6+",
    description:
      "The official Club America app for news, matches, stats, videos, tickets, notifications, rewards, and fan experiences. My work focused on bug fixing and enhancements.",
    link: "https://apps.apple.com/us/app/club-am%C3%A9rica/id1163187747",
    showcaseKicker: "Maintenance Work",
    showcaseTitle: "Bug fixes and product enhancements",
    shots: [
      {
        title: "Fan Experience",
        eyebrow: "Sports",
        productIconImage: "./assets/other-apps/clubamerica.jpg",
        detail: "Supported product surfaces around official team content and fan engagement.",
      },
      {
        title: "Enhancement Work",
        eyebrow: "Quality",
        productIconImage: "./assets/other-apps/clubamerica.jpg",
        detail: "Handled bug fixing and improvements on an established sports app.",
      },
    ],
    impact: [
      ["4.7", "App Store rating"],
      ["130", "App Store ratings"],
      ["Sports", "official club app"],
      ["QA", "bug fixes"],
    ],
    challenges: [
      {
        problem: "An established sports app needed ongoing fixes and product polish.",
        solution: "Focused on bug fixing and targeted enhancements.",
        result: "Helped maintain a high-rated official fan app.",
      },
    ],
    stack: ["Swift", "UIKit", "REST APIs", "Bug Fixing", "Product Enhancements"],
    contributions: ["Bug fixing", "Feature enhancements", "Maintenance support"],
    comparisons: [
      { label: "App Quality", before: "Known issues", after: "Fixes shipped", value: 68 },
    ],
  },
  erranddriver: {
    title: "Errand Driver - Maintenance and UX Polish",
    icon: "ED",
    iconImage: "./assets/other-apps/erranddriver.jpg",
    category: "Travel app by Boaz Bike LLC",
    role: "iOS Maintenance Engineer",
    scale: "App Store: 4.2 stars, 6 ratings, iOS 9.0+",
    description:
      "A maintenance project where my focus was stabilizing the app, making it crash-free, and improving UX by adjusting animations.",
    link: "https://apps.apple.com/us/app/errand-driver/id1151738301",
    showcaseKicker: "Stability Work",
    showcaseTitle: "Crash fixes and animation polish",
    shots: [
      {
        image: "./assets/other-apps/erranddriver/screen-1.png",
        title: "Driver Flow",
        eyebrow: "App Store Screenshot",
        detail: "Maintenance work focused on stabilizing the app experience.",
      },
      {
        image: "./assets/other-apps/erranddriver/screen-2.png",
        title: "Task Experience",
        eyebrow: "App Store Screenshot",
        detail: "Improved usability by adjusting animation behavior.",
      },
      {
        image: "./assets/other-apps/erranddriver/screen-3.png",
        title: "Delivery Context",
        eyebrow: "App Store Screenshot",
        detail: "Public screenshot from the Errand Driver listing.",
      },
    ],
    impact: [
      ["4.2", "App Store rating"],
      ["Crash", "stability focus"],
      ["UX", "animation polish"],
      ["iOS 9", "legacy support"],
    ],
    challenges: [
      {
        problem: "The app needed maintenance attention and a more stable UX.",
        solution: "Focused on crash fixes and animation adjustments.",
        result: "Moved the app toward a crash-free, smoother user experience.",
      },
    ],
    stack: ["Swift", "UIKit", "Crash Fixing", "Animation", "Legacy iOS"],
    contributions: ["Crash fixing", "UX polish", "Maintenance support"],
    comparisons: [
      { label: "Stability", before: "Crash risk", after: "Crash-free focus", value: 82 },
    ],
  },
};

function setActiveView(target) {
  document.body.dataset.activeView = target;
  views.forEach((view) => {
    const isMatch = view.id === `view-${target}`;
    view.classList.toggle("active", isMatch);
    view.setAttribute("aria-hidden", String(!isMatch));
    if ("inert" in view) view.inert = !isMatch;
    if (isMatch) view.scrollTop = 0;
  });
}

function setActiveTab(target) {
  tabs.forEach((tab) => {
    const isActive = tab.dataset.target === target;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
}

let lastProjectTrigger = null;

function activateTab(target) {
  document.body.removeAttribute("data-active-project");
  setActiveTab(target);
  setActiveView(target);
}

function openProjectDetail(key, trigger) {
  const project = projectData[key];
  if (!project || !detailTitle || !detailShots) return;
  if (trigger) lastProjectTrigger = trigger;

  detailTitle.textContent = project.title;
  detailDescription.textContent = project.description;
  detailDescription.classList.remove("is-expanded");
  if (descriptionToggle) {
    const shouldClampDescription = project.description.length > 145;
    descriptionToggle.hidden = !shouldClampDescription;
    descriptionToggle.textContent = "Read more";
    descriptionToggle.setAttribute("aria-expanded", "false");
  }
  detailIcon.className = "app-icon";
  detailIcon.textContent = "";
  detailIcon.style.backgroundImage = "";
  detailIcon.classList.toggle("has-image", Boolean(project.iconImage));
  detailIcon.classList.toggle("has-logo", Boolean(project.iconLogo));
  if (project.iconImage) {
    detailIcon.style.backgroundImage = `url("${project.iconImage}")`;
    detailIcon.setAttribute("aria-label", `${project.title} app icon`);
  } else {
    detailIcon.textContent = project.icon;
    detailIcon.removeAttribute("aria-label");
  }
  detailCategory.textContent = project.category;
  detailRole.textContent = project.role;
  detailScale.textContent = project.scale;
  detailShowcaseKicker.textContent = project.showcaseKicker || "Store / Product Showcase";
  detailShowcaseTitle.textContent = project.showcaseTitle || "Product screens built for real users";
  detailLink.href = project.link;
  detailLink.textContent = project.linkLabel || "Open live app";

  renderScreenshots(project.shots);
  renderImpact(project.impact);
  renderChallenges(project.challenges);
  renderStack(project.stack);
  renderContributions(project.contributions);
  renderComparisons(project.comparisons);

  document.body.dataset.activeProject = key;
  setActiveTab("projects");
  setActiveView("project-detail");
  const detailView = document.getElementById("view-project-detail");
  if (detailView) {
    detailView.scrollTop = 0;
    requestAnimationFrame(() => {
      detailView.scrollTop = 0;
    });
  }
  revealSections.forEach((section) => section.classList.remove("is-visible"));
  requestAnimationFrame(() => {
    revealSections.forEach((section) => section.classList.add("is-visible"));
    if (projectBackBtn) projectBackBtn.focus({ preventScroll: true });
  });
}

function closeProjectDetail() {
  activateTab("projects");
  const trigger = lastProjectTrigger;
  if (trigger && !trigger.classList.contains("is-filtered-out")) {
    trigger.focus({ preventScroll: true });
  } else {
    const projectsTab = document.getElementById("tab-projects");
    if (projectsTab) projectsTab.focus({ preventScroll: true });
  }
}

function renderScreenshots(shots) {
  detailShots.innerHTML = "";
  shots.forEach((shot, index) => {
    const mockup = document.createElement("article");
    mockup.className = "phone-shot";
    if (shot.productIconImage) {
      mockup.classList.add("product-preview-shot");
    }
    mockup.style.setProperty("--shot-delay", `${index * 80}ms`);
    mockup.innerHTML = `
      <div class="mini-status">
        <span>9:41</span>
        <span>5G</span>
      </div>
      <div class="shot-screen">
        ${
          shot.image
            ? `<img src="${shot.image}" alt="${shot.title}" loading="lazy" />`
            : `
              ${
                shot.productIconImage
                  ? `<img class="product-preview-icon" src="${shot.productIconImage}" alt="" loading="lazy" />`
                  : ""
              }
              <span>${shot.eyebrow}</span>
              <strong>${shot.title}</strong>
              <p>${shot.detail}</p>
              <div class="shot-lines" aria-hidden="true">
                <i></i><i></i><i></i>
              </div>
            `
        }
      </div>
      ${
        shot.image
          ? `
            <div class="shot-caption">
              <span>${shot.eyebrow}</span>
              <strong>${shot.title}</strong>
            </div>
          `
          : ""
      }
    `;
    detailShots.appendChild(mockup);
  });
}

function renderImpact(items) {
  detailImpact.innerHTML = "";
  items.forEach(([value, label]) => {
    const card = document.createElement("div");
    card.className = "impact-card";
    card.innerHTML = `<strong>${value}</strong><span>${label}</span>`;
    detailImpact.appendChild(card);
  });
}

function renderChallenges(items) {
  detailChallenges.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "challenge-card";
    card.innerHTML = `
      <div>
        <strong>Context</strong>
        <span>${item.problem}</span>
      </div>
      <div>
        <strong>My move</strong>
        <span>${item.solution}</span>
      </div>
      <div>
        <strong>Outcome</strong>
        <span>${item.result}</span>
      </div>
    `;
    detailChallenges.appendChild(card);
  });
}

function renderStack(items) {
  detailStack.innerHTML = "";
  items.forEach((item) => {
    const pill = document.createElement("span");
    pill.textContent = item;
    detailStack.appendChild(pill);
  });
}

function renderContributions(items) {
  detailContributions.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "contribution-card";
    card.textContent = item;
    detailContributions.appendChild(card);
  });
}

function renderComparisons(items) {
  detailComparisons.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "comparison-card";
    card.innerHTML = `
      <span>${item.label}</span>
      <div class="comparison-values">
        <strong>${item.before}</strong>
        <b>${item.after}</b>
      </div>
      <div class="comparison-bar" aria-hidden="true">
        <i style="width: ${item.value}%"></i>
      </div>
    `;
    detailComparisons.appendChild(card);
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    activateTab(tab.dataset.target);
  });
  tab.addEventListener("keydown", (event) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    activateTab(nextTab.dataset.target);
    nextTab.focus({ preventScroll: true });
  });
});

function applyAppFilter(filter) {
  let visibleCount = 0;
  let visibleOtherCount = 0;

  projectItems.forEach((item) => {
    const tags = (item.dataset.tags || "").split(/\s+/).filter(Boolean);
    const isMatch = filter === "all" || tags.includes(filter);
    item.classList.toggle("is-filtered-out", !isMatch);
    item.setAttribute("aria-hidden", String(!isMatch));
    if (item instanceof HTMLElement) {
      item.tabIndex = isMatch ? 0 : -1;
    }
    if (isMatch) {
      visibleCount += 1;
      if (item.classList.contains("other-project-item")) {
        visibleOtherCount += 1;
      }
    }
  });

  appFilterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (otherProjects) {
    otherProjects.hidden = filter !== "all" && visibleOtherCount === 0;
  }
  if (filterEmpty) {
    filterEmpty.hidden = visibleCount > 0;
  }
}

appFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyAppFilter(button.dataset.filter || "all");
  });
});

applyAppFilter("all");

disabledLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
  });
});

accTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;

    // close all
    accTriggers.forEach((t) => {
      t.setAttribute("aria-expanded", "false");
      const id = t.getAttribute("aria-controls");
      const p = id ? document.getElementById(id) : null;
      if (p) p.classList.remove("open");
    });

    // open current if it was closed
    if (!expanded) {
      trigger.setAttribute("aria-expanded", "true");
      if (panel) panel.classList.add("open");
    }
  });
});

function syncOrbitPressed() {
  orbitSkills.forEach((item) => {
    item.setAttribute("aria-pressed", String(item.classList.contains("is-active")));
  });
}

orbitSkills.forEach((skill) => {
  skill.addEventListener("click", () => {
    orbitSkills.forEach((item) => {
      if (item !== skill) item.classList.remove("is-active");
    });
    skill.classList.toggle("is-active");
    syncOrbitPressed();
  });

  skill.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      skill.click();
    } else if (event.key === "Escape") {
      skill.classList.remove("is-active");
      syncOrbitPressed();
    }
  });
});

projectItems.forEach((item) => {
  item.addEventListener("click", () => {
    openProjectDetail(item.dataset.project, item);
  });
  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectDetail(item.dataset.project, item);
    }
  });
});

if (projectBackBtn) {
  projectBackBtn.addEventListener("click", closeProjectDetail);
}

document.getElementById("view-project-detail")?.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProjectDetail();
});

// If the official logo asset fails to load, fall back to the text tile.
document.querySelectorAll("img[data-fallback-text]").forEach((img) => {
  img.addEventListener("error", () => {
    const fallback = document.createElement("span");
    fallback.className = "project-icon project-icon-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = img.dataset.fallbackText;
    img.replaceWith(fallback);
  });
});

descriptionToggle?.addEventListener("click", () => {
  const isExpanded = detailDescription.classList.toggle("is-expanded");
  descriptionToggle.textContent = isExpanded ? "Show less" : "Read more";
  descriptionToggle.setAttribute("aria-expanded", String(isExpanded));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  },
  {
    root: document.getElementById("view-project-detail"),
    threshold: 0.18,
  }
);

revealSections.forEach((section) => revealObserver.observe(section));

if (detailShots) {
  detailShots.addEventListener("pointermove", (event) => {
    const cards = detailShots.querySelectorAll(".phone-shot");
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const distance = event.clientX - (rect.left + rect.width / 2);
      const rotate = Math.max(-3, Math.min(3, distance / 85));
      card.style.setProperty("--tilt", `${rotate}deg`);
    });
  });

  detailShots.addEventListener("pointerleave", () => {
    detailShots.querySelectorAll(".phone-shot").forEach((card) => {
      card.style.setProperty("--tilt", "0deg");
    });
  });
}

function updateClock() {
  if (!clock) return;
  const now = new Date();
  const hrs = now.getHours() % 12 || 12;
  const mins = String(now.getMinutes()).padStart(2, "0");
  clock.textContent = `${hrs}:${mins}`;
}

function updateExperienceYears() {
  if (!experienceYears.length) return;
  const start = new Date(2017, 5, 1);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const hasReachedAnniversary =
    now.getMonth() > start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() >= start.getDate());

  if (!hasReachedAnniversary) {
    years -= 1;
  }

  experienceYears.forEach((item) => {
    item.textContent = `${Math.max(years, 0)}+`;
  });
}

updateClock();
updateExperienceYears();
setActiveView("home");
setInterval(updateClock, 30000);
