import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from "firebase/auth";
import { auth, firebaseConfigured, firebaseInitError } from "./firebase-config.js";

const translations = {
  en: {
    skipToContent: "Skip to main content",
    demoBanner: "DEMO EXPERIENCE · Information shown is sample data",
    learnMore: "Learn more",
    brandSubtitle: "YOUR AP CITIZEN GUIDE",
    districtLabel: "Your district",
    footerText: "A simpler way to find your next step. Built for the people of Andhra Pradesh.",
    footerDemo: "Independent demo · Not an official government website",
    home: "Home",
    schemes: "Schemes",
    scholarships: "Scholarships",
    jobs: "Jobs",
    admissions: "Admissions",
    news: "News & Updates",
    reminders: "My Reminders",
    assistant: "AI Assistant",
    profile: "My Profile",
    welcome: "YOUR NEXT STEP, MADE SIMPLE",
    heroTitlePrefix: "Good things are within ",
    heroTitleAccent: "your reach.",
    heroText: "Find the right government scheme, scholarship, job or opportunity — all in one place, made for you.",
    searchPlaceholder: "Try “student scholarship” or “income certificate”",
    searchButton: "Search",
    statOpportunities: "Opportunities",
    statDepartments: "Departments",
    statUpdated: "Last updated",
    statToday: "Today",
    categories: "Explore by category",
    categoriesHint: "Find the support that fits your journey",
    browseAll: "Browse all",
    recommended: "Picked for you",
    recommendedHint: "Popular opportunities for Andhra Pradesh citizens",
    latest: "The latest",
    latestHint: "Updates that matter to you",
    seeUpdates: "All updates",
    deadlines: "Coming up",
    deadlinesHint: "A little reminder goes a long way",
    viewAll: "View all",
    district: "Andhra Pradesh",
    deadline: "Deadline",
    benefit: "Benefit",
    eligibility: "Eligibility",
    learn: "View details",
    save: "Save reminder",
    saved: "Reminder saved",
    remove: "Remove",
    removedToast: "Reminder removed",
    demoData: "Demo data notice",
    demoNotice: "This independent prototype uses illustrative sample information. Confirm eligibility, dates and application details with the relevant Andhra Pradesh government department before applying.",
    schemesTitle: "Government schemes",
    schemesDesc: "Explore support programs and citizen services across Andhra Pradesh.",
    scholarshipsTitle: "Scholarships",
    scholarshipsDesc: "Find education support for students at every stage of their journey.",
    jobsTitle: "Jobs & careers",
    jobsDesc: "Explore sample public-sector openings and career opportunities in Andhra Pradesh.",
    admissionsTitle: "College admissions",
    admissionsDesc: "A simple starting point for admissions, entrance exams and counseling.",
    newsTitle: "News & updates",
    newsDesc: "Important announcements and public-service updates, gathered in one place.",
    remindersTitle: "My reminders",
    remindersDesc: "Keep the deadlines and opportunities you want to come back to.",
    assistantTitle: "Your AI assistant",
    assistantDesc: "Ask a question to explore public services. This demo assistant shares general guidance only.",
    profileTitle: "My profile",
    profileDesc: "Personalize your experience by choosing your district and interests.",
    all: "All",
    education: "Education",
    farmers: "Farmers",
    women: "Women",
    welfare: "Welfare",
    employment: "Employment",
    certificates: "Certificates",
    guestNote: "Demo mode: saved locally in this browser.",
    open: "Open",
    closingSoon: "Closing soon",
    upcoming: "Upcoming",
    chatGreeting: "Namaskaram! I’m your SARATHI guide. Ask me about schemes, certificates, scholarships, jobs or admissions in Andhra Pradesh.",
    chatPlaceholder: "Ask about a scheme, service or opportunity…",
    send: "Send",
    clearChat: "Clear chat",
    suggestions: "Try asking",
    suggestion1: "What scholarships are available for students?",
    suggestion2: "How do I apply for an income certificate?",
    suggestion3: "Show me farmer support schemes",
    chatDisclaimer: "Demo assistant · Verify details with the official department",
    chatRateLimit: "Please wait a moment before sending another message.",
    profileName: "Full name",
    profileDistrict: "Home district",
    profileInterests: "What are you interested in?",
    saveProfile: "Save my preferences",
    profileSaved: "Your preferences have been saved.",
    profileNameRequired: "Please enter a valid name (1–100 characters).",
    sampleProfile: "Citizen profile",
    profileNameSample: "Ananya Rao",
    reminderEmpty: "Nothing saved just yet.",
    reminderEmptyHint: "Save an opportunity to keep its deadline close at hand.",
    searchResults: "Search results",
    resultsFor: "Results for",
    noResults: "We couldn’t find a match.",
    noResultsHint: "Try another search, or explore a category instead.",
    noSearchTerm: "Type something to search for.",
    today: "Today",
    applyBy: "Apply by",
    application: "Application",
    sortBy: "Sample listings",
    loadingAccount: "Loading your account…",
    close: "Close",
    verifyBeforeApply: "Always verify eligibility, dates, and official application links on the respective Andhra Pradesh government portal before applying.",
    assistantUnavailable: "I can share general guidance, but this demo can't verify live application status. Please confirm dates and eligibility on the relevant official Andhra Pradesh department website.",
    assistantScholarship: "You could explore Jagananna Vidya Deevena and the Andhra Pradesh Post-Matric Scholarship. Eligibility depends on your course, income and category. Check the relevant AP welfare department for current criteria and application dates.",
    assistantCertificate: "Income certificate applications are generally handled through the Andhra Pradesh MeeSeva service centers or the state service portal. Keep your identity and income documents ready, and check your local center for the current process.",
    assistantFarmer: "Sample farmer-support programs include YSR Rythu Bharosa. Eligibility, benefits and enrollment dates can change, so confirm the latest details with your village/ward secretariat or the official agriculture department.",
    assistantJobs: "Browse the Jobs section for sample APPSC and state-government openings. Always check the official recruitment notification for the latest vacancies, eligibility, exam dates and application link.",
    assistantAdmission: "For engineering admissions, check the official AP EAPCET and counseling notifications. Dates, seat availability and eligibility vary each year; use this demo as a starting point only.",
    assistantDefault: "I can point you in the right direction. Browse Schemes, Scholarships, Jobs, Admissions or News & Updates for sample Andhra Pradesh information. For current details, confirm with the official department.",
    noneYet: "No listings in this category yet.",
    storageWarning: "Could not save changes in browser storage."
  },
  te: {
    skipToContent: "ప్రధాన విషయానికి వెళ్ళండి",
    demoBanner: "డెమో అనుభవం · ఇక్కడి సమాచారం నమూనా మాత్రమే",
    learnMore: "మరింత తెలుసుకోండి",
    brandSubtitle: "మీ ఆంధ్రప్రదేశ్ పౌర మార్గదర్శి",
    districtLabel: "మీ జిల్లా",
    footerText: "మీ తదుపరి అడుగును సులభంగా కనుగొనండి. ఆంధ్రప్రదేశ్ ప్రజల కోసం రూపొందించబడింది.",
    footerDemo: "స్వతంత్ర డెమో · అధికారిక ప్రభుత్వ వెబ్‌సైట్ కాదు",
    home: "హోమ్",
    schemes: "పథకాలు",
    scholarships: "స్కాలర్‌షిప్‌లు",
    jobs: "ఉద్యోగాలు",
    admissions: "ప్రవేశాలు",
    news: "వార్తలు & అప్‌డేట్లు",
    reminders: "నా రిమైండర్‌లు",
    assistant: "AI సహాయకుడు",
    profile: "నా ప్రొఫైల్",
    welcome: "మీ తదుపరి అడుగు, ఇప్పుడు సులభం",
    heroTitlePrefix: "మంచి అవకాశాలు మీ ",
    heroTitleAccent: "చేరువలోనే.",
    heroText: "మీకు సరిపోయే ప్రభుత్వ పథకం, స్కాలర్‌షిప్, ఉద్యోగం లేదా అవకాశాన్ని ఒకేచోట కనుగొనండి.",
    searchPlaceholder: "“విద్యార్థి స్కాలర్‌షిప్” లేదా “ఆదాయ ధృవీకరణ పత్రం” వెతకండి",
    searchButton: "వెతకండి",
    statOpportunities: "అవకాశాలు",
    statDepartments: "శాఖలు",
    statUpdated: "చివరి అప్‌డేట్",
    statToday: "ఈరోజు",
    categories: "వర్గాల వారీగా చూడండి",
    categoriesHint: "మీ ప్రయాణానికి సరిపోయే సహాయాన్ని కనుగొనండి",
    browseAll: "అన్నీ చూడండి",
    recommended: "మీ కోసం ఎంపిక చేసినవి",
    recommendedHint: "ఆంధ్రప్రదేశ్ పౌరుల కోసం ప్రముఖ అవకాశాలు",
    latest: "తాజా సమాచారం",
    latestHint: "మీకు ఉపయోగపడే అప్‌డేట్‌లు",
    seeUpdates: "అన్ని అప్‌డేట్‌లు",
    deadlines: "త్వరలో గడువు",
    deadlinesHint: "చిన్న రిమైండర్ ఎంతో సహాయపడుతుంది",
    viewAll: "అన్నీ చూడండి",
    district: "ఆంధ్రప్రదేశ్",
    deadline: "గడువు",
    benefit: "ప్రయోజనం",
    eligibility: "అర్హత",
    learn: "వివరాలు చూడండి",
    save: "రిమైండర్‌గా సేవ్ చేయండి",
    saved: "రిమైండర్ సేవ్ చేయబడింది",
    remove: "తొలగించండి",
    removedToast: "రిమైండర్ తొలగించబడింది",
    demoData: "డెమో సమాచారం",
    demoNotice: "ఈ స్వతంత్ర నమూనాలో ఉదాహరణ సమాచారం మాత్రమే ఉంది. దరఖాస్తు చేయడానికి ముందు సంబంధిత ఆంధ్రప్రదేశ్ ప్రభుత్వ శాఖతో అర్హత, తేదీలు, వివరాలను నిర్ధారించుకోండి.",
    schemesTitle: "ప్రభుత్వ పథకాలు",
    schemesDesc: "ఆంధ్రప్రదేశ్ అంతటా సహాయ పథకాలు మరియు పౌర సేవలను అన్వేషించండి.",
    scholarshipsTitle: "స్కాలర్‌షిప్‌లు",
    scholarshipsDesc: "విద్యార్థుల ప్రతి దశకు విద్యా సహాయాన్ని కనుగొనండి.",
    jobsTitle: "ఉద్యోగాలు & కెరీర్",
    jobsDesc: "ఆంధ్రప్రదేశ్‌లో ప్రభుత్వ ఉద్యోగాలు, కెరీర్ అవకాశాలను అన్వేషించండి.",
    admissionsTitle: "కళాశాల ప్రవేశాలు",
    admissionsDesc: "ప్రవేశాలు, ప్రవేశ పరీక్షలు, కౌన్సెలింగ్‌కు సులభమైన ప్రారంభం.",
    newsTitle: "వార్తలు & అప్‌డేట్‌లు",
    newsDesc: "ముఖ్యమైన ప్రకటనలు, ప్రజా సేవల అప్‌డేట్‌లు ఒకేచోట.",
    remindersTitle: "నా రిమైండర్‌లు",
    remindersDesc: "మీరు మళ్లీ చూడాలనుకునే గడువులు, అవకాశాలను గుర్తుంచుకోండి.",
    assistantTitle: "మీ AI సహాయకుడు",
    assistantDesc: "ప్రజా సేవల గురించి అడగండి. ఈ డెమో సహాయకుడు సాధారణ సమాచారాన్ని మాత్రమే అందిస్తుంది.",
    profileTitle: "నా ప్రొఫైల్",
    profileDesc: "మీ జిల్లా, ఆసక్తులను ఎంచుకుని మీ అనుభవాన్ని వ్యక్తిగతీకరించండి.",
    all: "అన్నీ",
    education: "విద్య",
    farmers: "రైతులు",
    women: "మహిళలు",
    welfare: "సంక్షేమం",
    employment: "ఉపాధి",
    certificates: "ధృవీకరణ పత్రాలు",
    guestNote: "డెమో మోడ్: ఈ బ్రౌజర్‌లో స్థానికంగా సేవ్ చేయబడింది.",
    open: "అందుబాటులో ఉంది",
    closingSoon: "గడువు సమీపిస్తోంది",
    upcoming: "త్వరలో",
    chatGreeting: "నమస్కారం! నేను మీ సారథి మార్గదర్శిని. ఆంధ్రప్రదేశ్ పథకాలు, ధృవపత్రాలు, స్కాలర్‌షిప్‌లు, ఉద్యోగాలు లేదా ప్రవేశాల గురించి అడగండి.",
    chatPlaceholder: "పథకం, సేవ లేదా అవకాశం గురించి అడగండి…",
    send: "పంపండి",
    clearChat: "చాట్ క్లియర్",
    suggestions: "ఇలా అడగండి",
    suggestion1: "విద్యార్థులకు ఏ స్కాలర్‌షిప్‌లు అందుబాటులో ఉన్నాయి?",
    suggestion2: "ఆదాయ ధృవీకరణ పత్రం కోసం ఎలా దరఖాస్తు చేయాలి?",
    suggestion3: "రైతుల కోసం సహాయ పథకాలు చూపండి",
    chatDisclaimer: "డెమో సహాయకుడు · అధికారిక శాఖతో వివరాలు నిర్ధారించుకోండి",
    chatRateLimit: "మరొక సందేశం పంపే ముందు కొంతసేపు వేచి ఉండండి.",
    profileName: "పూర్తి పేరు",
    profileDistrict: "సొంత జిల్లా",
    profileInterests: "మీ ఆసక్తులు ఏమిటి?",
    saveProfile: "నా అభిరుచులను సేవ్ చేయండి",
    profileSaved: "మీ అభిరుచులు సేవ్ చేయబడ్డాయి.",
    profileNameRequired: "దయచేసి సరైన పేరు (1–100 అక్షరాలు) నమోదు చేయండి.",
    sampleProfile: "పౌర ప్రొఫైల్",
    profileNameSample: "అనన్య రావు",
    reminderEmpty: "ఇంకా ఏమీ సేవ్ చేయలేదు.",
    reminderEmptyHint: "గడువును గుర్తుంచుకోవడానికి ఒక అవకాశాన్ని సేవ్ చేయండి.",
    searchResults: "వెతుకులాట ఫలితాలు",
    resultsFor: "వీటి కోసం ఫలితాలు",
    noResults: "సరిపోలే సమాచారం కనుగొనబడలేదు.",
    noResultsHint: "మరొక పదంతో వెతకండి లేదా ఒక వర్గాన్ని చూడండి.",
    noSearchTerm: "వెతకడానికి ఏదైనా నమోదు చేయండి.",
    today: "ఈరోజు",
    applyBy: "దరఖాస్తు గడువు",
    application: "దరఖాస్తు",
    sortBy: "నమూనా జాబితాలు",
    loadingAccount: "మీ ఖాతా లోడ్ అవుతోంది…",
    close: "మూసివేయి",
    verifyBeforeApply: "దరఖాస్తు చేయడానికి ముందు సంబంధిత ఆంధ్రప్రదేశ్ ప్రభుత్వ అధికారిక పోర్టల్‌లో అర్హత, తేదీలు మరియు లింక్‌లను నిర్ధారించుకోండి.",
    assistantUnavailable: "నేను సాధారణ మార్గదర్శకత్వం మాత్రమే అందించగలను. ప్రత్యక్ష దరఖాస్తు స్థితిని ఈ డెమో నిర్ధారించలేదు. దయచేసి సంబంధిత అధికారిక ఆంధ్రప్రదేశ్ శాఖ వెబ్‌సైట్‌లో తేదీలు, అర్హతలను నిర్ధారించుకోండి.",
    assistantScholarship: "జగనన్న విద్యా దీవెన, ఆంధ్రప్రదేశ్ పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్‌లను పరిశీలించవచ్చు. అర్హత మీ కోర్సు, ఆదాయం, వర్గంపై ఆధారపడి ఉంటుంది. తాజా నియమాలు, దరఖాస్తు తేదీల కోసం సంబంధిత AP సంక్షేమ శాఖను సంప్రదించండి.",
    assistantCertificate: "ఆదాయ ధృవీకరణ పత్రం దరఖాస్తులు సాధారణంగా ఆంధ్రప్రదేశ్ మీ సేవా కేంద్రాలు లేదా రాష్ట్ర సేవా పోర్టల్ ద్వారా నిర్వహించబడతాయి. గుర్తింపు, ఆదాయ పత్రాలను సిద్ధం చేసుకోండి; ప్రస్తుత ప్రక్రియను స్థానిక కేంద్రంలో తెలుసుకోండి.",
    assistantFarmer: "నమూనా రైతు సహాయ పథకాలలో వైఎస్సార్ రైతు భరోసా ఉంది. అర్హత, ప్రయోజనాలు, నమోదు తేదీలు మారవచ్చు. తాజా వివరాల కోసం గ్రామ/వార్డు సచివాలయం లేదా అధికారిక వ్యవసాయ శాఖను సంప్రదించండి.",
    assistantJobs: "నమూనా APPSC, రాష్ట్ర ప్రభుత్వ ఉద్యోగాల కోసం ఉద్యోగాల విభాగాన్ని చూడండి. ఖాళీలు, అర్హత, పరీక్ష తేదీలు, దరఖాస్తు లింక్ కోసం అధికారిక ప్రకటనను తప్పనిసరిగా పరిశీలించుకోండి.",
    assistantAdmission: "ఇంజనీరింగ్ ప్రవేశాల కోసం అధికారిక AP EAPCET, కౌన్సెలింగ్ ప్రకటనలను పరిశీలించండి. తేదీలు, సీట్లు, అర్హతలు ప్రతి సంవత్సరం మారవచ్చు; ఈ డెమోను ప్రారంభ సూచనగా మాత్రమే ఉపయోగించండి.",
    assistantDefault: "మీకు సరైన దిశలో మార్గనిర్దేశం చేస్తాను. ఆంధ్రప్రదేశ్ నమూనా సమాచారం కోసం పథకాలు, స్కాలర్‌షిప్‌లు, ఉద్యోగాలు, ప్రవేశాలు లేదా వార్తలు విభాగాన్ని చూడండి. తాజా వివరాల కోసం అధికారిక శాఖతో నిర్ధారించుకోండి.",
    noneYet: "ఈ వర్గంలో ఇంకా జాబితాలు లేవు.",
    storageWarning: "బ్రౌజర్ స్టోరేజ్‌లో మార్పులు సేవ్ చేయలేకపోయాము."
  }
};

