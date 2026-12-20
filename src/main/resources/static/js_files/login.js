
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. LOGIN TRANSLATIONS
    // =====================================

    const languageMap = {
        english: "en",
        hindi: "hi",
        marathi: "mr",
        bengali: "bn",
        tamil: "ta",
        telugu: "te",
        gujarati: "gu",
        kannada: "kn",
        malayalam: "ml",
        punjabi: "pa",
        odia: "or",
        en: "en",
        hi: "hi",
        mr: "mr",
        bn: "bn",
        ta: "ta",
        te: "te",
        gu: "gu",
        kn: "kn",
        ml: "ml",
        pa: "pa",
        or: "or"
    };

    const language =
        (localStorage.getItem("saathiUILanguage") || "english")
        .trim()
        .toLowerCase();

    const currentLanguage = languageMap[language] || "en";

    const loginTranslations = {

        en: {
            loginPageTitle: "Login | Saathi",
            loginBackHome: "← Back to Home",
            loginHeroEyebrow: "YOUR COMPANION, ALWAYS",
            loginHeroTitle: "Welcome back to Saathi.",
            loginHeroDescription: "A little care, a little guidance and a companion by your side, every day.",
            loginEyebrow: "WELCOME BACK",
            loginHeading: "Sign in to your account",
            loginDescription: "Enter your registered email and password to continue.",
            loginEmail: "Email Address",
            loginEmailPlaceholder: "Enter your email address",
            loginPassword: "Password",
            loginPasswordPlaceholder: "Enter your password",
            loginShowPassword: "Show",
            loginHidePassword: "Hide",
            loginButton: "Login",
            loginSigningIn: "Signing in...",
            loginNewUser: "New to Saathi?",
            loginCreateAccount: "Create an account",
            loginPrivacyNote: "Your journey with Saathi starts here.",
            loginFooter: "© 2026 Saathi. हर पल, आपके संग।",
            loginTerms: "Terms",
            loginPrivacy: "Privacy",
            loginRequired: "Please enter your email and password.",
            loginInvalidEmail: "Please enter a valid email address.",
            loginInvalidCredentials: "Invalid email or password.",
            loginMissingUser: "Login response is missing user information.",
            loginCaregiverRejected: "Your caregiver connection request was rejected. Please contact the elder or submit a new request.",
            loginCaregiverUnknown: "Unable to determine your caregiver connection status. Please try again.",
            loginCaregiverVerify: "Unable to verify caregiver approval status.",
            loginSuccess: "Login successful! Redirecting...",
            loginConnectionError: "Unable to connect to Saathi."
        },

        hi: {
            loginPageTitle: "लॉगिन | साथी",
            loginBackHome: "← होम पर वापस जाएँ",
            loginHeroEyebrow: "आपका साथी, हमेशा",
            loginHeroTitle: "साथी में आपका फिर से स्वागत है।",
            loginHeroDescription: "थोड़ी देखभाल, थोड़ी मदद और हर दिन आपके साथ एक साथी।",
            loginEyebrow: "फिर से स्वागत है",
            loginHeading: "अपने खाते में लॉगिन करें",
            loginDescription: "जारी रखने के लिए अपना पंजीकृत ईमेल और पासवर्ड दर्ज करें।",
            loginEmail: "ईमेल पता",
            loginEmailPlaceholder: "अपना ईमेल पता दर्ज करें",
            loginPassword: "पासवर्ड",
            loginPasswordPlaceholder: "अपना पासवर्ड दर्ज करें",
            loginShowPassword: "दिखाएँ",
            loginHidePassword: "छिपाएँ",
            loginButton: "लॉगिन करें",
            loginSigningIn: "लॉगिन हो रहा है...",
            loginNewUser: "साथी पर नए हैं?",
            loginCreateAccount: "खाता बनाएँ",
            loginPrivacyNote: "साथी के साथ आपकी यात्रा यहाँ से शुरू होती है।",
            loginFooter: "© 2026 साथी। हर पल, आपके संग।",
            loginTerms: "नियम और शर्तें",
            loginPrivacy: "गोपनीयता",
            loginRequired: "कृपया अपना ईमेल और पासवर्ड दर्ज करें।",
            loginInvalidEmail: "कृपया सही ईमेल पता दर्ज करें।",
            loginInvalidCredentials: "ईमेल या पासवर्ड गलत है।",
            loginMissingUser: "लॉगिन प्रतिक्रिया में उपयोगकर्ता की जानकारी उपलब्ध नहीं है।",
            loginCaregiverRejected: "आपका केयरगिवर कनेक्शन अनुरोध अस्वीकार कर दिया गया है। कृपया बुज़ुर्ग से संपर्क करें या नया अनुरोध भेजें।",
            loginCaregiverUnknown: "आपके केयरगिवर कनेक्शन की स्थिति पता नहीं चल पाई। कृपया दोबारा प्रयास करें।",
            loginCaregiverVerify: "केयरगिवर की स्वीकृति की पुष्टि नहीं हो सकी।",
            loginSuccess: "लॉगिन सफल! आगे बढ़ रहे हैं...",
            loginConnectionError: "साथी सर्वर से कनेक्ट नहीं हो पा रहा है।"
        },

        mr: {
            loginPageTitle: "लॉगिन | साथी",
            loginBackHome: "← मुख्यपृष्ठावर परत जा",
            loginHeroEyebrow: "तुमचा साथी, नेहमी",
            loginHeroTitle: "साथीमध्ये तुमचे पुन्हा स्वागत आहे.",
            loginHeroDescription: "थोडी काळजी, थोडे मार्गदर्शन आणि दररोज तुमच्या सोबत एक साथी.",
            loginEyebrow: "पुन्हा स्वागत आहे",
            loginHeading: "तुमच्या खात्यात लॉगिन करा",
            loginDescription: "पुढे जाण्यासाठी तुमचा नोंदणीकृत ईमेल आणि पासवर्ड टाका.",
            loginEmail: "ईमेल पत्ता",
            loginEmailPlaceholder: "तुमचा ईमेल पत्ता टाका",
            loginPassword: "पासवर्ड",
            loginPasswordPlaceholder: "तुमचा पासवर्ड टाका",
            loginShowPassword: "दाखवा",
            loginHidePassword: "लपवा",
            loginButton: "लॉगिन करा",
            loginSigningIn: "लॉगिन होत आहे...",
            loginNewUser: "साथीवर नवीन आहात?",
            loginCreateAccount: "खाते तयार करा",
            loginPrivacyNote: "साथीसोबतचा तुमचा प्रवास इथून सुरू होतो.",
            loginFooter: "© 2026 साथी. हर पल, आपके संग।",
            loginTerms: "अटी व शर्ती",
            loginPrivacy: "गोपनीयता",
            loginRequired: "कृपया तुमचा ईमेल आणि पासवर्ड टाका.",
            loginInvalidEmail: "कृपया योग्य ईमेल पत्ता टाका.",
            loginInvalidCredentials: "ईमेल किंवा पासवर्ड चुकीचा आहे.",
            loginMissingUser: "लॉगिन प्रतिसादामध्ये वापरकर्त्याची माहिती उपलब्ध नाही.",
            loginCaregiverRejected: "तुमची केअरगिव्हर जोडणी विनंती नाकारली गेली आहे. कृपया ज्येष्ठ व्यक्तीशी संपर्क साधा किंवा नवीन विनंती पाठवा.",
            loginCaregiverUnknown: "तुमच्या केअरगिव्हर जोडणीची स्थिती समजू शकली नाही. कृपया पुन्हा प्रयत्न करा.",
            loginCaregiverVerify: "केअरगिव्हर मंजुरीची पडताळणी करता आली नाही.",
            loginSuccess: "लॉगिन यशस्वी! पुढे जात आहोत...",
            loginConnectionError: "साथी सर्व्हरशी कनेक्ट होऊ शकत नाही."
        },

        bn: {
            loginPageTitle: "লগইন | সাথী",
            loginBackHome: "← হোমে ফিরে যান",
            loginHeroEyebrow: "আপনার সঙ্গী, সবসময়",
            loginHeroTitle: "সাথীতে আপনাকে আবার স্বাগতম।",
            loginHeroDescription: "একটু যত্ন, একটু সাহায্য এবং প্রতিদিন আপনার পাশে একজন সঙ্গী।",
            loginEyebrow: "আবার স্বাগতম",
            loginHeading: "আপনার অ্যাকাউন্টে লগইন করুন",
            loginDescription: "চালিয়ে যেতে আপনার নিবন্ধিত ইমেল ও পাসওয়ার্ড লিখুন।",
            loginEmail: "ইমেল ঠিকানা",
            loginEmailPlaceholder: "আপনার ইমেল ঠিকানা লিখুন",
            loginPassword: "পাসওয়ার্ড",
            loginPasswordPlaceholder: "আপনার পাসওয়ার্ড লিখুন",
            loginShowPassword: "দেখান",
            loginHidePassword: "লুকান",
            loginButton: "লগইন",
            loginSigningIn: "লগইন হচ্ছে...",
            loginNewUser: "সাথীতে নতুন?",
            loginCreateAccount: "অ্যাকাউন্ট তৈরি করুন",
            loginPrivacyNote: "সাথীর সঙ্গে আপনার যাত্রা এখান থেকেই শুরু।",
            loginFooter: "© 2026 সাথী। हर पल, आपके संग।",
            loginTerms: "শর্তাবলি",
            loginPrivacy: "গোপনীয়তা",
            loginRequired: "অনুগ্রহ করে আপনার ইমেল ও পাসওয়ার্ড লিখুন।",
            loginInvalidEmail: "অনুগ্রহ করে সঠিক ইমেল ঠিকানা লিখুন।",
            loginInvalidCredentials: "ইমেল বা পাসওয়ার্ড সঠিক নয়।",
            loginMissingUser: "লগইন প্রতিক্রিয়ায় ব্যবহারকারীর তথ্য নেই।",
            loginCaregiverRejected: "আপনার কেয়ারগিভার সংযোগের অনুরোধ প্রত্যাখ্যান করা হয়েছে। অনুগ্রহ করে প্রবীণ ব্যক্তির সঙ্গে যোগাযোগ করুন অথবা নতুন অনুরোধ পাঠান।",
            loginCaregiverUnknown: "আপনার কেয়ারগিভার সংযোগের অবস্থা জানা যায়নি। আবার চেষ্টা করুন।",
            loginCaregiverVerify: "কেয়ারগিভার অনুমোদন যাচাই করা যায়নি।",
            loginSuccess: "লগইন সফল! আপনাকে নিয়ে যাওয়া হচ্ছে...",
            loginConnectionError: "সাথী সার্ভারের সঙ্গে সংযোগ করা যাচ্ছে না।"
        },

        ta: {
            loginPageTitle: "உள்நுழைவு | சாத்தி",
            loginBackHome: "← முகப்புக்குத் திரும்பு",
            loginHeroEyebrow: "எப்போதும் உங்கள் துணை",
            loginHeroTitle: "சாத்திக்கு மீண்டும் வரவேற்கிறோம்.",
            loginHeroDescription: "சிறிது அக்கறை, சிறிது வழிகாட்டுதல் மற்றும் தினமும் உங்களுடன் ஒரு துணை.",
            loginEyebrow: "மீண்டும் வரவேற்கிறோம்",
            loginHeading: "உங்கள் கணக்கில் உள்நுழையுங்கள்",
            loginDescription: "தொடர உங்கள் பதிவு செய்யப்பட்ட மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடுங்கள்.",
            loginEmail: "மின்னஞ்சல் முகவரி",
            loginEmailPlaceholder: "உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடுங்கள்",
            loginPassword: "கடவுச்சொல்",
            loginPasswordPlaceholder: "உங்கள் கடவுச்சொல்லை உள்ளிடுங்கள்",
            loginShowPassword: "காட்டு",
            loginHidePassword: "மறை",
            loginButton: "உள்நுழை",
            loginSigningIn: "உள்நுழைகிறது...",
            loginNewUser: "சாத்திக்கு புதியவரா?",
            loginCreateAccount: "கணக்கை உருவாக்குங்கள்",
            loginPrivacyNote: "சாத்தியுடனான உங்கள் பயணம் இங்கே தொடங்குகிறது.",
            loginFooter: "© 2026 சாத்தி. हर पल, आपके संग।",
            loginTerms: "விதிமுறைகள்",
            loginPrivacy: "தனியுரிமை",
            loginRequired: "உங்கள் மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடுங்கள்.",
            loginInvalidEmail: "சரியான மின்னஞ்சல் முகவரியை உள்ளிடுங்கள்.",
            loginInvalidCredentials: "மின்னஞ்சல் அல்லது கடவுச்சொல் தவறானது.",
            loginMissingUser: "உள்நுழைவு பதிலில் பயனர் தகவல் இல்லை.",
            loginCaregiverRejected: "உங்கள் பராமரிப்பாளர் இணைப்பு கோரிக்கை நிராகரிக்கப்பட்டது. முதியவரைத் தொடர்புகொள்ளவும் அல்லது புதிய கோரிக்கையை அனுப்பவும்.",
            loginCaregiverUnknown: "பராமரிப்பாளர் இணைப்பு நிலையை அறிய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
            loginCaregiverVerify: "பராமரிப்பாளர் ஒப்புதலைச் சரிபார்க்க முடியவில்லை.",
            loginSuccess: "உள்நுழைவு வெற்றி! திருப்பி அனுப்பப்படுகிறது...",
            loginConnectionError: "சாத்தி சேவையகத்துடன் இணைக்க முடியவில்லை."
        },

        te: {
            loginPageTitle: "లాగిన్ | సాథి",
            loginBackHome: "← హోమ్‌కు తిరిగి వెళ్లండి",
            loginHeroEyebrow: "ఎల్లప్పుడూ మీ తోడు",
            loginHeroTitle: "సాథికి మళ్లీ స్వాగతం.",
            loginHeroDescription: "కొంచెం శ్రద్ధ, కొంచెం మార్గదర్శకత్వం మరియు ప్రతిరోజూ మీతో ఒక తోడు.",
            loginEyebrow: "మళ్లీ స్వాగతం",
            loginHeading: "మీ ఖాతాలోకి లాగిన్ అవ్వండి",
            loginDescription: "కొనసాగించడానికి మీ నమోదిత ఇమెయిల్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
            loginEmail: "ఇమెయిల్ చిరునామా",
            loginEmailPlaceholder: "మీ ఇమెయిల్ చిరునామాను నమోదు చేయండి",
            loginPassword: "పాస్‌వర్డ్",
            loginPasswordPlaceholder: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
            loginShowPassword: "చూపించు",
            loginHidePassword: "దాచు",
            loginButton: "లాగిన్",
            loginSigningIn: "లాగిన్ అవుతోంది...",
            loginNewUser: "సాథికి కొత్తవారా?",
            loginCreateAccount: "ఖాతాను సృష్టించండి",
            loginPrivacyNote: "సాథితో మీ ప్రయాణం ఇక్కడ ప్రారంభమవుతుంది.",
            loginFooter: "© 2026 సాథి. हर पल, आपके संग।",
            loginTerms: "నిబంధనలు",
            loginPrivacy: "గోప్యత",
            loginRequired: "దయచేసి మీ ఇమెయిల్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
            loginInvalidEmail: "దయచేసి సరైన ఇమెయిల్ చిరునామాను నమోదు చేయండి.",
            loginInvalidCredentials: "ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు.",
            loginMissingUser: "లాగిన్ ప్రతిస్పందనలో వినియోగదారు సమాచారం లేదు.",
            loginCaregiverRejected: "మీ సంరక్షకుని కనెక్షన్ అభ్యర్థన తిరస్కరించబడింది. దయచేసి వృద్ధుడిని సంప్రదించండి లేదా కొత్త అభ్యర్థన పంపండి.",
            loginCaregiverUnknown: "మీ సంరక్షకుని కనెక్షన్ స్థితిని గుర్తించలేకపోయాము. మళ్లీ ప్రయత్నించండి.",
            loginCaregiverVerify: "సంరక్షకుని ఆమోదాన్ని ధృవీకరించలేకపోయాము.",
            loginSuccess: "లాగిన్ విజయవంతమైంది! దారి మళ్లిస్తోంది...",
            loginConnectionError: "సాథి సర్వర్‌కు కనెక్ట్ కాలేకపోయాము."
        },

        gu: {
            loginPageTitle: "લૉગિન | સાથી",
            loginBackHome: "← હોમ પર પાછા જાઓ",
            loginHeroEyebrow: "હંમેશાં તમારો સાથી",
            loginHeroTitle: "સાથીમાં ફરી સ્વાગત છે.",
            loginHeroDescription: "થોડી સંભાળ, થોડું માર્ગદર્શન અને દરરોજ તમારી સાથે એક સાથી.",
            loginEyebrow: "ફરી સ્વાગત છે",
            loginHeading: "તમારા એકાઉન્ટમાં લૉગિન કરો",
            loginDescription: "ચાલુ રાખવા માટે તમારો નોંધાયેલ ઈમેલ અને પાસવર્ડ દાખલ કરો.",
            loginEmail: "ઈમેલ સરનામું",
            loginEmailPlaceholder: "તમારું ઈમેલ સરનામું દાખલ કરો",
            loginPassword: "પાસવર્ડ",
            loginPasswordPlaceholder: "તમારો પાસવર્ડ દાખલ કરો",
            loginShowPassword: "બતાવો",
            loginHidePassword: "છુપાવો",
            loginButton: "લૉગિન",
            loginSigningIn: "લૉગિન થઈ રહ્યું છે...",
            loginNewUser: "સાથી પર નવા છો?",
            loginCreateAccount: "એકાઉન્ટ બનાવો",
            loginPrivacyNote: "સાથી સાથેની તમારી સફર અહીંથી શરૂ થાય છે.",
            loginFooter: "© 2026 સાથી. हर पल, आपके संग।",
            loginTerms: "નિયમો",
            loginPrivacy: "ગોપનીયતા",
            loginRequired: "કૃપા કરીને તમારું ઈમેલ અને પાસવર્ડ દાખલ કરો.",
            loginInvalidEmail: "કૃપા કરીને માન્ય ઈમેલ સરનામું દાખલ કરો.",
            loginInvalidCredentials: "ઈમેલ અથવા પાસવર્ડ ખોટો છે.",
            loginMissingUser: "લૉગિન પ્રતિસાદમાં વપરાશકર્તાની માહિતી ઉપલબ્ધ નથી.",
            loginCaregiverRejected: "તમારી સંભાળકર્તા જોડાણ વિનંતી નકારવામાં આવી છે. કૃપા કરીને વડીલનો સંપર્ક કરો અથવા નવી વિનંતી મોકલો.",
            loginCaregiverUnknown: "તમારા સંભાળકર્તા જોડાણની સ્થિતિ જાણી શકાઈ નથી. ફરી પ્રયાસ કરો.",
            loginCaregiverVerify: "સંભાળકર્તાની મંજૂરીની ચકાસણી થઈ શકી નથી.",
            loginSuccess: "લૉગિન સફળ! આગળ વધી રહ્યા છીએ...",
            loginConnectionError: "સાથી સર્વર સાથે જોડાઈ શકાતું નથી."
        },

        kn: {
            loginPageTitle: "ಲಾಗಿನ್ | ಸಾಥಿ",
            loginBackHome: "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
            loginHeroEyebrow: "ಯಾವಾಗಲೂ ನಿಮ್ಮ ಸಂಗಾತಿ",
            loginHeroTitle: "ಸಾಥಿಗೆ ಮತ್ತೆ ಸ್ವಾಗತ.",
            loginHeroDescription: "ಸ್ವಲ್ಪ ಕಾಳಜಿ, ಸ್ವಲ್ಪ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಪ್ರತಿದಿನ ನಿಮ್ಮ ಜೊತೆಯಲ್ಲಿ ಒಬ್ಬ ಸಂಗಾತಿ.",
            loginEyebrow: "ಮತ್ತೆ ಸ್ವಾಗತ",
            loginHeading: "ನಿಮ್ಮ ಖಾತೆಗೆ ಲಾಗಿನ್ ಮಾಡಿ",
            loginDescription: "ಮುಂದುವರಿಯಲು ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",
            loginEmail: "ಇಮೇಲ್ ವಿಳಾಸ",
            loginEmailPlaceholder: "ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ",
            loginPassword: "ಪಾಸ್‌ವರ್ಡ್",
            loginPasswordPlaceholder: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
            loginShowPassword: "ತೋರಿಸಿ",
            loginHidePassword: "ಮರೆಮಾಡಿ",
            loginButton: "ಲಾಗಿನ್",
            loginSigningIn: "ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...",
            loginNewUser: "ಸಾಥಿಗೆ ಹೊಸಬರೇ?",
            loginCreateAccount: "ಖಾತೆ ರಚಿಸಿ",
            loginPrivacyNote: "ಸಾಥಿಯೊಂದಿಗಿನ ನಿಮ್ಮ ಪ್ರಯಾಣ ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
            loginFooter: "© 2026 ಸಾಥಿ. हर पल, आपके संग।",
            loginTerms: "ನಿಯಮಗಳು",
            loginPrivacy: "ಗೌಪ್ಯತೆ",
            loginRequired: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",
            loginInvalidEmail: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.",
            loginInvalidCredentials: "ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.",
            loginMissingUser: "ಲಾಗಿನ್ ಪ್ರತಿಕ್ರಿಯೆಯಲ್ಲಿ ಬಳಕೆದಾರರ ಮಾಹಿತಿ ಇಲ್ಲ.",
            loginCaregiverRejected: "ನಿಮ್ಮ ಆರೈಕೆದಾರರ ಸಂಪರ್ಕ ವಿನಂತಿಯನ್ನು ತಿರಸ್ಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಹಿರಿಯರನ್ನು ಸಂಪರ್ಕಿಸಿ ಅಥವಾ ಹೊಸ ವಿನಂತಿ ಕಳುಹಿಸಿ.",
            loginCaregiverUnknown: "ನಿಮ್ಮ ಆರೈಕೆದಾರರ ಸಂಪರ್ಕ ಸ್ಥಿತಿಯನ್ನು ತಿಳಿಯಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
            loginCaregiverVerify: "ಆರೈಕೆದಾರರ ಅನುಮೋದನೆಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗಲಿಲ್ಲ.",
            loginSuccess: "ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ! ಮುಂದುವರಿಯುತ್ತಿದೆ...",
            loginConnectionError: "ಸಾಥಿ ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ."
        },

        ml: {
            loginPageTitle: "ലോഗിൻ | സാഥി",
            loginBackHome: "← ഹോമിലേക്ക് മടങ്ങുക",
            loginHeroEyebrow: "എപ്പോഴും നിങ്ങളുടെ കൂട്ടാളി",
            loginHeroTitle: "സാഥിയിലേക്ക് വീണ്ടും സ്വാഗതം.",
            loginHeroDescription: "അൽപ്പം കരുതൽ, അൽപ്പം മാർഗനിർദേശം, എല്ലാ ദിവസവും നിങ്ങൾക്കൊപ്പം ഒരു കൂട്ടാളി.",
            loginEyebrow: "വീണ്ടും സ്വാഗതം",
            loginHeading: "നിങ്ങളുടെ അക്കൗണ്ടിലേക്ക് ലോഗിൻ ചെയ്യുക",
            loginDescription: "തുടരാൻ രജിസ്റ്റർ ചെയ്ത ഇമെയിലും പാസ്‌വേഡും നൽകുക.",
            loginEmail: "ഇമെയിൽ വിലാസം",
            loginEmailPlaceholder: "നിങ്ങളുടെ ഇമെയിൽ വിലാസം നൽകുക",
            loginPassword: "പാസ്‌വേഡ്",
            loginPasswordPlaceholder: "നിങ്ങളുടെ പാസ്‌വേഡ് നൽകുക",
            loginShowPassword: "കാണിക്കുക",
            loginHidePassword: "മറയ്ക്കുക",
            loginButton: "ലോഗിൻ",
            loginSigningIn: "ലോഗിൻ ചെയ്യുന്നു...",
            loginNewUser: "സാഥിയിൽ പുതുതാണോ?",
            loginCreateAccount: "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
            loginPrivacyNote: "സാഥിയുമായുള്ള നിങ്ങളുടെ യാത്ര ഇവിടെ തുടങ്ങുന്നു.",
            loginFooter: "© 2026 സാഥി. हर पल, आपके संग।",
            loginTerms: "നിബന്ധനകൾ",
            loginPrivacy: "സ്വകാര്യത",
            loginRequired: "ദയവായി നിങ്ങളുടെ ഇമെയിലും പാസ്‌വേഡും നൽകുക.",
            loginInvalidEmail: "ദയവായി ശരിയായ ഇമെയിൽ വിലാസം നൽകുക.",
            loginInvalidCredentials: "ഇമെയിൽ അല്ലെങ്കിൽ പാസ്‌വേഡ് തെറ്റാണ്.",
            loginMissingUser: "ലോഗിൻ പ്രതികരണത്തിൽ ഉപയോക്തൃ വിവരങ്ങൾ ലഭ്യമല്ല.",
            loginCaregiverRejected: "നിങ്ങളുടെ പരിചാരക ബന്ധത്തിനുള്ള അഭ്യർത്ഥന നിരസിച്ചു. ദയവായി മുതിർന്ന വ്യക്തിയെ ബന്ധപ്പെടുക അല്ലെങ്കിൽ പുതിയ അഭ്യർത്ഥന അയയ്ക്കുക.",
            loginCaregiverUnknown: "നിങ്ങളുടെ പരിചാരക ബന്ധത്തിന്റെ നില കണ്ടെത്താനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
            loginCaregiverVerify: "പരിചാരകന്റെ അംഗീകാരം പരിശോധിക്കാനായില്ല.",
            loginSuccess: "ലോഗിൻ വിജയിച്ചു! നിങ്ങളെ മാറ്റുന്നു...",
            loginConnectionError: "സാഥി സെർവറുമായി ബന്ധപ്പെടാൻ കഴിയുന്നില്ല."
        },

        pa: {
            loginPageTitle: "ਲੌਗਇਨ | ਸਾਥੀ",
            loginBackHome: "← ਮੁੱਖ ਪੰਨੇ ਤੇ ਵਾਪਸ ਜਾਓ",
            loginHeroEyebrow: "ਹਮੇਸ਼ਾ ਤੁਹਾਡਾ ਸਾਥੀ",
            loginHeroTitle: "ਸਾਥੀ ਵਿੱਚ ਤੁਹਾਡਾ ਮੁੜ ਸਵਾਗਤ ਹੈ।",
            loginHeroDescription: "ਥੋੜ੍ਹੀ ਦੇਖਭਾਲ, ਥੋੜ੍ਹੀ ਰਹਿਨੁਮਾਈ ਅਤੇ ਹਰ ਰੋਜ਼ ਤੁਹਾਡੇ ਨਾਲ ਇੱਕ ਸਾਥੀ।",
            loginEyebrow: "ਮੁੜ ਸਵਾਗਤ ਹੈ",
            loginHeading: "ਆਪਣੇ ਖਾਤੇ ਵਿੱਚ ਲੌਗਇਨ ਕਰੋ",
            loginDescription: "ਜਾਰੀ ਰੱਖਣ ਲਈ ਆਪਣੀ ਰਜਿਸਟਰ ਕੀਤੀ ਈਮੇਲ ਅਤੇ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ।",
            loginEmail: "ਈਮੇਲ ਪਤਾ",
            loginEmailPlaceholder: "ਆਪਣਾ ਈਮੇਲ ਪਤਾ ਦਰਜ ਕਰੋ",
            loginPassword: "ਪਾਸਵਰਡ",
            loginPasswordPlaceholder: "ਆਪਣਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ",
            loginShowPassword: "ਦਿਖਾਓ",
            loginHidePassword: "ਲੁਕਾਓ",
            loginButton: "ਲੌਗਇਨ",
            loginSigningIn: "ਲੌਗਇਨ ਹੋ ਰਿਹਾ ਹੈ...",
            loginNewUser: "ਸਾਥੀ ਲਈ ਨਵੇਂ ਹੋ?",
            loginCreateAccount: "ਖਾਤਾ ਬਣਾਓ",
            loginPrivacyNote: "ਸਾਥੀ ਨਾਲ ਤੁਹਾਡਾ ਸਫ਼ਰ ਇੱਥੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।",
            loginFooter: "© 2026 ਸਾਥੀ। ਹਰ पल, आपके संग।",
            loginTerms: "ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ",
            loginPrivacy: "ਪਰਦੇਦਾਰੀ",
            loginRequired: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਈਮੇਲ ਅਤੇ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ।",
            loginInvalidEmail: "ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਈਮੇਲ ਪਤਾ ਦਰਜ ਕਰੋ।",
            loginInvalidCredentials: "ਈਮੇਲ ਜਾਂ ਪਾਸਵਰਡ ਗਲਤ ਹੈ।",
            loginMissingUser: "ਲੌਗਇਨ ਜਵਾਬ ਵਿੱਚ ਵਰਤੋਂਕਾਰ ਦੀ ਜਾਣਕਾਰੀ ਨਹੀਂ ਹੈ।",
            loginCaregiverRejected: "ਤੁਹਾਡੀ ਦੇਖਭਾਲਕਰਤਾ ਕਨੈਕਸ਼ਨ ਬੇਨਤੀ ਰੱਦ ਕਰ ਦਿੱਤੀ ਗਈ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਬਜ਼ੁਰਗ ਨਾਲ ਸੰਪਰਕ ਕਰੋ ਜਾਂ ਨਵੀਂ ਬੇਨਤੀ ਭੇਜੋ।",
            loginCaregiverUnknown: "ਤੁਹਾਡੇ ਦੇਖਭਾਲਕਰਤਾ ਕਨੈਕਸ਼ਨ ਦੀ ਸਥਿਤੀ ਪਤਾ ਨਹੀਂ ਲੱਗ ਸਕੀ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
            loginCaregiverVerify: "ਦੇਖਭਾਲਕਰਤਾ ਦੀ ਮਨਜ਼ੂਰੀ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋ ਸਕੀ।",
            loginSuccess: "ਲੌਗਇਨ ਸਫਲ! ਅੱਗੇ ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...",
            loginConnectionError: "ਸਾਥੀ ਸਰਵਰ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।"
        },

        or: {
            loginPageTitle: "ଲଗଇନ୍ | ସାଥୀ",
            loginBackHome: "← ମୂଳ ପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ",
            loginHeroEyebrow: "ସବୁବେଳେ ଆପଣଙ୍କ ସାଥୀ",
            loginHeroTitle: "ସାଥୀକୁ ପୁଣି ସ୍ୱାଗତ।",
            loginHeroDescription: "ଟିକିଏ ଯତ୍ନ, ଟିକିଏ ମାର୍ଗଦର୍ଶନ ଏବଂ ପ୍ରତିଦିନ ଆପଣଙ୍କ ସହିତ ଜଣେ ସାଥୀ।",
            loginEyebrow: "ପୁଣି ସ୍ୱାଗତ",
            loginHeading: "ଆପଣଙ୍କ ଆକାଉଣ୍ଟରେ ଲଗଇନ୍ କରନ୍ତୁ",
            loginDescription: "ଜାରି ରଖିବା ପାଇଁ ଆପଣଙ୍କ ପଞ୍ଜୀକୃତ ଇମେଲ୍ ଏବଂ ପାସୱାର୍ଡ ଦିଅନ୍ତୁ।",
            loginEmail: "ଇମେଲ୍ ଠିକଣା",
            loginEmailPlaceholder: "ଆପଣଙ୍କ ଇମେଲ୍ ଠିକଣା ଦିଅନ୍ତୁ",
            loginPassword: "ପାସୱାର୍ଡ",
            loginPasswordPlaceholder: "ଆପଣଙ୍କ ପାସୱାର୍ଡ ଦିଅନ୍ତୁ",
            loginShowPassword: "ଦେଖାନ୍ତୁ",
            loginHidePassword: "ଲୁଚାନ୍ତୁ",
            loginButton: "ଲଗଇନ୍",
            loginSigningIn: "ଲଗଇନ୍ ହେଉଛି...",
            loginNewUser: "ସାଥୀରେ ନୂଆ କି?",
            loginCreateAccount: "ଆକାଉଣ୍ଟ ତିଆରି କରନ୍ତୁ",
            loginPrivacyNote: "ସାଥୀ ସହିତ ଆପଣଙ୍କ ଯାତ୍ରା ଏଠାରୁ ଆରମ୍ଭ ହୁଏ।",
            loginFooter: "© 2026 ସାଥୀ। हर पल, आपके संग।",
            loginTerms: "ନିୟମାବଳୀ",
            loginPrivacy: "ଗୋପନୀୟତା",
            loginRequired: "ଦୟାକରି ଆପଣଙ୍କ ଇମେଲ୍ ଏବଂ ପାସୱାର୍ଡ ଦିଅନ୍ତୁ।",
            loginInvalidEmail: "ଦୟାକରି ସଠିକ୍ ଇମେଲ୍ ଠିକଣା ଦିଅନ୍ତୁ।",
            loginInvalidCredentials: "ଇମେଲ୍ କିମ୍ବା ପାସୱାର୍ଡ ଭୁଲ୍ ଅଟେ।",
            loginMissingUser: "ଲଗଇନ୍ ଉତ୍ତରରେ ବ୍ୟବହାରକାରୀଙ୍କ ସୂଚନା ନାହିଁ।",
            loginCaregiverRejected: "ଆପଣଙ୍କ ଯତ୍ନକାରୀ ସଂଯୋଗ ଅନୁରୋଧ ପ୍ରତ୍ୟାଖ୍ୟାନ ହୋଇଛି। ଦୟାକରି ବୟସ୍କ ବ୍ୟକ୍ତିଙ୍କ ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ କିମ୍ବା ନୂଆ ଅନୁରୋଧ ପଠାନ୍ତୁ।",
            loginCaregiverUnknown: "ଆପଣଙ୍କ ଯତ୍ନକାରୀ ସଂଯୋଗର ସ୍ଥିତି ଜଣାପଡ଼ିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
            loginCaregiverVerify: "ଯତ୍ନକାରୀଙ୍କ ଅନୁମୋଦନ ଯାଞ୍ଚ ହୋଇପାରିଲା ନାହିଁ।",
            loginSuccess: "ଲଗଇନ୍ ସଫଳ! ଆଗକୁ ଯାଉଛି...",
            loginConnectionError: "ସାଥୀ ସର୍ଭର ସହିତ ସଂଯୋଗ ହୋଇପାରୁନାହିଁ।"
        }

    };

    const translations =
        loginTranslations[currentLanguage] || loginTranslations.en;

    function t(key) {
        return translations[key] || loginTranslations.en[key] || key;
    }


    // =====================================
    // 2. APPLY PAGE TRANSLATIONS
    // =====================================

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (translations[key]) {
            element.textContent = translations[key];
        }

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.getAttribute("data-i18n-placeholder");

        if (translations[key]) {
            element.placeholder = translations[key];
        }

    });

    document.title = t("loginPageTitle");


    // =====================================
    // 3. LOGIN ELEMENTS
    // =====================================

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const loginButton = document.getElementById("loginButton");
    const loginMessage = document.getElementById("loginMessage");
    const togglePassword = document.getElementById("togglePassword");

    if (!loginForm) return;


    // =====================================
    // 4. SESSION SETTINGS
    // =====================================

    const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;


    // =====================================
    // 5. SHOW / HIDE PASSWORD
    // =====================================

    function updatePasswordToggle() {

        if (!togglePassword) return;

        const isPassword = passwordInput.type === "password";

        togglePassword.textContent =
            isPassword ? t("loginShowPassword") : t("loginHidePassword");

        togglePassword.setAttribute(
            "aria-label",
            isPassword ? t("loginShowPassword") : t("loginHidePassword")
        );
    }

    if (togglePassword) {

        togglePassword.addEventListener("click", () => {

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            updatePasswordToggle();

        });

    }


    // =====================================
    // 6. DISPLAY MESSAGE
    // =====================================

    function showMessage(message, type) {

        if (!loginMessage) return;

        loginMessage.textContent = message;
        loginMessage.className = "login-message " + type;
    }


    // =====================================
    // 7. SAVE LOGIN SESSION
    // =====================================

    function saveLoginSession(user) {

        const loginDetails = {

            saathiUserId: user.userId,

            saathiUserName: user.fullName,

            saathiUserEmail: user.email,

            saathiAccountType: user.accountType,

            saathiSetupCompleted: String(user.setupCompleted),

            saathiConnectionStatus:
                user.connectionStatus || "NOT_APPLICABLE"

        };

        Object.entries(loginDetails).forEach(([key, value]) => {

            localStorage.setItem(key, String(value));
            sessionStorage.setItem(key, String(value));

        });

        localStorage.setItem(
            "saathiLastActivity",
            String(Date.now())
        );
    }


    // =====================================
    // 8. LOGIN REDIRECTION
    // =====================================

    function redirectAfterLogin(user) {

        const accountType =
            String(user.accountType || "").toUpperCase();

        const connectionStatus =
            String(user.connectionStatus || "").toUpperCase();

        const setupCompleted =
            user.setupCompleted === true ||
            String(user.setupCompleted).toLowerCase() === "true";


        // CAREGIVER ACCOUNTS

        if (accountType === "CAREGIVER") {

            if (connectionStatus === "PENDING") {

                window.location.href = "personal-setup.html";
                return;
            }

            if (connectionStatus === "APPROVED") {

                window.location.href = "dashboard.html";
                return;
            }

            if (connectionStatus === "REJECTED") {

                showMessage(
                    t("loginCaregiverRejected"),
                    "error"
                );

                loginButton.disabled = false;
                loginButton.textContent = t("loginButton");
                return;
            }

            if (connectionStatus === "NOT_REQUESTED") {

                window.location.href = "personal-setup.html";
                return;
            }

            showMessage(
                t("loginCaregiverUnknown"),
                "error"
            );

            loginButton.disabled = false;
            loginButton.textContent = t("loginButton");
            return;
        }


        // ELDER AND INDIVIDUAL ACCOUNTS

        if (setupCompleted) {

            window.location.href = "dashboard.html";

        } else {

            window.location.href = "personal-setup.html";

        }

    }


    // =====================================
    // 9. LOGIN
    // =====================================

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = emailInput.value.trim().toLowerCase();

        const password = passwordInput.value;


        if (!email || !password) {

            showMessage(
                t("loginRequired"),
                "error"
            );

            return;
        }


        if (!emailInput.checkValidity()) {

            showMessage(
                t("loginInvalidEmail"),
                "error"
            );

            return;
        }


        loginButton.disabled = true;

        loginButton.textContent = t("loginSigningIn");

        showMessage("", "");


        try {

            const response = await fetch(
                "http://localhost:8080/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );


            const result = await response.json();


            if (!response.ok || !result.success) {

                throw new Error(
                    result.message || t("loginInvalidCredentials")
                );
            }


            if (!result.userId || !result.accountType) {

                throw new Error(
                    t("loginMissingUser")
                );
            }


            // VALIDATE CAREGIVER STATUS

            if (
                String(result.accountType).toUpperCase() === "CAREGIVER" &&
                ![
                    "PENDING",
                    "APPROVED",
                    "REJECTED",
                    "NOT_REQUESTED"
                ].includes(
                    String(result.connectionStatus || "").toUpperCase()
                )
            ) {

                throw new Error(
                    t("loginCaregiverVerify")
                );
            }


            // SAVE SESSION

            saveLoginSession(result);


            showMessage(
                t("loginSuccess"),
                "success"
            );


            setTimeout(() => {

                redirectAfterLogin(result);

            }, 700);


        } catch (error) {

            console.error("Login error:", error);

            showMessage(
                error.message || t("loginConnectionError"),
                "error"
            );

            loginButton.disabled = false;

            loginButton.textContent = t("loginButton");

        }

    });


    console.log(
        "Saathi login loaded in language:",
        currentLanguage
    );

});