const authTranslations = {
  en: {
    login: "Login",
    register: "Create account",
    dashboard: "Dashboard",
    logout: "Logout",
    loginTitle: "Welcome back",
    loginDescription: "Sign in to access your SARATHI dashboard and saved information.",
    registerTitle: "Create your SARATHI account",
    registerDescription: "Save your preferences and keep your opportunities close at hand.",
    name: "Full name",
    email: "Email address",
    password: "Password",
    confirmPassword: "Confirm password",
    loginAction: "Sign in",
    registerAction: "Create account",
    googleSignIn: "Continue with Google",
    googleDivider: "or",
    googlePopupClosed: "Google sign-in was cancelled. Please try again.",
    googlePopupBlocked: "Your browser blocked the sign-in popup. Allow popups for this site and try again.",
    googleDisabled: "Google sign-in is disabled. Enable it in Firebase Console → Authentication → Sign-in method.",
    googleAccountExists: "An account already exists with this email using a different sign-in method.",
    googleUnauthorizedDomain: "This domain is not authorized for Google sign-in. Add it in Firebase Console.",
    forgotPassword: "Forgot password?",
    resetTitle: "Reset your password",
    resetDescription: "Enter your account email and we will send a password reset link if an account exists.",
    resetAction: "Send reset link",
    resetSent: "If an account exists for that email, a password reset link has been sent.",
    backToLogin: "Back to sign in",
    noAccount: "New to SARATHI?",
    haveAccount: "Already have an account?",
    registerLink: "Create an account",
    loginLink: "Sign in",
    showPassword: "Show password",
    hidePassword: "Hide password",
    showShort: "Show",
    hideShort: "Hide",
    strengthLabel: "Password strength",
    strengthWeak: "Weak",
    strengthFair: "Fair",
    strengthGood: "Good",
    strengthStrong: "Strong",
    setup: "Firebase is not configured yet. Copy .env.example to .env.local, add your Firebase web app values, and restart the development server.",
    authProblem: "Authentication could not be initialized. Please check the Firebase configuration and try again.",
    required: "Please complete all required fields.",
    nameInvalid: "Enter a full name between 1 and 100 characters.",
    passwordPolicy: "Use at least 8 characters, including at least one letter and one number.",
    passwordMismatch: "The passwords do not match.",
    invalidCredential: "Invalid email or password.",
    emailInUse: "An account already exists for this email address.",
    weakPassword: "The password is too weak. Use at least 8 characters, including a letter and a number.",
    invalidEmail: "Enter a valid email address.",
    tooManyRequests: "Too many attempts. Please wait and try again.",
    userDisabled: "This account has been disabled. Contact support for help.",
    networkError: "A network error occurred. Check your connection and try again.",
    unexpectedError: "Authentication failed. Please try again.",
    registered: "Your account was created successfully.",
    dashboardWelcome: "Your SARATHI dashboard",
    accountDetails: "Account details",
    quickLinks: "Explore SARATHI",
    savedCount: "Saved reminders",
    currentDistrict: "Selected district",
    emailVerified: "Email verified",
    emailUnverified: "Email not verified",
    sendVerification: "Send verification email",
    verificationSent: "Verification email sent. Check your inbox.",
    loginRequired: "Sign in to access this page.",
    logoutFailed: "Could not log out. Please try again.",
    signedOut: "You have been signed out."
  },
  te: {
    login: "లాగిన్",
    register: "ఖాతా సృష్టించండి",
    dashboard: "డ్యాష్‌బోర్డ్",
    logout: "లాగ్ అవుట్",
    loginTitle: "తిరిగి స్వాగతం",
    loginDescription: "మీ SARATHI డ్యాష్‌బోర్డ్ మరియు సేవ్ చేసిన సమాచారాన్ని చూడటానికి లాగిన్ చేయండి.",
    registerTitle: "మీ SARATHI ఖాతాను సృష్టించండి",
    registerDescription: "మీ అభిరుచులను సేవ్ చేసి, అవకాశాలను సులభంగా చూడండి.",
    name: "పూర్తి పేరు",
    email: "ఇమెయిల్ చిరునామా",
    password: "పాస్‌వర్డ్",
    confirmPassword: "పాస్‌వర్డ్‌ను నిర్ధారించండి",
    loginAction: "లాగిన్",
    registerAction: "ఖాతా సృష్టించండి",
    googleSignIn: "Google తో కొనసాగండి",
    googleDivider: "లేదా",
    googlePopupClosed: "Google లాగిన్ రద్దు చేయబడింది. దయచేసి మళ్లీ ప్రయత్నించండి.",
    googlePopupBlocked: "బ్రౌజర్ లాగిన్ పాప్-అప్‌ను బ్లాక్ చేసింది. పాప్-అప్‌లను అనుమతించి మళ్లీ ప్రయత్నించండి.",
    googleDisabled: "Google లాగిన్ నిలిపివేయబడింది. Firebase Consoleలో దీన్ని ప్రారంభించండి.",
    googleAccountExists: "ఈ ఇమెయిల్‌తో ఇప్పటికే వేరే లాగిన్ పద్ధతిలో ఖాతా ఉంది.",
    googleUnauthorizedDomain: "ఈ డొమైన్‌కు Google లాగిన్ అనుమతి లేదు. Firebase Consoleలో దీన్ని జోడించండి.",
    forgotPassword: "పాస్‌వర్డ్ మర్చిపోయారా?",
    resetTitle: "పాస్‌వర్డ్ రీసెట్ చేయండి",
    resetDescription: "మీ ఇమెయిల్ నమోదు చేయండి; ఖాతా ఉన్నట్లయితే రీసెట్ లింక్ పంపుతాము.",
    resetAction: "రీసెట్ లింక్ పంపండి",
    resetSent: "ఆ ఇమెయిల్‌తో ఖాతా ఉన్నట్లయితే పాస్‌వర్డ్ రీసెట్ లింక్ పంపబడింది.",
    backToLogin: "లాగిన్‌కు తిరిగి వెళ్లండి",
    noAccount: "SARATHIలో కొత్తవారా?",
    haveAccount: "ఇప్పటికే ఖాతా ఉందా?",
    registerLink: "ఖాతా సృష్టించండి",
    loginLink: "లాగిన్",
    showPassword: "పాస్‌వర్డ్ చూపు",
    hidePassword: "పాస్‌వర్డ్ దాచు",
    showShort: "చూపు",
    hideShort: "దాచు",
    strengthLabel: "పాస్‌వర్డ్ బలం",
    strengthWeak: "బలహీనం",
    strengthFair: "సాధారణం",
    strengthGood: "మంచిది",
    strengthStrong: "బలమైనది",
    setup: "Firebase ఇంకా కాన్ఫిగర్ కాలేదు. .env.example ను .env.local గా కాపీ చేసి, Firebase వెబ్ యాప్ విలువలను జోడించి, సర్వర్‌ను మళ్లీ ప్రారంభించండి.",
    authProblem: "ప్రామాణీకరణ ప్రారంభం కాలేదు. Firebase కాన్ఫిగరేషన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
    required: "అన్ని తప్పనిసరి వివరాలను నమోదు చేయండి.",
    nameInvalid: "1 నుండి 100 అక్షరాల మధ్య పూర్తి పేరు నమోదు చేయండి.",
    passwordPolicy: "కనీసం 8 అక్షరాలు, ఒక అక్షరం మరియు ఒక సంఖ్య ఉపయోగించండి.",
    passwordMismatch: "పాస్‌వర్డ్‌లు సరిపోలలేదు.",
    invalidCredential: "ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు.",
    emailInUse: "ఈ ఇమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది.",
    weakPassword: "పాస్‌వర్డ్ బలహీనంగా ఉంది. కనీసం 8 అక్షరాలు, ఒక అక్షరం మరియు సంఖ్య ఉపయోగించండి.",
    invalidEmail: "చెల్లుబాటు అయ్యే ఇమెయిల్ చిరునామా నమోదు చేయండి.",
    tooManyRequests: "చాలా ప్రయత్నాలు జరిగాయి. కొంతసేపటి తర్వాత మళ్లీ ప్రయత్నించండి.",
    userDisabled: "ఈ ఖాతా నిలిపివేయబడింది.",
    networkError: "నెట్‌వర్క్ సమస్య ఏర్పడింది. కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
    unexpectedError: "ప్రామాణీకరణ విఫలమైంది. మళ్లీ ప్రయత్నించండి.",
    registered: "మీ ఖాతా విజయవంతంగా సృష్టించబడింది.",
    dashboardWelcome: "మీ SARATHI డ్యాష్‌బోర్డ్",
    accountDetails: "ఖాతా వివరాలు",
    quickLinks: "SARATHI అన్వేషించండి",
    savedCount: "సేవ్ చేసిన రిమైండర్‌లు",
    currentDistrict: "ఎంచుకున్న జిల్లా",
    emailVerified: "ఇమెయిల్ ధృవీకరించబడింది",
    emailUnverified: "ఇమెయిల్ ధృవీకరించబడలేదు",
    sendVerification: "ధృవీకరణ ఇమెయిల్ పంపండి",
    verificationSent: "ధృవీకరణ ఇమెయిల్ పంపబడింది. మీ ఇన్‌బాక్స్ చూడండి.",
    loginRequired: "ఈ పేజీని చూడటానికి లాగిన్ చేయండి.",
    logoutFailed: "లాగ్ అవుట్ కాలేదు. మళ్లీ ప్రయత్నించండి.",
    signedOut: "మీరు లాగ్ అవుట్ అయ్యారు."
  }
};

const navItems = [
  ["home", "/", "⌂"],
  ["schemes", "/schemes", "◈"],
  ["scholarships", "/scholarships", "✳"],
  ["jobs", "/jobs", "▤"],
  ["admissions", "/admissions", "⌑"],
  ["news", "/news", "◷"],
  ["reminders", "/reminders", "♡"],
  ["assistant", "/assistant", "✧"],
  ["profile", "/profile", "○"]
];

const categories = [
  { key: "schemes", icon: "◈", tone: "orange", count: "24" },
  { key: "scholarships", icon: "✳", tone: "green", count: "18" },
  { key: "jobs", icon: "▤", tone: "blue", count: "12" },
  { key: "admissions", icon: "⌑", tone: "purple", count: "08" },
  { key: "certificates", label: { en: "Certificates", te: "ధృవీకరణ పత్రాలు" }, icon: "▧", tone: "rose", count: "06" },
  { key: "news", icon: "◷", tone: "teal", count: "15" }
];

const listings = [
  {
    id: "rythu",
    page: "schemes",
    category: "farmers",
    title: { en: "YSR Rythu Bharosa", te: "వైఎస్సార్ రైతు భరోసా" },
    description: { en: "Income support for eligible farmer families in Andhra Pradesh.", te: "ఆంధ్రప్రదేశ్‌లో అర్హులైన రైతు కుటుంబాలకు ఆదాయ మద్దతు." },
    benefit: { en: "Up to ₹13,500 / year", te: "ఏడాదికి ₹13,500 వరకు" },
    deadline: { en: "Enrollment window varies", te: "నమోదు గడువు మారవచ్చు" },
    eligibility: { en: "Small, marginal & eligible tenant farmer families in AP.", te: "AP లోని అర్హులైన చిన్న, సన్నకారు మరియు కౌలు రైతు కుటుంబాలు." },
    tag: { en: "Farmer welfare", te: "రైతు సంక్షేమం" }
  },
  {
    id: "vidya",
    page: "schemes",
    category: "education",
    title: { en: "Jagananna Vidya Deevena", te: "జగనన్న విద్యా దీవెన" },
    description: { en: "Tuition fee reimbursement support for eligible students in higher education.", te: "ఉన్నత విద్యలో అర్హులైన విద్యార్థులకు ఫీజు రీయింబర్స్‌మెంట్ సహాయం." },
    benefit: { en: "Eligible tuition fees", te: "అర్హమైన ట్యూషన్ ఫీజులు" },
    deadline: { en: "Check latest schedule", te: "తాజా షెడ్యూల్ చూడండి" },
    eligibility: { en: "Eligible AP students enrolled in ITI, Polytechnic, Degree, Engineering & PG courses.", te: "ITI, పాలిటెక్నిక్, డిగ్రీ, ఇంజినీరింగ్, PG కోర్సుల్లో చేరిన అర్హులైన AP విద్యార్థులు." },
    tag: { en: "Education", te: "విద్య" }
  },
  {
    id: "amma",
    page: "schemes",
    category: "women",
    title: { en: "YSR Cheyutha", te: "వైఎస్సార్ చేయూత" },
    description: { en: "Livelihood support and opportunities for eligible women.", te: "అర్హులైన మహిళలకు జీవనోపాధి మద్దతు, అవకాశాలు." },
    benefit: { en: "Up to ₹18,750 / year", te: "ఏడాదికి ₹18,750 వరకు" },
    deadline: { en: "Check local secretariat", te: "స్థానిక సచివాలయంలో తెలుసుకోండి" },
    eligibility: { en: "Eligible women aged 45–60 from designated communities meeting income criteria.", te: "ఆదాయ నిబంధనలు నెరవేర్చే 45–60 ఏళ్ల అర్హులైన మహిళలు." },
    tag: { en: "Women", te: "మహిళలు" }
  },
  {
    id: "pension",
    page: "schemes",
    category: "welfare",
    title: { en: "NTR Bharosa Pension", te: "ఎన్టీఆర్ భరోసా పెన్షన్" },
    description: { en: "Monthly social security pension support for eligible residents.", te: "అర్హులైన నివాసితులకు నెలవారీ సామాజిక భద్రతా పెన్షన్." },
    benefit: { en: "Monthly pension support", te: "నెలవారీ పెన్షన్ సహాయం" },
    deadline: { en: "Applications through secretariat", te: "సచివాలయం ద్వారా దరఖాస్తులు" },
    eligibility: { en: "Senior citizens, widows, persons with disabilities, and other eligible residents.", te: "వృద్ధులు, వితంతువులు, దివ్యాంగులు మరియు ఇతర అర్హులైన నివాసితులు." },
    tag: { en: "Social welfare", te: "సామాజిక సంక్షేమం" }
  },
  {
    id: "income-cert",
    page: "schemes",
    category: "certificates",
    title: { en: "Income Certificate (MeeSeva)", te: "ఆదాయ ధృవీకరణ పత్రం (మీ సేవ)" },
    description: { en: "Official income proof required for scholarships, fee reimbursement and welfare schemes.", te: "స్కాలర్‌షిప్‌లు, ఫీజు రీయింబర్స్‌మెంట్, సంక్షేమ పథకాలకు అవసరమైన ఆదాయ ధృవీకరణ పత్రం." },
    benefit: { en: "Accepted across AP schemes", te: "AP పథకాలన్నింటికీ చెల్లుబాటు" },
    deadline: { en: "Apply anytime via MeeSeva", te: "మీ సేవ ద్వారా ఎప్పుడైనా దరఖాస్తు" },
    eligibility: { en: "Residents of AP with valid ration/Aadhaar card and family income declaration.", te: "రేషన్/ఆధార్ కార్డు మరియు కుటుంబ ఆదాయ వివరాలతో AP నివాసితులు." },
    tag: { en: "Certificate", te: "ధృవీకరణ పత్రం" }
  },
  {
    id: "caste-cert",
    page: "schemes",
    category: "certificates",
    title: { en: "Caste / Community Certificate", te: "కుల / కమ్యూనిటీ ధృవీకరణ పత్రం" },
    description: { en: "Integrated community and date-of-birth certificate issued through village/ward secretariats.", te: "గ్రామ/వార్డు సచివాలయాల ద్వారా జారీ చేసే ఇంటిగ్రేటెడ్ కుల, జనన తేదీ ధృవీకరణ పత్రం." },
    benefit: { en: "Admissions & reservation proof", te: "ప్రవేశాలు & రిజర్వేషన్ ధృవీకరణ" },
    deadline: { en: "Apply anytime via Secretariat", te: "సచివాలయం ద్వారా ఎప్పుడైనా దరఖాస్తు" },
    eligibility: { en: "AP citizens providing school records, Aadhaar and family community proof.", te: "పాఠశాల రికార్డులు, ఆధార్, కుటుంబ ధృవీకరణతో AP పౌరులు." },
    tag: { en: "Certificate", te: "ధృవీకరణ పత్రం" }
  },
  {
    id: "residence-cert",
    page: "schemes",
    category: "certificates",
    title: { en: "Residence / Nativity Certificate", te: "నివాస / స్థానికత ధృవీకరణ పత్రం" },
    description: { en: "Proof of continuous residence in Andhra Pradesh for education and employment applications.", te: "విద్య, ఉద్యోగ దరఖాస్తుల కోసం ఆంధ్రప్రదేశ్ నివాస ధృవీకరణ పత్రం." },
    benefit: { en: "Local-status verification", te: "స్థానికత నిర్ధారణ" },
    deadline: { en: "Apply anytime via MeeSeva", te: "మీ సేవ ద్వారా ఎప్పుడైనా దరఖాస్తు" },
    eligibility: { en: "Citizens residing continuously in the state with address proof documents.", te: "చిరునామా పత్రాలతో రాష్ట్రంలో నివసిస్తున్న పౌరులు." },
    tag: { en: "Certificate", te: "ధృవీకరణ పత్రం" }
  },
  {
    id: "postmatric",
    page: "scholarships",
    category: "education",
    title: { en: "AP Post-Matric Scholarship", te: "ఏపీ పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్" },
    description: { en: "Financial assistance for eligible students pursuing post-matric studies.", te: "మెట్రిక్ తర్వాత చదువుతున్న అర్హులైన విద్యార్థులకు ఆర్థిక సహాయం." },
    benefit: { en: "Tuition & maintenance support", te: "ట్యూషన్, నిర్వహణ సహాయం" },
    deadline: { en: "Check current academic year", te: "ప్రస్తుత విద్యా సంవత్సరం వివరాలు చూడండి" },
    eligibility: { en: "AP resident students meeting family income and attendance requirements.", te: "కుటుంబ ఆదాయ, హాజరు నిబంధనలు నెరవేర్చే AP విద్యార్థులు." },
    tag: { en: "Higher education", te: "ఉన్నత విద్య" }
  },
  {
    id: "nsp",
    page: "scholarships",
    category: "education",
    title: { en: "National Scholarship Portal", te: "నేషనల్ స్కాలర్‌షిప్ పోర్టల్" },
    description: { en: "Explore central scholarship opportunities open to eligible AP students.", te: "అర్హులైన AP విద్యార్థులకు కేంద్ర స్కాలర్‌షిప్ అవకాశాలు." },
    benefit: { en: "Varies by scholarship", te: "స్కాలర్‌షిప్‌ను బట్టి మారుతుంది" },
    deadline: { en: "Dates vary by scheme", te: "పథకాన్ని బట్టి తేదీలు మారతాయి" },
    eligibility: { en: "Merit, minority, and category-specific criteria defined by each central ministry.", te: "సంబంధిత కేంద్ర మంత్రిత్వ శాఖ నిర్ణయించిన అర్హతా నిబంధనలు." },
    tag: { en: "Multiple categories", te: "వివిధ వర్గాలు" }
  },
  {
    id: "jvd",
    page: "scholarships",
    category: "education",
    title: { en: "Jagananna Vasathi Deevena", te: "జగనన్న వసతి దీవెన" },
    description: { en: "Hostel, boarding and mess support for eligible students in higher education.", te: "ఉన్నత విద్యలో అర్హులైన విద్యార్థులకు హాస్టల్, భోజన, వసతి సహాయం." },
    benefit: { en: "Up to ₹20,000 / year", te: "ఏడాదికి ₹20,000 వరకు" },
    deadline: { en: "Check latest schedule", te: "తాజా షెడ్యూల్ చూడండి" },
    eligibility: { en: "Students in recognized ITI, Polytechnic, Degree & PG colleges meeting state income norms.", te: "రాష్ట్ర ఆదాయ నిబంధనలు నెరవేర్చే ITI, పాలిటెక్నిక్, డిగ్రీ, PG విద్యార్థులు." },
    tag: { en: "Hostel support", te: "వసతి సహాయం" }
  },
  {
    id: "appsc",
    page: "jobs",
    category: "employment",
    title: { en: "APPSC Group II Services", te: "APPSC గ్రూప్ II సర్వీసెస్" },
    description: { en: "Sample listing: state administrative and executive service recruitment.", te: "నమూనా జాబితా: రాష్ట్ర పరిపాలనా, కార్యనిర్వాహక సేవల నియామకం." },
    benefit: { en: "State government careers", te: "రాష్ట్ర ప్రభుత్వ ఉద్యోగాలు" },
    deadline: { en: "Notification dates may vary", te: "ప్రకటన తేదీలు మారవచ్చు" },
    eligibility: { en: "Degree holders meeting APPSC age and qualification criteria.", te: "APPSC వయస్సు, విద్యార్హత నిబంధనలు నెరవేర్చే డిగ్రీ ఉత్తీర్ణులు." },
    tag: { en: "Public service", te: "ప్రజా సేవ" }
  },
  {
    id: "dsct",
    page: "jobs",
    category: "employment",
    title: { en: "AP Mega DSC Teacher Recruitment", te: "ఏపీ మెగా డీఎస్సీ ఉపాధ్యాయ నియామకం" },
    description: { en: "Sample listing: teacher recruitment information for Andhra Pradesh.", te: "నమూనా జాబితా: ఆంధ్రప్రదేశ్ ఉపాధ్యాయ నియామక సమాచారం." },
    benefit: { en: "Teaching opportunities", te: "బోధనా అవకాశాలు" },
    deadline: { en: "Refer to official notification", te: "అధికారిక ప్రకటన చూడండి" },
    eligibility: { en: "Qualified teaching candidates with required TET / D.Ed / B.Ed credentials.", te: "TET / D.Ed / B.Ed అర్హత గల ఉపాధ్యాయ అభ్యర్థులు." },
    tag: { en: "Education jobs", te: "విద్యా ఉద్యోగాలు" }
  },
  {
    id: "constable",
    page: "jobs",
    category: "employment",
    title: { en: "AP Police Constable Recruitment", te: "ఏపీ పోలీస్ కానిస్టేబుల్ నియామకం" },
    description: { en: "Sample listing: state police service recruitment and eligibility information.", te: "నమూనా జాబితా: రాష్ట్ర పోలీస్ నియామక, అర్హత సమాచారం." },
    benefit: { en: "Uniformed services", te: "యూనిఫాం సేవలు" },
    deadline: { en: "Check official AP SLPRB updates", te: "అధికారిక AP SLPRB అప్‌డేట్‌లు చూడండి" },
    eligibility: { en: "Intermediate pass meeting physical and age standards set by AP SLPRB.", te: "AP SLPRB నిర్ణయించిన శారీరక, వయస్సు ప్రమాణాలు గల ఇంటర్మీడియట్ ఉత్తీర్ణులు." },
    tag: { en: "Public safety", te: "ప్రజా భద్రత" }
  },
  {
    id: "eapcet",
    page: "admissions",
    category: "education",
    title: { en: "AP EAPCET 2026", te: "ఏపీ ఈఏపీసెట్ 2026" },
    description: { en: "Sample guide to engineering, agriculture and pharmacy entrance admissions.", te: "ఇంజినీరింగ్, వ్యవసాయం, ఫార్మసీ ప్రవేశాల నమూనా మార్గదర్శి." },
    benefit: { en: "Undergraduate admissions", te: "అండర్‌గ్రాడ్యుయేట్ ప్రవేశాలు" },
    deadline: { en: "Dates to be announced", te: "తేదీలు ప్రకటించాల్సి ఉంది" },
    eligibility: { en: "Intermediate (10+2) students with relevant science/mathematics subjects.", te: "సంబంధిత సైన్స్/గణితం సబ్జెక్టులతో ఇంటర్మీడియట్ (10+2) విద్యార్థులు." },
    tag: { en: "Entrance exam", te: "ప్రవేశ పరీక్ష" }
  },
  {
    id: "ecet",
    page: "admissions",
    category: "education",
    title: { en: "AP ECET Lateral Entry", te: "ఏపీ ఈసెట్ లేటరల్ ఎంట్రీ" },
    description: { en: "Sample guide to lateral entry admissions for diploma and B.Sc. students.", te: "డిప్లొమా, B.Sc. విద్యార్థుల లేటరల్ ఎంట్రీ ప్రవేశాల నమూనా మార్గదర్శి." },
    benefit: { en: "Lateral entry admissions", te: "లేటరల్ ఎంట్రీ ప్రవేశాలు" },
    deadline: { en: "Check official schedule", te: "అధికారిక షెడ్యూల్ చూడండి" },
    eligibility: { en: "Diploma holders and B.Sc. (Mathematics) graduates seeking 2nd-year entry.", te: "రెండవ సంవత్సరం ప్రవేశం కోరుకునే డిప్లొమా, B.Sc. విద్యార్థులు." },
    tag: { en: "Entrance exam", te: "ప్రవేశ పరీక్ష" }
  },
  {
    id: "icet",
    page: "admissions",
    category: "education",
    title: { en: "AP ICET Counselling", te: "ఏపీ ఐసెట్ కౌన్సెలింగ్" },
    description: { en: "Sample MBA and MCA admission counseling information.", te: "MBA, MCA ప్రవేశ కౌన్సెలింగ్ నమూనా సమాచారం." },
    benefit: { en: "MBA & MCA admissions", te: "MBA, MCA ప్రవేశాలు" },
    deadline: { en: "Dates to be announced", te: "తేదీలు ప్రకటించాల్సి ఉంది" },
    eligibility: { en: "Qualified graduates meeting AP ICET rank and degree requirements.", te: "AP ICET ర్యాంక్, డిగ్రీ అర్హత గల అభ్యర్థులు." },
    tag: { en: "Counselling", te: "కౌన్సెలింగ్" }
  }
];

const updates = [
  { day: "20", month: "JAN", title: { en: "EAPCET counselling: keep your certificates ready", te: "EAPCET కౌన్సెలింగ్: ధృవీకరణ పత్రాలు సిద్ధం చేసుకోండి" }, meta: { en: "Admissions · Sample update", te: "ప్రవేశాలు · నమూనా అప్‌డేట్" } },
  { day: "16", month: "JAN", title: { en: "Post-matric scholarship applications: check eligibility", te: "పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్: అర్హత తెలుసుకోండి" }, meta: { en: "Education · Sample update", te: "విద్య · నమూనా అప్‌డేట్" } },
  { day: "12", month: "JAN", title: { en: "APPSC notification watch: visit the official portal", te: "APPSC ప్రకటన: అధికారిక పోర్టల్‌ను చూడండి" }, meta: { en: "Employment · Sample update", te: "ఉపాధి · నమూనా అప్‌డేట్" } },
  { day: "08", month: "JAN", title: { en: "MeeSeva services: check your nearest service center", te: "మీ సేవా సేవలు: సమీప కేంద్రాన్ని తెలుసుకోండి" }, meta: { en: "Citizen services · Sample update", te: "పౌర సేవలు · నమూనా అప్‌డేట్" } }
];

const deadlines = [
  { id: "eapcet", icon: "✳", title: { en: "AP EAPCET counselling", te: "ఏపీ EAPCET కౌన్సెలింగ్" }, when: { en: "Illustrative sample · 20 Jan 2027", te: "నమూనా తేదీ · 20 జనవరి 2027" }, days: { en: "Demo date", te: "డెమో తేదీ" } },
  { id: "postmatric", icon: "◈", title: { en: "Post-matric scholarship", te: "పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్" }, when: { en: "Illustrative sample · 31 Jan 2027", te: "నమూనా తేదీ · 31 జనవరి 2027" }, days: { en: "Demo date", te: "డెమో తేదీ" } },
  { id: "appsc", icon: "▤", title: { en: "APPSC notifications", te: "APPSC ప్రకటనలు" }, when: { en: "Illustrative sample · 14 Feb 2027", te: "నమూనా తేదీ · 14 ఫిబ్రవరి 2027" }, days: { en: "Demo date", te: "డెమో తేదీ" } }
];

const categoriesForFilter = ["all", "education", "farmers", "women", "welfare", "certificates", "employment"];
const allowedDistricts = new Set(["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Kurnool", "East Godavari"]);
const interestOptions = [
  ["Education", "education"],
  ["Farmer support", "farmers"],
  ["Government jobs", "employment"],
  ["Women & family welfare", "women"],
  ["All opportunities", "all"]
];
const allowedInterests = new Set(interestOptions.map(([value]) => value));
const knownListingIds = new Set(listings.map(item => item.id));
const privateRoutes = new Set(["dashboard"]);

const $ = selector => document.querySelector(selector);
const escapeHtml = value =>
  String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function safeReadSavedIds(uid) {
  if (!uid) return [];
  try {
    const raw = safeGetStorage(`sarathi-reminders:${uid}`);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter(id => typeof id === "string" && knownListingIds.has(id)))];
  } catch {
    return [];
  }
}

function safeReadProfile(uid) {
  const fallback = { name: "", interest: "Education" };
  if (!uid) return fallback;
  try {
    const raw = safeGetStorage(`sarathi-profile:${uid}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fallback;
    return {
      name: typeof parsed.name === "string" ? parsed.name.trim().slice(0, 100) : "",
      interest: allowedInterests.has(parsed.interest) ? parsed.interest : "Education"
    };
  } catch {
    return fallback;
  }
}

let lang = safeGetStorage("sarathi-language") === "te" ? "te" : "en";
let savedIds = [];
let userProfile = { name: "", interest: "Education" };
let currentFilter = "all";
let toastTimer;
let lastChatSentAt = 0;
let currentUser = null;
let authReady = false;
let authFailure = firebaseInitError;
let lastFocusedBeforeModal = null;

const t = key => translations[lang][key] || translations.en[key] || key;
const at = key => authTranslations[lang][key] || authTranslations.en[key] || key;
const text = item => (typeof item === "string" ? item : item?.[lang] || item?.en || "");
const getInitials = name =>
  String(name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() || "")
    .join("") || "AP";

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, "");
  return (hash.split("?")[0] || "home").toLowerCase();
}

function activeStorageKey() {
  return currentUser?.uid || "guest";
}

function loadUserLocalState(user) {
  const key = user?.uid || "guest";
  savedIds = safeReadSavedIds(key);
  userProfile = safeReadProfile(key);
  if (user?.uid && !userProfile.name && user.displayName) {
    userProfile.name = user.displayName.trim().slice(0, 100);
  }
}

function isValidEmail(email) {
  return email.length > 0 && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function evaluatePasswordStrength(password) {
  if (!password) return { score: 0, labelKey: "strengthWeak", tone: "weak" };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/\p{L}/u.test(password) && /[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9\s]/.test(password)) score += 1;
  if (score <= 1) return { score: 1, labelKey: "strengthWeak", tone: "weak" };
  if (score === 2) return { score: 2, labelKey: "strengthFair", tone: "fair" };
  if (score === 3) return { score: 3, labelKey: "strengthGood", tone: "good" };
  return { score: 4, labelKey: "strengthStrong", tone: "strong" };
}

function authLink(key, path, active) {
  return `<a class="nav-link nav-auth-link ${active ? "active" : ""}" href="#${escapeHtml(path)}"${active ? ' aria-current="page"' : ""}>${escapeHtml(at(key))}</a>`;
}

function setMobileMenuOpen(open) {
  const nav = $("#mainNav");
  const button = $("#mobileMenuButton");
  const backdrop = $("#navBackdrop");
  if (!nav || !button || !backdrop) return;
  nav.classList.toggle("open", open);
  button.setAttribute("aria-expanded", open ? "true" : "false");
  backdrop.hidden = !open;
}

function updateChrome() {
  document.documentElement.lang = lang === "te" ? "te" : "en";
  document.body.classList.toggle("telugu", lang === "te");
  $("#languageLabel").textContent = lang === "en" ? "తెలుగు" : "English";
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const key = node.dataset.i18n;
    if (translations[lang][key]) node.textContent = t(key);
  });

  const route = currentRoute();
  const links = navItems
    .map(([key, path, icon]) => {
      const active = route === key;
      const badge = key === "reminders" && savedIds.length > 0 ? `<span class="nav-badge">${escapeHtml(savedIds.length)}</span>` : "";
      return `<a class="nav-link ${active ? "active" : ""}" href="#${escapeHtml(path)}"${active ? ' aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${escapeHtml(icon)}</span><span>${escapeHtml(t(key))}</span>${badge}</a>`;
    })
    .join("");

  const accountLinks = currentUser
    ? `<div class="nav-spacer"></div>${authLink("dashboard", "/dashboard", route === "dashboard")}<button class="nav-link auth-logout-button" type="button" data-logout>${escapeHtml(at("logout"))}</button>`
    : `<div class="nav-spacer"></div>${authLink("login", "/login", route === "login")}${authLink("register", "/register", route === "register")}`;

  $("#mainNav").innerHTML = links + accountLinks;
  $("#mobileMenuButton").setAttribute("aria-expanded", $("#mainNav").classList.contains("open") ? "true" : "false");
}

function pageIntroText(titleText, descriptionText) {
  return `<div class="page-intro"><div><span class="eyebrow">SARATHI · ${escapeHtml(t("district"))}</span><h1>${escapeHtml(titleText)}</h1><p>${escapeHtml(descriptionText)}</p></div></div>`;
}

function pageIntro(titleKey, descriptionKey) {
  return pageIntroText(t(titleKey), t(descriptionKey));
}

function card(item, action = false) {
  const saved = savedIds.includes(item.id);
  return `<article class="listing-card">
    <div class="scheme-card-top">
      <span class="scheme-tag">${escapeHtml(text(item.tag))}</span>
      <span class="card-type">${escapeHtml(t("sortBy"))}</span>
    </div>
    <h3>${escapeHtml(text(item.title))}</h3>
    <p>${escapeHtml(text(item.description))}</p>
    <div class="scheme-meta">
      <span>◈ ${escapeHtml(text(item.benefit))}</span>
      <span>◷ ${escapeHtml(text(item.deadline))}</span>
    </div>
    ${action ? `<div class="card-actions">
      <button class="card-action secondary" type="button" data-view="${escapeHtml(item.id)}">${escapeHtml(t("learn"))}</button>
      <button class="card-action ${saved ? "is-saved" : ""}" type="button" data-save="${escapeHtml(item.id)}">${saved ? "★ " + escapeHtml(t("saved")) : "♡ " + escapeHtml(t("save"))}</button>
    </div>` : ""}
  </article>`;
}

function openListingModal(id) {
  const item = listings.find(entry => entry.id === id);
  if (!item) return;
  const modal = $("#detailModal");
  const body = $("#detailModalBody");
  const saved = savedIds.includes(item.id);
  lastFocusedBeforeModal = document.activeElement;

  body.innerHTML = `
    <span class="scheme-tag">${escapeHtml(text(item.tag))}</span>
    <h2 id="modalTitle">${escapeHtml(text(item.title))}</h2>
    <p class="modal-description">${escapeHtml(text(item.description))}</p>
    <dl class="modal-details">
      <div><dt>${escapeHtml(t("benefit"))}</dt><dd>${escapeHtml(text(item.benefit))}</dd></div>
      <div><dt>${escapeHtml(t("deadline"))}</dt><dd>${escapeHtml(text(item.deadline))}</dd></div>
      <div><dt>${escapeHtml(t("eligibility"))}</dt><dd>${escapeHtml(text(item.eligibility))}</dd></div>
    </dl>
    <p class="demo-note modal-note">${escapeHtml(t("verifyBeforeApply"))}</p>
    <div class="modal-actions">
      <button class="primary-button" type="button" data-save="${escapeHtml(item.id)}" data-refresh-modal="${escapeHtml(item.id)}">${saved ? "★ " + escapeHtml(t("saved")) : "♡ " + escapeHtml(t("save"))}</button>
      <button class="secondary-button" type="button" data-close-modal>${escapeHtml(t("close"))}</button>
    </div>
  `;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  const closeBtn = modal.querySelector("[data-close-modal]");
  if (closeBtn) closeBtn.focus();
}

function closeListingModal() {
  const modal = $("#detailModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedBeforeModal instanceof HTMLElement) {
    lastFocusedBeforeModal.focus();
    lastFocusedBeforeModal = null;
  }
}

function home() {
  const categoryCards = categories
    .map(item => {
      const target = item.key === "certificates" ? "schemes?filter=certificates" : item.key;
      const label = item.label ? text(item.label) : t(item.key);
      return `<a href="#/${escapeHtml(target)}" class="category-card">
        <span class="category-icon icon-${escapeHtml(item.tone)}" aria-hidden="true">${escapeHtml(item.icon)}</span>
        <strong>${escapeHtml(label)}</strong>
        <small>${escapeHtml(item.count)} ${escapeHtml(t("open"))}</small>
      </a>`;
    })
    .join("");

  const interestCategory = interestOptions.find(([value]) => value === userProfile.interest)?.[1] || "all";
  const orderedListings =
    interestCategory === "all"
      ? listings
      : [
          ...listings.filter(item => item.category === interestCategory),
          ...listings.filter(item => item.category !== interestCategory)
        ];

  const picks = orderedListings
    .slice(0, 4)
    .map(item => {
      const saved = savedIds.includes(item.id);
      return `<article class="scheme-card">
        <div class="scheme-card-top">
          <span class="scheme-tag">${escapeHtml(text(item.tag))}</span>
          <button class="bookmark-button ${saved ? "saved" : ""}" type="button" data-save="${escapeHtml(item.id)}" aria-label="${escapeHtml(t(saved ? "remove" : "save"))}" aria-pressed="${saved ? "true" : "false"}">${saved ? "★" : "♡"}</button>
        </div>
        <h3><button class="card-title-button" type="button" data-view="${escapeHtml(item.id)}">${escapeHtml(text(item.title))}</button></h3>
        <p>${escapeHtml(text(item.description))}</p>
        <div class="scheme-meta">
          <span>◈ ${escapeHtml(text(item.benefit))}</span>
          <span>◷ ${escapeHtml(text(item.deadline))}</span>
        </div>
      </article>`;
    })
    .join("");

  return `<div class="page-shell">
    <section class="hero">
      <div class="hero-content">
        <span class="eyebrow">${escapeHtml(t("welcome"))}</span>
        <h1>${escapeHtml(t("heroTitlePrefix"))}<span>${escapeHtml(t("heroTitleAccent"))}</span></h1>
        <p>${escapeHtml(t("heroText"))}</p>
        <form class="search-box" id="searchForm" role="search">
          <span class="search-symbol" aria-hidden="true">⌕</span>
          <input name="query" type="search" maxlength="120" placeholder="${escapeHtml(t("searchPlaceholder"))}" aria-label="${escapeHtml(t("searchPlaceholder"))}">
          <button type="submit">${escapeHtml(t("searchButton"))} <span aria-hidden="true">→</span></button>
        </form>
      </div>
      <span class="hero-pattern" aria-hidden="true"></span>
      <span class="hero-note"><span aria-hidden="true">●</span> ${escapeHtml(t("demoData"))}</span>
    </section>

    <div class="home-stats">
      <div class="stat-item"><span class="stat-symbol" aria-hidden="true">◈</span><span class="stat-copy"><strong>50+</strong><small>${escapeHtml(t("statOpportunities"))}</small></span></div>
      <div class="stat-item"><span class="stat-symbol" aria-hidden="true">▧</span><span class="stat-copy"><strong>12+</strong><small>${escapeHtml(t("statDepartments"))}</small></span></div>
      <div class="stat-item"><span class="stat-symbol" aria-hidden="true">◷</span><span class="stat-copy"><strong>${escapeHtml(t("statToday"))}</strong><small>${escapeHtml(t("statUpdated"))}</small></span></div>
    </div>

    <section>
      <div class="section-heading">
        <div><h2>${escapeHtml(t("categories"))}</h2><p>${escapeHtml(t("categoriesHint"))}</p></div>
        <a class="text-link" href="#/schemes">${escapeHtml(t("browseAll"))} →</a>
      </div>
      <div class="category-grid">${categoryCards}</div>
    </section>

    <div class="two-column">
      <section class="section-panel">
        <div class="section-heading">
          <div><h2>${escapeHtml(t("recommended"))}</h2><p>${escapeHtml(t("recommendedHint"))}</p></div>
          <a class="text-link" href="#/schemes">${escapeHtml(t("viewAll"))} →</a>
        </div>
        <div class="scheme-grid">${picks}</div>
      </section>
      <section class="section-panel">
        <div class="section-heading">
          <div><h2>${escapeHtml(t("latest"))}</h2><p>${escapeHtml(t("latestHint"))}</p></div>
          <a class="text-link" href="#/news">${escapeHtml(t("seeUpdates"))} →</a>
        </div>
        <div class="updates-list">
          ${updates.slice(0, 3).map(update => `<article class="update-card"><span class="update-date"><strong>${escapeHtml(update.day)}</strong><small>${escapeHtml(update.month)}</small></span><span class="update-copy"><strong>${escapeHtml(text(update.title))}</strong><small>${escapeHtml(text(update.meta))}</small></span></article>`).join("")}
        </div>
      </section>
    </div>

    <section>
      <div class="section-heading">
        <div><h2>${escapeHtml(t("deadlines"))}</h2><p>${escapeHtml(t("deadlinesHint"))}</p></div>
        <a class="text-link" href="#/reminders">${escapeHtml(t("viewAll"))} →</a>
      </div>
      <div class="deadline-list">
        ${deadlines.map(item => `<article class="deadline-card"><span class="deadline-icon" aria-hidden="true">${escapeHtml(item.icon)}</span><span class="deadline-copy"><strong><button class="card-title-button" type="button" data-view="${escapeHtml(item.id)}">${escapeHtml(text(item.title))}</button></strong><small>${escapeHtml(text(item.when))}</small></span><span class="deadline-days">${escapeHtml(text(item.days))}</span></article>`).join("")}
      </div>
    </section>

    <p class="demo-note"><strong>${escapeHtml(t("demoData"))}:</strong> ${escapeHtml(t("demoNotice"))}</p>
  </div>`;
}

function listingsPage(route) {
  const meta = {
    schemes: ["schemesTitle", "schemesDesc"],
    scholarships: ["scholarshipsTitle", "scholarshipsDesc"],
    jobs: ["jobsTitle", "jobsDesc"],
    admissions: ["admissionsTitle", "admissionsDesc"]
  }[route];
  const available = listings.filter(item => item.page === route);
  const chips =
    route === "schemes"
      ? `<div class="filter-row" role="group" aria-label="Filter category">${categoriesForFilter
          .map(key => `<button class="filter-chip ${currentFilter === key ? "active" : ""}" type="button" data-filter="${escapeHtml(key)}" aria-pressed="${currentFilter === key ? "true" : "false"}">${escapeHtml(t(key))}</button>`)
          .join("")}</div>`
      : "";
  const filtered = available.filter(item => currentFilter === "all" || item.category === currentFilter);
  return `<div class="page-shell">
    ${pageIntro(meta[0], meta[1])}
    ${chips}
    <div class="listing-grid">${filtered.length ? filtered.map(item => card(item, true)).join("") : `<div class="empty-state"><strong>${escapeHtml(t("noneYet"))}</strong></div>`}</div>
    <p class="demo-note"><strong>${escapeHtml(t("demoData"))}:</strong> ${escapeHtml(t("demoNotice"))}</p>
  </div>`;
}

function newsPage() {
  return `<div class="page-shell">
    ${pageIntro("newsTitle", "newsDesc")}
    <div class="two-column-news">
      <article class="news-feature">
        <span class="scheme-tag">${escapeHtml(t("demoData"))}</span>
        <h2>${escapeHtml(text(updates[0].title))}</h2>
        <p>${escapeHtml(text(updates[0].meta))} · ${escapeHtml(updates[0].day)} ${escapeHtml(updates[0].month)} 2027</p>
      </article>
      <div class="news-feed">
        ${updates.slice(1).map(item => `<article class="update-card"><span class="update-date"><strong>${escapeHtml(item.day)}</strong><small>${escapeHtml(item.month)}</small></span><span class="update-copy"><strong>${escapeHtml(text(item.title))}</strong><small>${escapeHtml(text(item.meta))}</small></span></article>`).join("")}
      </div>
    </div>
    <div class="section-heading"><div><h2>${escapeHtml(t("latest"))}</h2><p>${escapeHtml(t("sortBy"))}</p></div></div>
    <div class="listing-grid">${listings.slice(0, 3).map(item => card(item, true)).join("")}</div>
    <p class="demo-note"><strong>${escapeHtml(t("demoData"))}:</strong> ${escapeHtml(t("demoNotice"))}</p>
  </div>`;
}

function remindersPage() {
  const saved = listings.filter(item => savedIds.includes(item.id));
  return `<div class="page-shell">
    ${pageIntro("remindersTitle", "remindersDesc")}
    <div class="reminder-tabs"><button type="button" class="active">${escapeHtml(t("upcoming"))} · ${escapeHtml(saved.length)}</button></div>
    <div class="reminders-list">
      ${saved.length
        ? saved
            .map(
              item => `<article class="reminder-row">
                <div class="reminder-main">
                  <span class="reminder-check" aria-hidden="true">◷</span>
                  <span>
                    <strong><button class="card-title-button" type="button" data-view="${escapeHtml(item.id)}">${escapeHtml(text(item.title))}</button></strong>
                    <small>${escapeHtml(t("deadline"))}: ${escapeHtml(text(item.deadline))}</small>
                  </span>
                </div>
                <button class="remove-reminder" type="button" data-save="${escapeHtml(item.id)}" aria-label="${escapeHtml(t("remove"))}">×</button>
              </article>`
            )
            .join("")
        : `<div class="empty-state"><strong>${escapeHtml(t("reminderEmpty"))}</strong>${escapeHtml(t("reminderEmptyHint"))}<p><a class="text-link" href="#/schemes">${escapeHtml(t("browseAll"))} →</a></p></div>`}
    </div>
    <p class="demo-note">${!currentUser ? `<strong>${escapeHtml(t("guestNote"))}</strong> ` : ""}${escapeHtml(t("demoNotice"))}</p>
  </div>`;
}

function assistantPage() {
  return `<div class="page-shell">
    ${pageIntro("assistantTitle", "assistantDesc")}
    <div class="assistant-layout">
      <section class="assistant-panel">
        <div class="assistant-heading">
          <span class="assistant-avatar" aria-hidden="true">✧</span>
          <span class="assistant-title-copy">
            <strong>SARATHI · ${escapeHtml(t("assistant"))}</strong>
            <small><span class="online-dot" aria-hidden="true"></span>${escapeHtml(t("chatDisclaimer"))}</small>
          </span>
          <button class="clear-chat-button" type="button" data-clear-chat>${escapeHtml(t("clearChat"))}</button>
        </div>
        <div class="chat-messages" id="chatMessages" role="log" aria-live="polite">
          <div class="chat-bubble">${escapeHtml(t("chatGreeting"))}</div>
        </div>
        <form id="chatForm" class="chat-composer">
          <input name="message" maxlength="500" autocomplete="off" placeholder="${escapeHtml(t("chatPlaceholder"))}" aria-label="${escapeHtml(t("chatPlaceholder"))}">
          <button type="submit">${escapeHtml(t("send"))} →</button>
        </form>
      </section>
      <aside>
        <div class="section-heading assistant-aside-heading"><div><h2>${escapeHtml(t("suggestions"))}</h2></div></div>
        <div class="suggestion-list">
          ${[1, 2, 3].map(n => `<button class="suggestion-button" type="button" data-question="${escapeHtml(t("suggestion" + n))}">${escapeHtml(t("suggestion" + n))} →</button>`).join("")}
        </div>
        <p class="demo-note">${escapeHtml(t("chatDisclaimer"))}</p>
      </aside>
    </div>
  </div>`;
}

function profilePage() {
  const district = $("#districtSelect").value;
  const name = userProfile.name || currentUser?.displayName || t("profileNameSample");
  const interest = allowedInterests.has(userProfile.interest) ? userProfile.interest : "Education";
  const initials = getInitials(name);
  const interestKey = interestOptions.find(([value]) => value === interest)?.[1] || "education";
  return `<div class="page-shell">
    ${pageIntro("profileTitle", "profileDesc")}
    <div class="profile-layout">
      <aside class="profile-summary">
        <span class="profile-avatar" aria-hidden="true">${escapeHtml(initials)}</span>
        <h2>${escapeHtml(name)}</h2>
        <p>${escapeHtml(t(interestKey))}</p>
        <span class="profile-badge">${escapeHtml(t("sampleProfile"))}</span>
      </aside>
      <form id="profileForm" class="profile-panel" novalidate>
        <h2>${escapeHtml(t("profileTitle"))}</h2>
        <div class="profile-fields">
          <div class="form-field">
            <label for="profileName">${escapeHtml(t("profileName"))}</label>
            <input id="profileName" maxlength="100" required value="${escapeHtml(name)}">
          </div>
          <div class="form-field">
            <label for="profileDistrict">${escapeHtml(t("profileDistrict"))}</label>
            <select id="profileDistrict">
              ${[...allowedDistricts].map(option => `<option ${option === district ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="profileInterests">${escapeHtml(t("profileInterests"))}</label>
            <select id="profileInterests">
              ${interestOptions.map(([value, key]) => `<option value="${escapeHtml(value)}" ${value === interest ? "selected" : ""}>${escapeHtml(t(key))}</option>`).join("")}
            </select>
          </div>
        </div>
        <button class="primary-button" type="submit">${escapeHtml(t("saveProfile"))}</button>
        ${!currentUser ? `<p class="demo-note">${escapeHtml(t("guestNote"))}</p>` : ""}
      </form>
    </div>
    <p class="demo-note">${escapeHtml(t("demoNotice"))}</p>
  </div>`;
}

function searchPage() {
  const rawQuery = new URLSearchParams(location.hash.split("?")[1] || "").get("q") || "";
  const query = rawQuery.slice(0, 120);
  const normalized = query.trim().toLocaleLowerCase();
  const results = normalized
    ? listings.filter(item =>
        [text(item.title), text(item.description), text(item.tag), text(item.benefit), text(item.eligibility)]
          .join(" ")
          .toLocaleLowerCase()
          .includes(normalized)
      )
    : [];

  const description = normalized ? `${t("resultsFor")} “${query.trim()}”` : t("noSearchTerm");
  return `<div class="page-shell">
    ${pageIntroText(t("searchResults"), description)}
    <form class="search-box search-box-page" id="searchForm" role="search">
      <span class="search-symbol" aria-hidden="true">⌕</span>
      <input name="query" type="search" maxlength="120" value="${escapeHtml(query)}" placeholder="${escapeHtml(t("searchPlaceholder"))}" aria-label="${escapeHtml(t("searchPlaceholder"))}">
      <button type="submit">${escapeHtml(t("searchButton"))} →</button>
    </form>
    <p class="search-results-label">${normalized ? `${escapeHtml(results.length)} ${escapeHtml(t("sortBy"))}` : ""}</p>
    <div class="listing-grid">
      ${results.length
        ? results.map(item => card(item, true)).join("")
        : `<div class="empty-state"><strong>${escapeHtml(normalized ? t("noResults") : t("noSearchTerm"))}</strong>${escapeHtml(t("noResultsHint"))}</div>`}
    </div>
  </div>`;
}

function passwordFieldMarkup(id, name, label, autocomplete, describedBy = "") {
  return `<div class="form-field">
    <label for="${escapeHtml(id)}">${escapeHtml(label)}</label>
    <div class="password-input-wrap">
      <input id="${escapeHtml(id)}" name="${escapeHtml(name)}" type="password" autocomplete="${escapeHtml(autocomplete)}" required maxlength="128"${describedBy ? ` aria-describedby="${escapeHtml(describedBy)}"` : ""}>
      <button class="password-toggle" type="button" data-toggle-password="${escapeHtml(id)}" aria-label="${escapeHtml(at("showPassword"))}" aria-pressed="false">${escapeHtml(at("showShort"))}</button>
    </div>
  </div>`;
}

function authPage(mode = "login") {
  const register = mode === "register";
  const reset = mode === "reset";
  const title = reset ? "resetTitle" : register ? "registerTitle" : "loginTitle";
  const description = reset ? "resetDescription" : register ? "registerDescription" : "loginDescription";
  const eyebrowKey = reset ? "forgotPassword" : register ? "register" : "login";
  const authNotice = !firebaseConfigured
    ? `<p class="auth-notice" role="status">${escapeHtml(at("setup"))}</p>`
    : authFailure
      ? `<p class="auth-notice" role="alert">${escapeHtml(at("authProblem"))}</p>`
      : "";

  const fields = reset
    ? `<div class="form-field"><label for="authEmail">${escapeHtml(at("email"))}</label><input id="authEmail" name="email" type="email" autocomplete="email" maxlength="254" required></div>`
    : `${register ? `<div class="form-field"><label for="authName">${escapeHtml(at("name"))}</label><input id="authName" name="name" type="text" autocomplete="name" required maxlength="100"></div>` : ""}
       <div class="form-field"><label for="authEmail">${escapeHtml(at("email"))}</label><input id="authEmail" name="email" type="email" autocomplete="email" maxlength="254" required></div>
       ${passwordFieldMarkup("authPassword", "password", at("password"), register ? "new-password" : "current-password", register ? "passwordHint passwordStrength" : "")}
       ${register
         ? `<div class="password-strength" id="passwordStrength" aria-live="polite" hidden><div class="strength-track"><span class="strength-bar"></span></div><small class="strength-text"></small></div>
            <small class="password-hint" id="passwordHint">${escapeHtml(at("passwordPolicy"))}</small>
            ${passwordFieldMarkup("authConfirmPassword", "confirmPassword", at("confirmPassword"), "new-password")}`
         : `<div class="auth-inline-row"><a class="auth-forgot-link" href="#/reset">${escapeHtml(at("forgotPassword"))}</a></div>`}`;

  const submitLabel = reset ? at("resetAction") : at(register ? "registerAction" : "loginAction");
  const switchMarkup = reset
    ? `<a href="#/login">${escapeHtml(at("backToLogin"))}</a>`
    : `${register ? escapeHtml(at("haveAccount")) : escapeHtml(at("noAccount"))} <a href="#/${register ? "login" : "register"}">${escapeHtml(at(register ? "loginLink" : "registerLink"))}</a>`;

  return `<div class="page-shell auth-shell">
    <section class="auth-card">
      <span class="eyebrow">SARATHI · ${escapeHtml(at(eyebrowKey))}</span>
      <h1>${escapeHtml(at(title))}</h1>
      <p class="auth-description">${escapeHtml(at(description))}</p>
      ${authNotice}
      <form id="authForm" data-auth-mode="${escapeHtml(mode)}" novalidate>
        ${fields}
        <p class="auth-message" role="alert" aria-live="polite" hidden></p>
        <p class="auth-success" role="status" aria-live="polite" hidden></p>
        <button class="primary-button auth-submit" type="submit">${escapeHtml(submitLabel)}</button>
      </form>
      ${reset ? "" : `<div class="auth-divider"><span>${escapeHtml(at("googleDivider"))}</span></div>
      <button class="google-auth-button" type="button" data-google-auth>
        <svg class="google-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        <span>${escapeHtml(at("googleSignIn"))}</span>
      </button>`}
      <p class="auth-switch">${switchMarkup}</p>
    </section>
  </div>`;
}

function dashboardPage() {
  const email = currentUser.email || "";
  const name = userProfile.name || currentUser.displayName || email.split("@")[0] || at("dashboard");
  const district = $("#districtSelect").value;
  const verified = Boolean(currentUser.emailVerified);
  return `<div class="page-shell">
    <div class="page-intro">
      <div>
        <span class="eyebrow">SARATHI</span>
        <h1>${escapeHtml(at("dashboardWelcome"))}</h1>
        <p>${escapeHtml(t("profileDesc"))}</p>
      </div>
      <button class="primary-button dashboard-logout" type="button" data-logout>${escapeHtml(at("logout"))}</button>
    </div>

    <section class="dashboard-account">
      <span class="profile-avatar" aria-hidden="true">${escapeHtml(getInitials(name))}</span>
      <div class="dashboard-account-copy">
        <h2>${escapeHtml(name)}</h2>
        <p>${escapeHtml(email)}</p>
        <div class="account-badges">
          <span class="status-pill ${verified ? "verified" : "unverified"}">${escapeHtml(at(verified ? "emailVerified" : "emailUnverified"))}</span>
          ${!verified && firebaseConfigured ? `<button class="text-link button-link" type="button" data-send-verification>${escapeHtml(at("sendVerification"))}</button>` : ""}
        </div>
      </div>
    </section>

    <div class="dashboard-stats">
      <a class="dashboard-stat-card" href="#/reminders">
        <span class="stat-symbol" aria-hidden="true">♡</span>
        <div><strong>${escapeHtml(savedIds.length)}</strong><small>${escapeHtml(at("savedCount"))}</small></div>
      </a>
      <a class="dashboard-stat-card" href="#/profile">
        <span class="stat-symbol" aria-hidden="true">⌖</span>
        <div><strong>${escapeHtml(district)}</strong><small>${escapeHtml(at("currentDistrict"))}</small></div>
      </a>
      <a class="dashboard-stat-card" href="#/assistant">
        <span class="stat-symbol" aria-hidden="true">✧</span>
        <div><strong>${escapeHtml(t("assistant"))}</strong><small>${escapeHtml(t("chatDisclaimer"))}</small></div>
      </a>
    </div>

    <section class="dashboard-shortcuts">
      <div class="section-heading"><div><h2>${escapeHtml(at("quickLinks"))}</h2></div></div>
      <div class="category-grid">
        <a class="category-card" href="#/schemes"><span class="category-icon icon-orange" aria-hidden="true">◈</span><strong>${escapeHtml(t("schemes"))}</strong></a>
        <a class="category-card" href="#/scholarships"><span class="category-icon icon-green" aria-hidden="true">✳</span><strong>${escapeHtml(t("scholarships"))}</strong></a>
        <a class="category-card" href="#/jobs"><span class="category-icon icon-blue" aria-hidden="true">▤</span><strong>${escapeHtml(t("jobs"))}</strong></a>
        <a class="category-card" href="#/admissions"><span class="category-icon icon-purple" aria-hidden="true">⌑</span><strong>${escapeHtml(t("admissions"))}</strong></a>
        <a class="category-card" href="#/news"><span class="category-icon icon-teal" aria-hidden="true">◷</span><strong>${escapeHtml(t("news"))}</strong></a>
        <a class="category-card" href="#/profile"><span class="category-icon icon-rose" aria-hidden="true">○</span><strong>${escapeHtml(t("profile"))}</strong></a>
      </div>
    </section>
  </div>`;
}

function authErrorMessage(error) {
  if (error?.code === "auth/operation-not-allowed") {
    return lang === "te"
      ? "Firebase Email/Password ప్రొవైడర్ నిలిపివేయబడింది. Firebase Consoleలో దీన్ని ప్రారంభించండి."
      : "Firebase Email/Password sign-in is disabled. Enable it in the Firebase Console.";
  }
  const codes = {
    "auth/invalid-credential": "invalidCredential",
    "auth/user-not-found": "invalidCredential",
    "auth/wrong-password": "invalidCredential",
    "auth/email-already-in-use": "emailInUse",
    "auth/weak-password": "weakPassword",
    "auth/password-does-not-meet-requirements": "weakPassword",
    "auth/invalid-email": "invalidEmail",
    "auth/missing-email": "invalidEmail",
    "auth/user-disabled": "userDisabled",
    "auth/too-many-requests": "tooManyRequests",
    "auth/network-request-failed": "networkError",
    "auth/popup-closed-by-user": "googlePopupClosed",
    "auth/cancelled-popup-request": "googlePopupClosed",
    "auth/popup-blocked": "googlePopupBlocked",
    "auth/account-exists-with-different-credential": "googleAccountExists",
    "auth/unauthorized-domain": "googleUnauthorizedDomain"
  };
  return at(codes[error?.code] || "unexpectedError");
}

function showFormMessage(container, textValue) {
  container.textContent = textValue;
  container.hidden = false;
}

async function submitAuthForm(form) {
  const message = form.querySelector(".auth-message");
  const success = form.querySelector(".auth-success");
  message.hidden = true;
  message.textContent = "";
  success.hidden = true;
  success.textContent = "";

  if (!firebaseConfigured || !auth) {
    showFormMessage(message, at("setup"));
    return;
  }

  const values = new FormData(form);
  const mode = form.dataset.authMode;
  const email = String(values.get("email") || "").trim();
  const password = String(values.get("password") || "");
  const name = String(values.get("name") || "").trim();

  if (!isValidEmail(email)) {
    showFormMessage(message, at("invalidEmail"));
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');

  if (mode === "reset") {
    submitButton.disabled = true;
    try {
      await sendPasswordResetEmail(auth, email);
      showFormMessage(success, at("resetSent"));
    } catch (error) {
      if (error?.code === "auth/user-not-found") {
        showFormMessage(success, at("resetSent"));
      } else {
        showFormMessage(message, authErrorMessage(error));
      }
    } finally {
      submitButton.disabled = false;
    }
    return;
  }

  const register = mode === "register";
  if (!password) {
    showFormMessage(message, at("required"));
    return;
  }
  if (register && (name.length < 1 || name.length > 100)) {
    showFormMessage(message, at("nameInvalid"));
    return;
  }
  if (register && (password.length < 8 || !/\p{L}/u.test(password) || !/[0-9]/.test(password))) {
    showFormMessage(message, at("passwordPolicy"));
    return;
  }
  if (register && password !== String(values.get("confirmPassword") || "")) {
    showFormMessage(message, at("passwordMismatch"));
    return;
  }

  submitButton.disabled = true;
  try {
    if (register) {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName: name });
      currentUser = credential.user;
      loadUserLocalState(currentUser);
      userProfile.name = name;
      safeSetStorage(`sarathi-profile:${currentUser.uid}`, JSON.stringify(userProfile));
      showToast(at("registered"));
    } else {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      currentUser = credential.user;
      loadUserLocalState(currentUser);
    }
    authFailure = null;
    location.hash = "#/dashboard";
    render();
  } catch (error) {
    showFormMessage(message, authErrorMessage(error));
  } finally {
    submitButton.disabled = false;
  }
}

async function handleGoogleAuth(button) {
  const form = $("#authForm");
  const message = form?.querySelector(".auth-message");
  const success = form?.querySelector(".auth-success");
  if (message) {
    message.hidden = true;
    message.textContent = "";
  }
  if (success) {
    success.hidden = true;
    success.textContent = "";
  }

  if (!firebaseConfigured || !auth) {
    if (message) showFormMessage(message, at("setup"));
    else showToast(at("setup"));
    return;
  }

  button.disabled = true;
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const credential = await signInWithPopup(auth, provider);
    currentUser = credential.user;
    loadUserLocalState(currentUser);
    authFailure = null;
    location.hash = "#/dashboard";
    render();
  } catch (error) {
    const errorText = error?.code === "auth/operation-not-allowed" ? at("googleDisabled") : authErrorMessage(error);
    if (message) showFormMessage(message, errorText);
    else showToast(errorText);
  } finally {
    button.disabled = false;
  }
}

async function handleSendVerification(button) {
  if (!currentUser || !auth || currentUser.emailVerified) return;
  button.disabled = true;
  try {
    await sendEmailVerification(currentUser);
    showToast(at("verificationSent"));
  } catch (error) {
    showToast(authErrorMessage(error));
  } finally {
    button.disabled = false;
  }
}

async function logout() {
  try {
    if (auth) await signOut(auth);
    currentUser = null;
    loadUserLocalState(null);
    location.hash = "#/login";
    showToast(at("signedOut"));
    render();
  } catch (error) {
    showToast(authErrorMessage(error));
  }
}

function render() {
  updateChrome();
  const route = currentRoute();
  const app = $("#app");
  if (!authReady) {
    app.innerHTML = `<div class="page-shell auth-loading" role="status">${escapeHtml(t("loadingAccount"))}</div>`;
    return;
  }
  if (privateRoutes.has(route) && !currentUser) {
    location.hash = "#/login";
    return;
  }
  if (currentUser && (route === "login" || route === "register" || route === "reset")) {
    location.hash = "#/dashboard";
    return;
  }
  if (route === "login") app.innerHTML = authPage("login");
  else if (route === "register") app.innerHTML = authPage("register");
  else if (route === "reset") app.innerHTML = authPage("reset");
  else if (route === "dashboard") app.innerHTML = dashboardPage();
  else if (["schemes", "scholarships", "jobs", "admissions"].includes(route)) {
    if (route !== "schemes") currentFilter = "all";
    app.innerHTML = listingsPage(route);
  } else if (route === "news") app.innerHTML = newsPage();
  else if (route === "reminders") app.innerHTML = remindersPage();
  else if (route === "assistant") app.innerHTML = assistantPage();
  else if (route === "profile") app.innerHTML = profilePage();
  else if (route === "search") app.innerHTML = searchPage();
  else app.innerHTML = home();

  window.scrollTo({ top: 0, behavior: "instant" });
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function toggleSave(id, refreshModalId = "") {
  if (!knownListingIds.has(id)) return;
  const alreadySaved = savedIds.includes(id);
  savedIds = alreadySaved ? savedIds.filter(saved => saved !== id) : [...savedIds, id];
  const stored = safeSetStorage(`sarathi-reminders:${activeStorageKey()}`, JSON.stringify(savedIds));
  if (!stored) showToast(t("storageWarning"));
  const route = currentRoute();
  if (["home", "reminders", "news", "search", "dashboard", "schemes", "scholarships", "jobs", "admissions"].includes(route)) {
    render();
  }
  if (refreshModalId) openListingModal(refreshModalId);
  showToast(t(alreadySaved ? "removedToast" : "saved"));
}

function submitSearch(form) {
  const raw = String(new FormData(form).get("query") || "").trim().slice(0, 120);
  if (raw) location.hash = `/search?q=${encodeURIComponent(raw)}`;
}

function assistantResponse(message) {
  const value = message.toLowerCase();
  if (/scholar|student|fee|విద్య|స్కాలర్/u.test(value)) return t("assistantScholarship");
  if (/income|certificate|mee.?seva|ధృవీకరణ|ఆదాయ/u.test(value)) return t("assistantCertificate");
  if (/farmer|rythu|రైతు/u.test(value)) return t("assistantFarmer");
  if (/job|appsc|employment|ఉద్యోగ/u.test(value)) return t("assistantJobs");
  if (/admission|eapcet|college|ప్రవేశ/u.test(value)) return t("assistantAdmission");
  if (/live|status|application|track|స్థితి/u.test(value)) return t("assistantUnavailable");
  return t("assistantDefault");
}

function sendChat(rawMessage) {
  const container = $("#chatMessages");
  const message = String(rawMessage || "").trim().slice(0, 500);
  if (!container || !message) return;

  const now = Date.now();
  if (now - lastChatSentAt < 600) {
    showToast(t("chatRateLimit"));
    return;
  }
  lastChatSentAt = now;

  const userBubble = document.createElement("div");
  userBubble.className = "chat-bubble user";
  userBubble.textContent = message;
  container.append(userBubble);

  const replyBubble = document.createElement("div");
  replyBubble.className = "chat-bubble";
  replyBubble.textContent = assistantResponse(message);
  container.append(replyBubble);

  container.scrollTop = container.scrollHeight;
}

document.addEventListener("click", event => {
  const closeModal = event.target.closest("[data-close-modal]");
  if (closeModal || event.target === $("#detailModal")) {
    closeListingModal();
    return;
  }
  const togglePwd = event.target.closest("[data-toggle-password]");
  if (togglePwd) {
    const input = document.getElementById(togglePwd.dataset.togglePassword);
    if (input) {
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      togglePwd.setAttribute("aria-pressed", reveal ? "true" : "false");
      togglePwd.setAttribute("aria-label", at(reveal ? "hidePassword" : "showPassword"));
      togglePwd.textContent = at(reveal ? "hideShort" : "showShort");
    }
    return;
  }
  const googleButton = event.target.closest("[data-google-auth]");
  if (googleButton) {
    handleGoogleAuth(googleButton);
    return;
  }
  const verifyButton = event.target.closest("[data-send-verification]");
  if (verifyButton) {
    handleSendVerification(verifyButton);
    return;
  }
  const logoutButton = event.target.closest("[data-logout]");
  if (logoutButton) {
    logout();
    return;
  }
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    openListingModal(viewButton.dataset.view);
    return;
  }
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    toggleSave(saveButton.dataset.save, saveButton.dataset.refreshModal || "");
    return;
  }
  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    currentFilter = filterButton.dataset.filter;
    render();
    return;
  }
  const clearChat = event.target.closest("[data-clear-chat]");
  if (clearChat) {
    const container = $("#chatMessages");
    if (container) {
      container.innerHTML = "";
      const greeting = document.createElement("div");
      greeting.className = "chat-bubble";
      greeting.textContent = t("chatGreeting");
      container.append(greeting);
    }
    return;
  }
  const suggestion = event.target.closest("[data-question]");
  if (suggestion) {
    sendChat(suggestion.dataset.question);
    return;
  }
  if (event.target.closest(".nav-link")) {
    setMobileMenuOpen(false);
  }
});

document.addEventListener("input", event => {
  if (event.target.id === "authPassword") {
    const meter = $("#passwordStrength");
    if (!meter) return;
    const value = event.target.value;
    if (!value) {
      meter.hidden = true;
      return;
    }
    const { score, labelKey, tone } = evaluatePasswordStrength(value);
    meter.hidden = false;
    meter.dataset.strength = tone;
    const bar = meter.querySelector(".strength-bar");
    const label = meter.querySelector(".strength-text");
    if (bar) bar.style.width = `${score * 25}%`;
    if (label) label.textContent = `${at("strengthLabel")}: ${at(labelKey)}`;
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeListingModal();
    setMobileMenuOpen(false);
  }
});

document.addEventListener("submit", async event => {
  if (event.target.id === "authForm") {
    event.preventDefault();
    await submitAuthForm(event.target);
    return;
  }
  if (event.target.id === "searchForm") {
    event.preventDefault();
    submitSearch(event.target);
    return;
  }
  if (event.target.id === "chatForm") {
    event.preventDefault();
    const message = new FormData(event.target).get("message");
    sendChat(message);
    event.target.reset();
    return;
  }
  if (event.target.id === "profileForm") {
    event.preventDefault();
    const nameValue = $("#profileName").value.trim();
    const districtValue = $("#profileDistrict").value;
    const interestValue = $("#profileInterests").value;
    if (nameValue.length < 1 || nameValue.length > 100) {
      showToast(t("profileNameRequired"));
      $("#profileName").focus();
      return;
    }
    if (!allowedDistricts.has(districtValue) || !allowedInterests.has(interestValue)) return;

    userProfile = { name: nameValue, interest: interestValue };
    $("#districtSelect").value = districtValue;
    safeSetStorage("sarathi-district", districtValue);
    safeSetStorage(`sarathi-profile:${activeStorageKey()}`, JSON.stringify(userProfile));
    if (currentUser?.uid) {
      if (auth && currentUser.displayName !== nameValue) {
        try {
          await updateProfile(currentUser, { displayName: nameValue });
        } catch {
          // Local profile still saved
        }
      }
    }
    render();
    showToast(t("profileSaved"));
  }
});

$("#languageToggle").addEventListener("click", () => {
  lang = lang === "en" ? "te" : "en";
  safeSetStorage("sarathi-language", lang);
  render();
});

$("#mobileMenuButton").addEventListener("click", () => {
  const nav = $("#mainNav");
  setMobileMenuOpen(!nav.classList.contains("open"));
});

$("#navBackdrop").addEventListener("click", () => setMobileMenuOpen(false));

$("#districtSelect").addEventListener("change", event => {
  if (allowedDistricts.has(event.target.value)) {
    safeSetStorage("sarathi-district", event.target.value);
    if (currentRoute() === "dashboard") render();
  }
});

window.addEventListener("hashchange", () => {
  const filterParam = new URLSearchParams(location.hash.split("?")[1] || "").get("filter");
  currentFilter = filterParam && categoriesForFilter.includes(filterParam) ? filterParam : "all";
  closeListingModal();
  setMobileMenuOpen(false);
  render();
});

const storedDistrict = safeGetStorage("sarathi-district");
if (storedDistrict && allowedDistricts.has(storedDistrict)) {
  $("#districtSelect").value = storedDistrict;
}

const initialFilterParam = new URLSearchParams(location.hash.split("?")[1] || "").get("filter");
if (initialFilterParam && categoriesForFilter.includes(initialFilterParam)) {
  currentFilter = initialFilterParam;
}

loadUserLocalState(null);

if (firebaseConfigured && auth) {
  onAuthStateChanged(
    auth,
    user => {
      currentUser = user;
      loadUserLocalState(user);
      authFailure = null;
      authReady = true;
      render();
    },
    error => {
      authFailure = error;
      authReady = true;
      render();
    }
  );
} else {
  authReady = true;
}

render();
