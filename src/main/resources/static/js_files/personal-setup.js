document.addEventListener("DOMContentLoaded", () => {


    // =========================================
    // PERSONAL SETUP — APPLY PAGE TRANSLATIONS
    // =========================================

    const setupLanguageAliases = {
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
        odia: "or"
    };

    const setupSavedLanguage =
        localStorage.getItem("saathiUILanguage") || "english";

    const setupLanguage =
        setupLanguageAliases[setupSavedLanguage] || setupSavedLanguage;

    const setupDictionary =
        window.saathiPersonalSetupTranslations?.[setupLanguage] ||
        window.saathiPersonalSetupTranslations?.en;

    function applyPersonalSetupTranslations() {
        if (!setupDictionary) {
            console.error("Personal Setup translations not found.");
            return;
        }

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");

            if (setupDictionary[key] !== undefined) {
                element.textContent = setupDictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.getAttribute("data-i18n-placeholder");

            if (setupDictionary[key] !== undefined) {
                element.placeholder = setupDictionary[key];
            }
        });

        document.documentElement.lang = setupLanguage;
    }

    applyPersonalSetupTranslations();

    // =========================================
    // 1. LANGUAGE SUPPORT — 11 LANGUAGES
    // =========================================

    const translations = {
        en: {
            title: "Let's make Saathi feel like home.",
            description: "A few details will help us make everyday life more comfortable.",
            caregiverTitle: "Let's connect your care circle.",
            caregiverDescription: "A few details will help us create a safe connection.",
            step: "Step",
            of: "of",
            hour: "Hour",
            minute: "Minute",
            ampm: "AM or PM",
            previous: "Previous",
            next: "Next",
            finish: "Finish setup",
            saving: "Saving...",
            sending: "Sending request...",
            enabled: "Notifications have been enabled.",
            notificationRequired: "Please enable notifications to complete setup.",
            notificationDenied: "Please allow notifications in your browser settings.",
            notificationUnsupported: "Your browser does not support notifications.",
            secure: "Notifications require localhost or HTTPS.",
            consent: "Please accept your setup preferences.",
            members: "Please complete all details for each Care Circle member.",
            email: "Please enter a valid email address.",
            elderDetails: "Please enter all elder details.",
            mobile: "Please enter a valid 10-digit mobile number.",
            relationship: "Please select your relationship with the elder.",
            approval: "Please confirm that the elder's approval is required.",
            finalConsent: "Please confirm your connection request.",
            maxMembers: "You can add a maximum of 10 members.",
            saved: "Your personal setup has been saved successfully!",
            saveError: "Unable to save your setup.",
            serverError: "Could not connect to the server. Please try again.",
            requestSent: "Your connection request has been submitted.",
            pending: "Your connection request is still pending. Saathi will update your access once the elder approves it.",
            rejected: "Your connection request was not approved. Please contact the elder for more information.",
            statusError: "We couldn't check your connection status. Please try again.",
            refreshError: "We couldn't refresh your request status. Your request is saved. Please try again shortly.",
            notProvided: "Not provided",
            notSelected: "Not selected",
            enabling: "Enabling...",
            enableNotifications: "Enable Notifications",
            notificationsEnabled: "Notifications Enabled",
            retry: "Try Again",
            serviceMissing: "Notification service is not loaded. Please refresh.",
            setupError: "Could not send your request. Please try again."
        },

        hi: {
            title: "आइए Saathi को अपने घर जैसा बनाएं।",
            description: "कुछ जानकारी आपके रोज़मर्रा के जीवन को आसान बनाने में मदद करेगी।",
            caregiverTitle: "आइए अपना केयर सर्कल जोड़ें।",
            caregiverDescription: "सुरक्षित संपर्क बनाने के लिए कुछ जानकारी आवश्यक है।",
            step: "चरण",
            of: "में से",
            hour: "घंटा",
            minute: "मिनट",
            ampm: "सुबह या शाम",
            previous: "पिछला",
            next: "आगे",
            finish: "सेटअप पूरा करें",
            saving: "सेव हो रहा है...",
            sending: "अनुरोध भेजा जा रहा है...",
            enabled: "सूचनाएँ चालू कर दी गई हैं।",
            notificationRequired: "सेटअप पूरा करने के लिए सूचनाएँ चालू करें।",
            notificationDenied: "कृपया ब्राउज़र सेटिंग में सूचनाओं की अनुमति दें।",
            notificationUnsupported: "आपका ब्राउज़र सूचनाओं का समर्थन नहीं करता।",
            secure: "सूचनाओं के लिए localhost या HTTPS आवश्यक है।",
            consent: "कृपया अपनी सेटअप प्राथमिकताओं को स्वीकार करें।",
            members: "कृपया केयर सर्कल के सभी सदस्यों की जानकारी भरें।",
            email: "कृपया सही ईमेल पता दर्ज करें।",
            elderDetails: "कृपया बुज़ुर्ग की सभी जानकारी भरें।",
            mobile: "कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।",
            relationship: "कृपया बुज़ुर्ग से अपना संबंध चुनें।",
            approval: "कृपया पुष्टि करें कि बुज़ुर्ग की अनुमति आवश्यक है।",
            finalConsent: "कृपया संपर्क अनुरोध की पुष्टि करें।",
            maxMembers: "आप अधिकतम 10 सदस्य जोड़ सकते हैं।",
            saved: "आपका व्यक्तिगत सेटअप सफलतापूर्वक सेव हो गया!",
            saveError: "आपका सेटअप सेव नहीं हो सका।",
            serverError: "सर्वर से कनेक्ट नहीं हो सका। कृपया पुनः प्रयास करें।",
            requestSent: "आपका संपर्क अनुरोध भेज दिया गया है।",
            pending: "आपका अनुरोध अभी लंबित है। बुज़ुर्ग की अनुमति मिलने पर Saathi आपको अपडेट करेगा।",
            rejected: "आपका अनुरोध स्वीकार नहीं किया गया। अधिक जानकारी के लिए बुज़ुर्ग से संपर्क करें।",
            statusError: "संपर्क स्थिति जाँची नहीं जा सकी। कृपया पुनः प्रयास करें।",
            refreshError: "स्थिति अपडेट नहीं हो सकी। आपका अनुरोध सुरक्षित है। थोड़ी देर बाद पुनः प्रयास करें।",
            notProvided: "उपलब्ध नहीं",
            notSelected: "चयन नहीं किया गया",
            enabling: "चालू हो रहा है...",
            enableNotifications: "सूचनाएँ चालू करें",
            notificationsEnabled: "सूचनाएँ चालू हैं",
            retry: "पुनः प्रयास करें",
            serviceMissing: "सूचना सेवा उपलब्ध नहीं है। कृपया रीफ़्रेश करें।",
            setupError: "अनुरोध नहीं भेजा जा सका। कृपया पुनः प्रयास करें।"
        },

        mr: {
            title: "चला, Saathi ला आपल्या घरासारखे बनवूया.",
            description: "काही माहिती दैनंदिन जीवन अधिक सोपे करण्यास मदत करेल.",
            caregiverTitle: "चला, आपले केअर सर्कल जोडूया.",
            caregiverDescription: "सुरक्षित संपर्क तयार करण्यासाठी काही माहिती आवश्यक आहे.",
            step: "टप्पा",
            of: "पैकी",
            hour: "तास",
            minute: "मिनिट",
            ampm: "सकाळ किंवा संध्याकाळ",
            previous: "मागे",
            next: "पुढे",
            finish: "सेटअप पूर्ण करा",
            saving: "सेव्ह होत आहे...",
            sending: "विनंती पाठवत आहे...",
            enabled: "सूचना सुरू केल्या आहेत.",
            notificationRequired: "सेटअप पूर्ण करण्यासाठी सूचना सुरू करा.",
            notificationDenied: "ब्राउझर सेटिंगमध्ये सूचनांना परवानगी द्या.",
            notificationUnsupported: "तुमचा ब्राउझर सूचना समर्थित करत नाही.",
            secure: "सूचनांसाठी localhost किंवा HTTPS आवश्यक आहे.",
            consent: "कृपया सेटअपच्या पसंती स्वीकारा.",
            members: "कृपया केअर सर्कल सदस्यांची संपूर्ण माहिती भरा.",
            email: "कृपया योग्य ईमेल पत्ता भरा.",
            elderDetails: "कृपया ज्येष्ठ नागरिकांची सर्व माहिती भरा.",
            mobile: "कृपया 10 अंकी योग्य मोबाइल क्रमांक भरा.",
            relationship: "कृपया ज्येष्ठ नागरिकांशी असलेले नाते निवडा.",
            approval: "ज्येष्ठ नागरिकांची परवानगी आवश्यक आहे याची पुष्टी करा.",
            finalConsent: "कृपया संपर्क विनंतीची पुष्टी करा.",
            maxMembers: "तुम्ही जास्तीत जास्त 10 सदस्य जोडू शकता.",
            saved: "तुमचा वैयक्तिक सेटअप यशस्वीरित्या सेव्ह झाला!",
            saveError: "सेटअप सेव्ह करता आला नाही.",
            serverError: "सर्व्हरशी जोडता आले नाही. पुन्हा प्रयत्न करा.",
            requestSent: "तुमची संपर्क विनंती पाठवली आहे.",
            pending: "तुमची विनंती प्रलंबित आहे. ज्येष्ठ नागरिकांनी मंजुरी दिल्यावर Saathi तुम्हाला कळवेल.",
            rejected: "तुमची विनंती मंजूर झाली नाही. अधिक माहितीसाठी ज्येष्ठ नागरिकांशी संपर्क साधा.",
            statusError: "संपर्क स्थिती तपासता आली नाही.",
            refreshError: "स्थिती अपडेट करता आली नाही. तुमची विनंती सेव्ह आहे.",
            notProvided: "दिलेली नाही",
            notSelected: "निवडलेले नाही",
            enabling: "सुरू करत आहे...",
            enableNotifications: "सूचना सुरू करा",
            notificationsEnabled: "सूचना सुरू झाल्या",
            retry: "पुन्हा प्रयत्न करा",
            serviceMissing: "सूचना सेवा उपलब्ध नाही. कृपया रिफ्रेश करा.",
            setupError: "विनंती पाठवता आली नाही. पुन्हा प्रयत्न करा."
        },

        bn: {
            title: "আসুন, Saathi-কে নিজের ঘরের মতো করে তুলি।",
            description: "কিছু তথ্য আপনার দৈনন্দিন জীবনকে সহজ করবে।",
            caregiverTitle: "আসুন, আপনার কেয়ার সার্কেল যুক্ত করি।",
            caregiverDescription: "নিরাপদ সংযোগের জন্য কিছু তথ্য প্রয়োজন।",
            step: "ধাপ",
            of: "এর মধ্যে",
            hour: "ঘণ্টা",
            minute: "মিনিট",
            ampm: "সকাল বা সন্ধ্যা",
            previous: "আগে",
            next: "পরবর্তী",
            finish: "সেটআপ সম্পূর্ণ করুন",
            saving: "সংরক্ষণ হচ্ছে...",
            sending: "অনুরোধ পাঠানো হচ্ছে...",
            enabled: "বিজ্ঞপ্তি চালু হয়েছে।",
            notificationRequired: "সেটআপ সম্পূর্ণ করতে বিজ্ঞপ্তি চালু করুন।",
            notificationDenied: "ব্রাউজার সেটিংসে বিজ্ঞপ্তির অনুমতি দিন।",
            notificationUnsupported: "আপনার ব্রাউজার বিজ্ঞপ্তি সমর্থন করে না।",
            secure: "বিজ্ঞপ্তির জন্য localhost অথবা HTTPS প্রয়োজন।",
            consent: "অনুগ্রহ করে সেটআপের পছন্দগুলি গ্রহণ করুন।",
            members: "কেয়ার সার্কেলের সকল সদস্যের তথ্য পূরণ করুন।",
            email: "সঠিক ইমেল ঠিকানা লিখুন।",
            elderDetails: "বয়স্ক ব্যক্তির সমস্ত তথ্য পূরণ করুন।",
            mobile: "সঠিক ১০ সংখ্যার মোবাইল নম্বর লিখুন।",
            relationship: "বয়স্ক ব্যক্তির সঙ্গে আপনার সম্পর্ক নির্বাচন করুন।",
            approval: "বয়স্ক ব্যক্তির অনুমতি প্রয়োজন তা নিশ্চিত করুন।",
            finalConsent: "সংযোগের অনুরোধ নিশ্চিত করুন।",
            maxMembers: "সর্বোচ্চ ১০ জন সদস্য যোগ করতে পারবেন।",
            saved: "আপনার ব্যক্তিগত সেটআপ সফলভাবে সংরক্ষিত হয়েছে!",
            saveError: "সেটআপ সংরক্ষণ করা যায়নি।",
            serverError: "সার্ভারে সংযোগ করা যায়নি। আবার চেষ্টা করুন।",
            requestSent: "আপনার সংযোগের অনুরোধ পাঠানো হয়েছে।",
            pending: "আপনার অনুরোধ অপেক্ষমাণ। বয়স্ক ব্যক্তি অনুমোদন করলে Saathi আপনাকে জানাবে।",
            rejected: "আপনার অনুরোধ অনুমোদিত হয়নি। বিস্তারিত জানতে বয়স্ক ব্যক্তির সঙ্গে যোগাযোগ করুন।",
            statusError: "সংযোগের অবস্থা পরীক্ষা করা যায়নি।",
            refreshError: "অবস্থা আপডেট করা যায়নি। আপনার অনুরোধ সংরক্ষিত আছে।",
            notProvided: "দেওয়া হয়নি",
            notSelected: "নির্বাচিত নয়",
            enabling: "চালু হচ্ছে...",
            enableNotifications: "বিজ্ঞপ্তি চালু করুন",
            notificationsEnabled: "বিজ্ঞপ্তি চালু হয়েছে",
            retry: "আবার চেষ্টা করুন",
            serviceMissing: "বিজ্ঞপ্তি পরিষেবা লোড হয়নি। রিফ্রেশ করুন।",
            setupError: "অনুরোধ পাঠানো যায়নি। আবার চেষ্টা করুন।"
        },

        ta: {
            title: "Saathi-ஐ உங்கள் இல்லம் போல் மாற்றுவோம்.",
            description: "சில விவரங்கள் உங்கள் அன்றாட வாழ்க்கையை எளிதாக்கும்.",
            caregiverTitle: "உங்கள் பராமரிப்பு வட்டத்தை இணைப்போம்.",
            caregiverDescription: "பாதுகாப்பான இணைப்பிற்கு சில விவரங்கள் தேவை.",
            step: "படி",
            of: "இல்",
            hour: "மணி",
            minute: "நிமிடம்",
            ampm: "காலை அல்லது மாலை",
            previous: "முந்தையது",
            next: "அடுத்து",
            finish: "அமைப்பை முடிக்கவும்",
            saving: "சேமிக்கப்படுகிறது...",
            sending: "கோரிக்கை அனுப்பப்படுகிறது...",
            enabled: "அறிவிப்புகள் இயக்கப்பட்டன.",
            notificationRequired: "அமைப்பை முடிக்க அறிவிப்புகளை இயக்கவும்.",
            notificationDenied: "உலாவி அமைப்புகளில் அறிவிப்புகளை அனுமதிக்கவும்.",
            notificationUnsupported: "உங்கள் உலாவி அறிவிப்புகளை ஆதரிக்கவில்லை.",
            secure: "அறிவிப்புகளுக்கு localhost அல்லது HTTPS தேவை.",
            consent: "உங்கள் அமைப்பு விருப்பங்களை ஏற்கவும்.",
            members: "பராமரிப்பு வட்ட உறுப்பினர்களின் விவரங்களை நிரப்பவும்.",
            email: "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.",
            elderDetails: "முதியவரின் அனைத்து விவரங்களையும் உள்ளிடவும்.",
            mobile: "சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.",
            relationship: "முதியவருடனான உறவைத் தேர்ந்தெடுக்கவும்.",
            approval: "முதியவரின் ஒப்புதல் அவசியம் என்பதை உறுதிப்படுத்தவும்.",
            finalConsent: "இணைப்பு கோரிக்கையை உறுதிப்படுத்தவும்.",
            maxMembers: "அதிகபட்சம் 10 உறுப்பினர்களைச் சேர்க்கலாம்.",
            saved: "உங்கள் அமைப்பு வெற்றிகரமாகச் சேமிக்கப்பட்டது!",
            saveError: "அமைப்பைச் சேமிக்க முடியவில்லை.",
            serverError: "சேவையகத்துடன் இணைக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
            requestSent: "உங்கள் இணைப்பு கோரிக்கை அனுப்பப்பட்டது.",
            pending: "உங்கள் கோரிக்கை நிலுவையில் உள்ளது. முதியவர் ஒப்புதல் அளித்ததும் Saathi தெரிவிக்கும்.",
            rejected: "உங்கள் கோரிக்கை ஏற்கப்படவில்லை. மேலும் தகவலுக்கு முதியவரைத் தொடர்புகொள்ளவும்.",
            statusError: "இணைப்பு நிலையைச் சரிபார்க்க முடியவில்லை.",
            refreshError: "நிலையைப் புதுப்பிக்க முடியவில்லை. உங்கள் கோரிக்கை சேமிக்கப்பட்டுள்ளது.",
            notProvided: "வழங்கப்படவில்லை",
            notSelected: "தேர்ந்தெடுக்கப்படவில்லை",
            enabling: "இயக்கப்படுகிறது...",
            enableNotifications: "அறிவிப்புகளை இயக்கவும்",
            notificationsEnabled: "அறிவிப்புகள் இயக்கப்பட்டன",
            retry: "மீண்டும் முயற்சிக்கவும்",
            serviceMissing: "அறிவிப்பு சேவை ஏற்றப்படவில்லை. புதுப்பிக்கவும்.",
            setupError: "கோரிக்கையை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
        },

        te: {
            title: "Saathiని మీ ఇంటిలా మార్చుకుందాం.",
            description: "కొన్ని వివరాలు మీ రోజువారీ జీవితాన్ని సులభతరం చేస్తాయి.",
            caregiverTitle: "మీ కేర్ సర్కిల్‌ను కలుపుదాం.",
            caregiverDescription: "సురక్షితమైన అనుసంధానానికి కొన్ని వివరాలు అవసరం.",
            step: "దశ",
            of: "లో",
            hour: "గంట",
            minute: "నిమిషం",
            ampm: "ఉదయం లేదా సాయంత్రం",
            previous: "వెనుకకు",
            next: "తదుపరి",
            finish: "సెటప్ పూర్తి చేయండి",
            saving: "సేవ్ అవుతోంది...",
            sending: "అభ్యర్థన పంపుతోంది...",
            enabled: "నోటిఫికేషన్లు ప్రారంభించబడ్డాయి.",
            notificationRequired: "సెటప్ పూర్తి చేయడానికి నోటిఫికేషన్లను ప్రారంభించండి.",
            notificationDenied: "బ్రౌజర్ సెట్టింగ్స్‌లో నోటిఫికేషన్లకు అనుమతి ఇవ్వండి.",
            notificationUnsupported: "మీ బ్రౌజర్ నోటిఫికేషన్లకు మద్దతు ఇవ్వదు.",
            secure: "నోటిఫికేషన్లకు localhost లేదా HTTPS అవసరం.",
            consent: "దయచేసి మీ సెటప్ ఎంపికలను అంగీకరించండి.",
            members: "కేర్ సర్కిల్ సభ్యుల వివరాలన్నీ నమోదు చేయండి.",
            email: "సరైన ఇమెయిల్ చిరునామాను నమోదు చేయండి.",
            elderDetails: "వృద్ధుల వివరాలన్నీ నమోదు చేయండి.",
            mobile: "సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
            relationship: "వృద్ధులతో మీ సంబంధాన్ని ఎంచుకోండి.",
            approval: "వృద్ధుల అనుమతి అవసరమని నిర్ధారించండి.",
            finalConsent: "కనెక్షన్ అభ్యర్థనను నిర్ధారించండి.",
            maxMembers: "గరిష్టంగా 10 మంది సభ్యులను జోడించవచ్చు.",
            saved: "మీ వ్యక్తిగత సెటప్ విజయవంతంగా సేవ్ అయింది!",
            saveError: "సెటప్ సేవ్ చేయలేకపోయాము.",
            serverError: "సర్వర్‌కు కనెక్ట్ కాలేకపోయాము. మళ్లీ ప్రయత్నించండి.",
            requestSent: "మీ కనెక్షన్ అభ్యర్థన పంపబడింది.",
            pending: "మీ అభ్యర్థన పెండింగ్‌లో ఉంది. వృద్ధులు ఆమోదించిన తర్వాత Saathi మీకు తెలియజేస్తుంది.",
            rejected: "మీ అభ్యర్థన ఆమోదించబడలేదు. మరిన్ని వివరాలకు వృద్ధులను సంప్రదించండి.",
            statusError: "కనెక్షన్ స్థితిని తనిఖీ చేయలేకపోయాము.",
            refreshError: "స్థితిని నవీకరించలేకపోయాము. మీ అభ్యర్థన సేవ్ అయింది.",
            notProvided: "అందించలేదు",
            notSelected: "ఎంచుకోలేదు",
            enabling: "ప్రారంభిస్తోంది...",
            enableNotifications: "నోటిఫికేషన్లను ప్రారంభించండి",
            notificationsEnabled: "నోటిఫికేషన్లు ప్రారంభించబడ్డాయి",
            retry: "మళ్లీ ప్రయత్నించండి",
            serviceMissing: "నోటిఫికేషన్ సేవ లోడ్ కాలేదు. రిఫ్రెష్ చేయండి.",
            setupError: "అభ్యర్థన పంపలేకపోయాము. మళ్లీ ప్రయత్నించండి."
        },

        gu: {
            title: "ચાલો, Saathi ને ઘર જેવું બનાવીએ.",
            description: "થોડી માહિતી રોજિંદા જીવનને વધુ સરળ બનાવશે.",
            caregiverTitle: "ચાલો, તમારું કેર સર્કલ જોડીએ.",
            caregiverDescription: "સુરક્ષિત જોડાણ માટે થોડી માહિતી જરૂરી છે.",
            step: "પગલું",
            of: "માંથી",
            hour: "કલાક",
            minute: "મિનિટ",
            ampm: "સવાર અથવા સાંજ",
            previous: "પાછળ",
            next: "આગળ",
            finish: "સેટઅપ પૂર્ણ કરો",
            saving: "સેવ થઈ રહ્યું છે...",
            sending: "વિનંતી મોકલાઈ રહી છે...",
            enabled: "સૂચનાઓ ચાલુ થઈ ગઈ છે.",
            notificationRequired: "સેટઅપ પૂર્ણ કરવા સૂચનાઓ ચાલુ કરો.",
            notificationDenied: "બ્રાઉઝર સેટિંગ્સમાં સૂચનાઓને મંજૂરી આપો.",
            notificationUnsupported: "તમારું બ્રાઉઝર સૂચનાઓને સપોર્ટ કરતું નથી.",
            secure: "સૂચનાઓ માટે localhost અથવા HTTPS જરૂરી છે.",
            consent: "કૃપા કરીને તમારી સેટઅપ પસંદગીઓ સ્વીકારો.",
            members: "કેર સર્કલના બધા સભ્યોની વિગતો ભરો.",
            email: "યોગ્ય ઈમેલ સરનામું દાખલ કરો.",
            elderDetails: "કૃપા કરીને વડીલની બધી વિગતો ભરો.",
            mobile: "યોગ્ય 10 અંકનો મોબાઇલ નંબર દાખલ કરો.",
            relationship: "વડીલ સાથેનો તમારો સંબંધ પસંદ કરો.",
            approval: "વડીલની મંજૂરી જરૂરી છે તેની પુષ્ટિ કરો.",
            finalConsent: "કનેક્શન વિનંતીની પુષ્ટિ કરો.",
            maxMembers: "તમે વધુમાં વધુ 10 સભ્યો ઉમેરી શકો છો.",
            saved: "તમારું સેટઅપ સફળતાપૂર્વક સેવ થયું!",
            saveError: "સેટઅપ સેવ થઈ શક્યું નથી.",
            serverError: "સર્વર સાથે જોડાઈ શકાયું નથી. ફરી પ્રયાસ કરો.",
            requestSent: "તમારી કનેક્શન વિનંતી મોકલવામાં આવી છે.",
            pending: "તમારી વિનંતી બાકી છે. વડીલ મંજૂરી આપશે ત્યારે Saathi તમને જાણ કરશે.",
            rejected: "તમારી વિનંતી મંજૂર થઈ નથી. વધુ માહિતી માટે વડીલનો સંપર્ક કરો.",
            statusError: "કનેક્શન સ્થિતિ તપાસી શકાઈ નથી.",
            refreshError: "સ્થિતિ અપડેટ થઈ શકી નથી. તમારી વિનંતી સેવ છે.",
            notProvided: "આપવામાં આવ્યું નથી",
            notSelected: "પસંદ કરેલ નથી",
            enabling: "ચાલુ થઈ રહ્યું છે...",
            enableNotifications: "સૂચનાઓ ચાલુ કરો",
            notificationsEnabled: "સૂચનાઓ ચાલુ થઈ ગઈ છે",
            retry: "ફરી પ્રયાસ કરો",
            serviceMissing: "સૂચના સેવા લોડ થઈ નથી. રિફ્રેશ કરો.",
            setupError: "વિનંતી મોકલી શકાઈ નથી. ફરી પ્રયાસ કરો."
        },

        kn: {
            title: "Saathi ಅನ್ನು ನಿಮ್ಮ ಮನೆಯಂತೆ ಮಾಡೋಣ.",
            description: "ಕೆಲವು ವಿವರಗಳು ದೈನಂದಿನ ಜೀವನವನ್ನು ಸುಲಭಗೊಳಿಸುತ್ತವೆ.",
            caregiverTitle: "ನಿಮ್ಮ ಕೇರ್ ಸರ್ಕಲ್ ಅನ್ನು ಸಂಪರ್ಕಿಸೋಣ.",
            caregiverDescription: "ಸುರಕ್ಷಿತ ಸಂಪರ್ಕಕ್ಕಾಗಿ ಕೆಲವು ವಿವರಗಳು ಅಗತ್ಯವಿದೆ.",
            step: "ಹಂತ",
            of: "ರಲ್ಲಿ",
            hour: "ಗಂಟೆ",
            minute: "ನಿಮಿಷ",
            ampm: "ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ",
            previous: "ಹಿಂದೆ",
            next: "ಮುಂದೆ",
            finish: "ಸೆಟಪ್ ಪೂರ್ಣಗೊಳಿಸಿ",
            saving: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
            sending: "ವಿನಂತಿ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
            enabled: "ಅಧಿಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.",
            notificationRequired: "ಸೆಟಪ್ ಪೂರ್ಣಗೊಳಿಸಲು ಅಧಿಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.",
            notificationDenied: "ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅಧಿಸೂಚನೆಗಳಿಗೆ ಅನುಮತಿ ನೀಡಿ.",
            notificationUnsupported: "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಅಧಿಸೂಚನೆಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.",
            secure: "ಅಧಿಸೂಚನೆಗಳಿಗೆ localhost ಅಥವಾ HTTPS ಅಗತ್ಯವಿದೆ.",
            consent: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸೆಟಪ್ ಆಯ್ಕೆಗಳನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಿ.",
            members: "ಕೇರ್ ಸರ್ಕಲ್ ಸದಸ್ಯರ ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
            email: "ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.",
            elderDetails: "ದಯವಿಟ್ಟು ಹಿರಿಯರ ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
            mobile: "ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
            relationship: "ಹಿರಿಯರೊಂದಿಗಿನ ನಿಮ್ಮ ಸಂಬಂಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            approval: "ಹಿರಿಯರ ಅನುಮತಿ ಅಗತ್ಯವೆಂದು ದೃಢೀಕರಿಸಿ.",
            finalConsent: "ಸಂಪರ್ಕ ವಿನಂತಿಯನ್ನು ದೃಢೀಕರಿಸಿ.",
            maxMembers: "ಗರಿಷ್ಠ 10 ಸದಸ್ಯರನ್ನು ಸೇರಿಸಬಹುದು.",
            saved: "ನಿಮ್ಮ ಸೆಟಪ್ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!",
            saveError: "ಸೆಟಪ್ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
            serverError: "ಸರ್ವರ್ ಸಂಪರ್ಕ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
            requestSent: "ನಿಮ್ಮ ಸಂಪರ್ಕ ವಿನಂತಿಯನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ.",
            pending: "ನಿಮ್ಮ ವಿನಂತಿ ಬಾಕಿಯಿದೆ. ಹಿರಿಯರು ಅನುಮೋದಿಸಿದ ನಂತರ Saathi ತಿಳಿಸುತ್ತದೆ.",
            rejected: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಅನುಮೋದಿಸಲಾಗಿಲ್ಲ. ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ಹಿರಿಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
            statusError: "ಸಂಪರ್ಕ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
            refreshError: "ಸ್ಥಿತಿಯನ್ನು ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ವಿನಂತಿ ಉಳಿಸಲಾಗಿದೆ.",
            notProvided: "ನೀಡಲಾಗಿಲ್ಲ",
            notSelected: "ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ",
            enabling: "ಸಕ್ರಿಯಗೊಳಿಸಲಾಗುತ್ತಿದೆ...",
            enableNotifications: "ಅಧಿಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ",
            notificationsEnabled: "ಅಧಿಸೂಚನೆಗಳು ಸಕ್ರಿಯವಾಗಿವೆ",
            retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
            serviceMissing: "ಅಧಿಸೂಚನೆ ಸೇವೆ ಲೋಡ್ ಆಗಿಲ್ಲ. ರಿಫ್ರೆಶ್ ಮಾಡಿ.",
            setupError: "ವಿನಂತಿ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
        },

        ml: {
            title: "Saathi-യെ നിങ്ങളുടെ വീടുപോലെ മാറ്റാം.",
            description: "ചില വിവരങ്ങൾ ദൈനംദിന ജീവിതം എളുപ്പമാക്കും.",
            caregiverTitle: "നിങ്ങളുടെ കെയർ സർക്കിൾ ബന്ധിപ്പിക്കാം.",
            caregiverDescription: "സുരക്ഷിതമായ ബന്ധത്തിന് ചില വിവരങ്ങൾ ആവശ്യമാണ്.",
            step: "ഘട്ടം",
            of: "ൽ",
            hour: "മണിക്കൂർ",
            minute: "മിനിറ്റ്",
            ampm: "രാവിലെ അല്ലെങ്കിൽ വൈകുന്നേരം",
            previous: "മുമ്പത്തെ",
            next: "അടുത്തത്",
            finish: "സെറ്റപ്പ് പൂർത്തിയാക്കുക",
            saving: "സേവ് ചെയ്യുന്നു...",
            sending: "അഭ്യർത്ഥന അയയ്ക്കുന്നു...",
            enabled: "അറിയിപ്പുകൾ പ്രവർത്തനക്ഷമമാക്കി.",
            notificationRequired: "സെറ്റപ്പ് പൂർത്തിയാക്കാൻ അറിയിപ്പുകൾ പ്രവർത്തനക്ഷമമാക്കുക.",
            notificationDenied: "ബ്രൗസർ ക്രമീകരണങ്ങളിൽ അറിയിപ്പുകൾ അനുവദിക്കുക.",
            notificationUnsupported: "നിങ്ങളുടെ ബ്രൗസർ അറിയിപ്പുകൾ പിന്തുണയ്ക്കുന്നില്ല.",
            secure: "അറിയിപ്പുകൾക്ക് localhost അല്ലെങ്കിൽ HTTPS ആവശ്യമാണ്.",
            consent: "നിങ്ങളുടെ സെറ്റപ്പ് മുൻഗണനകൾ അംഗീകരിക്കുക.",
            members: "കെയർ സർക്കിളിലെ എല്ലാ അംഗങ്ങളുടെയും വിവരങ്ങൾ നൽകുക.",
            email: "ശരിയായ ഇമെയിൽ വിലാസം നൽകുക.",
            elderDetails: "മുതിർന്ന വ്യക്തിയുടെ എല്ലാ വിവരങ്ങളും നൽകുക.",
            mobile: "ശരിയായ 10 അക്ക മൊബൈൽ നമ്പർ നൽകുക.",
            relationship: "മുതിർന്ന വ്യക്തിയുമായുള്ള ബന്ധം തിരഞ്ഞെടുക്കുക.",
            approval: "മുതിർന്ന വ്യക്തിയുടെ അനുമതി ആവശ്യമാണെന്ന് സ്ഥിരീകരിക്കുക.",
            finalConsent: "കണക്ഷൻ അഭ്യർത്ഥന സ്ഥിരീകരിക്കുക.",
            maxMembers: "പരമാവധി 10 അംഗങ്ങളെ ചേർക്കാം.",
            saved: "നിങ്ങളുടെ സെറ്റപ്പ് വിജയകരമായി സേവ് ചെയ്തു!",
            saveError: "സെറ്റപ്പ് സേവ് ചെയ്യാനായില്ല.",
            serverError: "സെർവറുമായി ബന്ധപ്പെടാനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
            requestSent: "നിങ്ങളുടെ കണക്ഷൻ അഭ്യർത്ഥന അയച്ചു.",
            pending: "നിങ്ങളുടെ അഭ്യർത്ഥന കാത്തിരിക്കുകയാണ്. മുതിർന്ന വ്യക്തി അംഗീകരിച്ചാൽ Saathi അറിയിക്കും.",
            rejected: "നിങ്ങളുടെ അഭ്യർത്ഥന അംഗീകരിച്ചില്ല. കൂടുതൽ വിവരങ്ങൾക്ക് മുതിർന്ന വ്യക്തിയെ ബന്ധപ്പെടുക.",
            statusError: "കണക്ഷൻ നില പരിശോധിക്കാനായില്ല.",
            refreshError: "നില പുതുക്കാനായില്ല. നിങ്ങളുടെ അഭ്യർത്ഥന സേവ് ചെയ്തിട്ടുണ്ട്.",
            notProvided: "നൽകിയിട്ടില്ല",
            notSelected: "തിരഞ്ഞെടുത്തിട്ടില്ല",
            enabling: "പ്രവർത്തനക്ഷമമാക്കുന്നു...",
            enableNotifications: "അറിയിപ്പുകൾ പ്രവർത്തനക്ഷമമാക്കുക",
            notificationsEnabled: "അറിയിപ്പുകൾ പ്രവർത്തനക്ഷമമാക്കി",
            retry: "വീണ്ടും ശ്രമിക്കുക",
            serviceMissing: "അറിയിപ്പ് സേവനം ലഭ്യമല്ല. റിഫ്രഷ് ചെയ്യുക.",
            setupError: "അഭ്യർത്ഥന അയയ്ക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക."
        },

        pa: {
            title: "ਆਓ, Saathi ਨੂੰ ਆਪਣੇ ਘਰ ਵਰਗਾ ਬਣਾਈਏ।",
            description: "ਕੁਝ ਜਾਣਕਾਰੀ ਤੁਹਾਡੀ ਰੋਜ਼ਾਨਾ ਜ਼ਿੰਦਗੀ ਆਸਾਨ ਬਣਾਏਗੀ।",
            caregiverTitle: "ਆਓ, ਆਪਣਾ ਕੇਅਰ ਸਰਕਲ ਜੋੜੀਏ।",
            caregiverDescription: "ਸੁਰੱਖਿਅਤ ਸੰਪਰਕ ਲਈ ਕੁਝ ਜਾਣਕਾਰੀ ਜ਼ਰੂਰੀ ਹੈ।",
            step: "ਕਦਮ",
            of: "ਵਿੱਚੋਂ",
            hour: "ਘੰਟਾ",
            minute: "ਮਿੰਟ",
            ampm: "ਸਵੇਰ ਜਾਂ ਸ਼ਾਮ",
            previous: "ਪਿੱਛੇ",
            next: "ਅੱਗੇ",
            finish: "ਸੈੱਟਅੱਪ ਪੂਰਾ ਕਰੋ",
            saving: "ਸੇਵ ਹੋ ਰਿਹਾ ਹੈ...",
            sending: "ਬੇਨਤੀ ਭੇਜੀ ਜਾ ਰਹੀ ਹੈ...",
            enabled: "ਸੂਚਨਾਵਾਂ ਚਾਲੂ ਹੋ ਗਈਆਂ ਹਨ।",
            notificationRequired: "ਸੈੱਟਅੱਪ ਪੂਰਾ ਕਰਨ ਲਈ ਸੂਚਨਾਵਾਂ ਚਾਲੂ ਕਰੋ।",
            notificationDenied: "ਬ੍ਰਾਊਜ਼ਰ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਸੂਚਨਾਵਾਂ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ।",
            notificationUnsupported: "ਤੁਹਾਡਾ ਬ੍ਰਾਊਜ਼ਰ ਸੂਚਨਾਵਾਂ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦਾ।",
            secure: "ਸੂਚਨਾਵਾਂ ਲਈ localhost ਜਾਂ HTTPS ਲੋੜੀਂਦਾ ਹੈ।",
            consent: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀਆਂ ਸੈੱਟਅੱਪ ਪਸੰਦਾਂ ਸਵੀਕਾਰ ਕਰੋ।",
            members: "ਕੇਅਰ ਸਰਕਲ ਦੇ ਸਾਰੇ ਮੈਂਬਰਾਂ ਦੇ ਵੇਰਵੇ ਭਰੋ।",
            email: "ਸਹੀ ਈਮੇਲ ਪਤਾ ਦਰਜ ਕਰੋ।",
            elderDetails: "ਕਿਰਪਾ ਕਰਕੇ ਬਜ਼ੁਰਗ ਦੇ ਸਾਰੇ ਵੇਰਵੇ ਭਰੋ।",
            mobile: "ਸਹੀ 10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ।",
            relationship: "ਬਜ਼ੁਰਗ ਨਾਲ ਆਪਣਾ ਰਿਸ਼ਤਾ ਚੁਣੋ।",
            approval: "ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਬਜ਼ੁਰਗ ਦੀ ਮਨਜ਼ੂਰੀ ਜ਼ਰੂਰੀ ਹੈ।",
            finalConsent: "ਕਨੈਕਸ਼ਨ ਬੇਨਤੀ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।",
            maxMembers: "ਤੁਸੀਂ ਵੱਧ ਤੋਂ ਵੱਧ 10 ਮੈਂਬਰ ਜੋੜ ਸਕਦੇ ਹੋ।",
            saved: "ਤੁਹਾਡਾ ਸੈੱਟਅੱਪ ਸਫਲਤਾਪੂਰਵਕ ਸੇਵ ਹੋ ਗਿਆ!",
            saveError: "ਸੈੱਟਅੱਪ ਸੇਵ ਨਹੀਂ ਹੋ ਸਕਿਆ।",
            serverError: "ਸਰਵਰ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
            requestSent: "ਤੁਹਾਡੀ ਕਨੈਕਸ਼ਨ ਬੇਨਤੀ ਭੇਜ ਦਿੱਤੀ ਗਈ ਹੈ।",
            pending: "ਤੁਹਾਡੀ ਬੇਨਤੀ ਬਕਾਇਆ ਹੈ। ਬਜ਼ੁਰਗ ਦੀ ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਾਅਦ Saathi ਤੁਹਾਨੂੰ ਦੱਸੇਗਾ।",
            rejected: "ਤੁਹਾਡੀ ਬੇਨਤੀ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੋਈ। ਹੋਰ ਜਾਣਕਾਰੀ ਲਈ ਬਜ਼ੁਰਗ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।",
            statusError: "ਕਨੈਕਸ਼ਨ ਸਥਿਤੀ ਦੀ ਜਾਂਚ ਨਹੀਂ ਹੋ ਸਕੀ।",
            refreshError: "ਸਥਿਤੀ ਅੱਪਡੇਟ ਨਹੀਂ ਹੋ ਸਕੀ। ਤੁਹਾਡੀ ਬੇਨਤੀ ਸੇਵ ਹੈ।",
            notProvided: "ਨਹੀਂ ਦਿੱਤਾ",
            notSelected: "ਚੁਣਿਆ ਨਹੀਂ",
            enabling: "ਚਾਲੂ ਹੋ ਰਿਹਾ ਹੈ...",
            enableNotifications: "ਸੂਚਨਾਵਾਂ ਚਾਲੂ ਕਰੋ",
            notificationsEnabled: "ਸੂਚਨਾਵਾਂ ਚਾਲੂ ਹਨ",
            retry: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
            serviceMissing: "ਸੂਚਨਾ ਸੇਵਾ ਲੋਡ ਨਹੀਂ ਹੋਈ। ਰਿਫ੍ਰੈਸ਼ ਕਰੋ।",
            setupError: "ਬੇਨਤੀ ਨਹੀਂ ਭੇਜੀ ਜਾ ਸਕੀ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"
        },

        or: {
            title: "ଆସନ୍ତୁ, Saathi କୁ ନିଜ ଘର ପରି କରିବା।",
            description: "କିଛି ତଥ୍ୟ ଆପଣଙ୍କ ଦୈନନ୍ଦିନ ଜୀବନକୁ ସହଜ କରିବ।",
            caregiverTitle: "ଆସନ୍ତୁ, ଆପଣଙ୍କ କେୟାର ସର୍କଲ୍ ଯୋଡ଼ିବା।",
            caregiverDescription: "ସୁରକ୍ଷିତ ସଂଯୋଗ ପାଇଁ କିଛି ତଥ୍ୟ ଆବଶ୍ୟକ।",
            step: "ପଦକ୍ଷେପ",
            of: "ମଧ୍ୟରୁ",
            hour: "ଘଣ୍ଟା",
            minute: "ମିନିଟ୍",
            ampm: "ସକାଳ କିମ୍ବା ସନ୍ଧ୍ୟା",
            previous: "ପୂର୍ବବର୍ତ୍ତୀ",
            next: "ପରବର୍ତ୍ତୀ",
            finish: "ସେଟଅପ୍ ସମ୍ପୂର୍ଣ୍ଣ କରନ୍ତୁ",
            saving: "ସଂରକ୍ଷଣ ହେଉଛି...",
            sending: "ଅନୁରୋଧ ପଠାଯାଉଛି...",
            enabled: "ବିଜ୍ଞପ୍ତି ଚାଲୁ ହୋଇଛି।",
            notificationRequired: "ସେଟଅପ୍ ସମ୍ପୂର୍ଣ୍ଣ କରିବାକୁ ବିଜ୍ଞପ୍ତି ଚାଲୁ କରନ୍ତୁ।",
            notificationDenied: "ବ୍ରାଉଜର ସେଟିଂରେ ବିଜ୍ଞପ୍ତିକୁ ଅନୁମତି ଦିଅନ୍ତୁ।",
            notificationUnsupported: "ଆପଣଙ୍କ ବ୍ରାଉଜର ବିଜ୍ଞପ୍ତିକୁ ସମର୍ଥନ କରେ ନାହିଁ।",
            secure: "ବିଜ୍ଞପ୍ତି ପାଇଁ localhost କିମ୍ବା HTTPS ଆବଶ୍ୟକ।",
            consent: "ଦୟାକରି ଆପଣଙ୍କ ସେଟଅପ୍ ପସନ୍ଦକୁ ଗ୍ରହଣ କରନ୍ତୁ।",
            members: "କେୟାର ସର୍କଲର ସମସ୍ତ ସଦସ୍ୟଙ୍କ ବିବରଣୀ ପୂରଣ କରନ୍ତୁ।",
            email: "ଏକ ସଠିକ୍ ଇମେଲ୍ ଠିକଣା ଦିଅନ୍ତୁ।",
            elderDetails: "ଦୟାକରି ବୟସ୍କ ବ୍ୟକ୍ତିଙ୍କ ସମସ୍ତ ତଥ୍ୟ ଦିଅନ୍ତୁ।",
            mobile: "ଏକ ସଠିକ୍ 10 ଅଙ୍କର ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।",
            relationship: "ବୟସ୍କ ବ୍ୟକ୍ତିଙ୍କ ସହିତ ଆପଣଙ୍କ ସମ୍ପର୍କ ବାଛନ୍ତୁ।",
            approval: "ବୟସ୍କ ବ୍ୟକ୍ତିଙ୍କ ଅନୁମତି ଆବଶ୍ୟକ ବୋଲି ନିଶ୍ଚିତ କରନ୍ତୁ।",
            finalConsent: "ସଂଯୋଗ ଅନୁରୋଧ ନିଶ୍ଚିତ କରନ୍ତୁ।",
            maxMembers: "ଆପଣ ସର୍ବାଧିକ 10 ଜଣ ସଦସ୍ୟ ଯୋଡ଼ିପାରିବେ।",
            saved: "ଆପଣଙ୍କ ବ୍ୟକ୍ତିଗତ ସେଟଅପ୍ ସଫଳତାର ସହ ସଂରକ୍ଷିତ ହୋଇଛି!",
            saveError: "ସେଟଅପ୍ ସଂରକ୍ଷଣ ହୋଇପାରିଲା ନାହିଁ।",
            serverError: "ସର୍ଭର ସହିତ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
            requestSent: "ଆପଣଙ୍କ ସଂଯୋଗ ଅନୁରୋଧ ପଠାଯାଇଛି।",
            pending: "ଆପଣଙ୍କ ଅନୁରୋଧ ଅପେକ୍ଷାରେ ଅଛି। ବୟସ୍କ ବ୍ୟକ୍ତି ଅନୁମୋଦନ କଲେ Saathi ଆପଣଙ୍କୁ ଜଣାଇବ।",
            rejected: "ଆପଣଙ୍କ ଅନୁରୋଧ ଅନୁମୋଦିତ ହୋଇନାହିଁ। ଅଧିକ ତଥ୍ୟ ପାଇଁ ବୟସ୍କ ବ୍ୟକ୍ତିଙ୍କୁ ଯୋଗାଯୋଗ କରନ୍ତୁ।",
            statusError: "ସଂଯୋଗ ସ୍ଥିତି ଯାଞ୍ଚ ହୋଇପାରିଲା ନାହିଁ।",
            refreshError: "ସ୍ଥିତି ଅପଡେଟ୍ ହୋଇପାରିଲା ନାହିଁ। ଆପଣଙ୍କ ଅନୁରୋଧ ସଂରକ୍ଷିତ ଅଛି।",
            notProvided: "ଦିଆଯାଇନାହିଁ",
            notSelected: "ବଛାଯାଇନାହିଁ",
            enabling: "ଚାଲୁ ହେଉଛି...",
            enableNotifications: "ବିଜ୍ଞପ୍ତି ଚାଲୁ କରନ୍ତୁ",
            notificationsEnabled: "ବିଜ୍ଞପ୍ତି ଚାଲୁ ହୋଇଛି",
            retry: "ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ",
            serviceMissing: "ବିଜ୍ଞପ୍ତି ସେବା ଲୋଡ୍ ହୋଇନାହିଁ। ରିଫ୍ରେଶ୍ କରନ୍ତୁ।",
            setupError: "ଅନୁରୋଧ ପଠାଯାଇପାରିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।"
        }
    };

    const languageAliases = {
        english: "en", hindi: "hi", marathi: "mr",
        bengali: "bn", tamil: "ta", telugu: "te",
        gujarati: "gu", kannada: "kn", malayalam: "ml",
        punjabi: "pa", odia: "or"
    };

    const savedLanguage = (
        localStorage.getItem("saathiUILanguage") || "english"
    ).toLowerCase();

    const languageCode =
        languageAliases[savedLanguage] ||
        (translations[savedLanguage] ? savedLanguage : "en");

    const t = key =>
    translations[languageCode]?.[key] ??
    window.saathiPersonalSetupTranslations?.[languageCode]?.[key] ??
    translations.en?.[key] ??
    window.saathiPersonalSetupTranslations?.en?.[key] ??
    key;

    // =========================================
    // 2. ELEMENTS AND LOGIN SESSION
    // =========================================

    const AUTH_KEYS = [
        "saathiUserId",
        "saathiUserName",
        "saathiUserEmail",
        "saathiAccountType",
        "saathiSetupCompleted"
    ];

    if (!localStorage.getItem("saathiUserId")) {
        AUTH_KEYS.forEach(key => {
            const value = sessionStorage.getItem(key);
            if (value !== null) localStorage.setItem(key, value);
        });
    }

    const accountType =
        (localStorage.getItem("saathiAccountType") || "").toUpperCase();

    const userId = localStorage.getItem("saathiUserId");

    if (!["ELDER", "INDIVIDUAL", "CAREGIVER"].includes(accountType) || !userId) {
        window.location.href = "login.html";
        return;
    }

    const isCaregiver = accountType === "CAREGIVER";

    const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

    function clearLoginSession() {
        AUTH_KEYS.forEach(key => {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        });
        localStorage.removeItem("saathiLastActivity");
    }

    function isSessionExpired() {
        const lastActivity = Number(localStorage.getItem("saathiLastActivity"));
        return !lastActivity || Date.now() - lastActivity > SESSION_DURATION;
    }

    if (isSessionExpired()) {
        clearLoginSession();
        window.location.href = "login.html";
        return;
    }

    localStorage.setItem("saathiLastActivity", String(Date.now()));

    let lastActivityUpdate = Date.now();

    function updateSetupActivity() {
        if (isSessionExpired()) {
            clearLoginSession();
            window.location.href = "login.html";
            return;
        }

        const now = Date.now();
        if (now - lastActivityUpdate >= 60000) {
            localStorage.setItem("saathiLastActivity", String(now));
            lastActivityUpdate = now;
        }
    }

    ["pointerdown", "keydown", "touchstart", "scroll"].forEach(eventName => {
        document.addEventListener(eventName, updateSetupActivity, { passive: true });
    });

    setInterval(() => {
        if (isSessionExpired()) {
            clearLoginSession();
            window.location.href = "login.html";
        }
    }, 60000);

    // =========================================
    // 3. PAGE ELEMENTS
    // =========================================

    const regularSetup = document.getElementById("regularSetup");
    const caregiverSetup = document.getElementById("caregiverSetup");
    const setupTitle = document.getElementById("setupTitle");
    const setupDescription = document.getElementById("setupDescription");
    const previousBtn = document.getElementById("previousBtn");
    const nextBtn = document.getElementById("nextBtn");
    const finishBtn = document.getElementById("finishBtn");
    const progressFill = document.getElementById("progressFill");
    const stepLabel = document.getElementById("stepLabel");
    const progressPercent = document.getElementById("progressPercent");
    const setupMessage = document.getElementById("setupMessage");
    const setupError = document.getElementById("setupError");
    const setupNavigation = document.getElementById("setupNavigation");
    const pendingApprovalScreen = document.getElementById("pendingApprovalScreen");

    const progressArea = document.querySelector(".progress-area");
    const setupHeading = document.querySelector(".setup-heading");

    function showError(message) {
        if (setupError) {
            setupError.textContent = message;
            setupError.hidden = false;
        }
        if (setupMessage) setupMessage.hidden = true;
    }

    function showMessage(message) {
        if (setupMessage) {
            setupMessage.textContent = message;
            setupMessage.hidden = false;
        }
        if (setupError) setupError.hidden = true;
    }

    function clearMessages() {
        if (setupError) setupError.hidden = true;
        if (setupMessage) setupMessage.hidden = true;
    }

    // =========================================
    // 4. SETUP FLOW
    // =========================================

    const steps = isCaregiver
        ? [...caregiverSetup.querySelectorAll("[data-caregiver-step]")]
        : [...regularSetup.querySelectorAll("[data-step]")];

    if (isCaregiver) {
        regularSetup.hidden = true;
        caregiverSetup.hidden = false;
        setupTitle.textContent = t("caregiverTitle");
        setupDescription.textContent = t("caregiverDescription");
    } else {
        regularSetup.hidden = false;
        caregiverSetup.hidden = true;
        setupTitle.textContent = t("title");
        setupDescription.textContent = t("description");
    }

    let currentStep = 0;

    // =========================================
    // 5. NOTIFICATIONS
    // =========================================

    const notificationCheckbox = document.getElementById("enableNotifications");

    async function enableBrowserNotifications() {
        if (!("Notification" in window)) {
            showError(t("notificationUnsupported"));
            return false;
        }

        if (!window.isSecureContext) {
            showError(t("secure"));
            return false;
        }

        let permission = Notification.permission;

        if (permission === "default") {
            permission = await Notification.requestPermission();
        }

        if (permission !== "granted") {
            showError(t("notificationDenied"));
            return false;
        }

        return true;
    }

    if (notificationCheckbox) {
        notificationCheckbox.addEventListener("change", async () => {
            if (notificationCheckbox.checked) {
                const granted = await enableBrowserNotifications();
                if (!granted) {
                    notificationCheckbox.checked = false;
                } else {
                    showMessage(t("enabled"));
                }
            }
        });
    }

    // =========================================
    // 6. TIME PICKERS
    // =========================================

    const timeDefaults = {
        wakeTime: "07:00",
        breakfastTime: "08:00",
        lunchTime: "13:00",
        dinnerTime: "20:00",
        bedTime: "22:00",
        checkInTime: "18:00",
        hydrationStartTime: "08:00",
        hydrationEndTime: "20:00",
        movementStartTime: "10:00",
        movementEndTime: "18:00",
        medicineTime1: "08:00"
    };

    function convertTo12Hour(time) {
        const [hour, minute] = time.split(":").map(Number);
        return {
            hour: hour % 12 || 12,
            minute,
            period: hour >= 12 ? "PM" : "AM"
        };
    }

    function convertTo24Hour(hour, minute, period) {
        let convertedHour = Number(hour);

        if (period === "AM" && convertedHour === 12) convertedHour = 0;
        if (period === "PM" && convertedHour !== 12) convertedHour += 12;

        return String(convertedHour).padStart(2, "0") + ":" +
            String(minute).padStart(2, "0");
    }

    function createTimePicker(picker, defaultTime) {
        if (!picker) return;

        const time = convertTo12Hour(defaultTime);

        const hourSelect = document.createElement("select");
        const minuteSelect = document.createElement("select");
        const periodSelect = document.createElement("select");

        hourSelect.className = "time-hour";
        minuteSelect.className = "time-minute";
        periodSelect.className = "time-period";

        hourSelect.setAttribute("aria-label", t("hour"));
        minuteSelect.setAttribute("aria-label", t("minute"));
        periodSelect.setAttribute("aria-label", t("ampm"));

        for (let hour = 1; hour <= 12; hour++) {
            const option = document.createElement("option");
            option.value = hour;
            option.textContent = String(hour).padStart(2, "0");
            hourSelect.appendChild(option);
        }

        for (let minute = 0; minute < 60; minute += 5) {
            const option = document.createElement("option");
            option.value = minute;
            option.textContent = String(minute).padStart(2, "0");
            minuteSelect.appendChild(option);
        }

        ["AM", "PM"].forEach(period => {
            const option = document.createElement("option");
            option.value = period;
            option.textContent = period;
            periodSelect.appendChild(option);
        });

        hourSelect.value = time.hour;
        minuteSelect.value = time.minute;
        periodSelect.value = time.period;

        picker.replaceChildren(hourSelect, minuteSelect, periodSelect);
    }

    function createTimePickers() {
        Object.entries(timeDefaults).forEach(([id, defaultTime]) => {
            createTimePicker(document.getElementById(id), defaultTime);
        });
    }

    function getTimeValue(id) {
        const picker = document.getElementById(id);
        if (!picker) return null;

        const hour = picker.querySelector(".time-hour");
        const minute = picker.querySelector(".time-minute");
        const period = picker.querySelector(".time-period");

        if (!hour || !minute || !period) return null;

        return convertTo24Hour(hour.value, minute.value, period.value);
    }

    function getDisplayTime(id) {
        const picker = document.getElementById(id);
        if (!picker) return "";

        const hour = picker.querySelector(".time-hour");
        const minute = picker.querySelector(".time-minute");
        const period = picker.querySelector(".time-period");

        if (!hour || !minute || !period) return "";

        return String(hour.value).padStart(2, "0") + ":" +
            String(minute.value).padStart(2, "0") + " " + period.value;
    }

    createTimePickers();

    // =========================================
    // 7. MEDICINE TIME FIELDS
    // =========================================

    const medicineTimesContainer = document.getElementById("medicineTimesContainer");
    const addMedicineTimeBtn = document.getElementById("addMedicineTimeBtn");

    if (addMedicineTimeBtn && medicineTimesContainer) {
        addMedicineTimeBtn.addEventListener("click", () => {
            const currentCount = medicineTimesContainer.querySelectorAll(".medicine-time-row").length;

            if (currentCount >= 10) {
                showError(t("maxMembers"));
                return;
            }

            const row = document.createElement("div");
            row.className = "medicine-time-row";

            const label = document.createElement("label");
            label.textContent = `Medicine reminder ${currentCount + 1}`;

            const picker = document.createElement("div");
            picker.id = `medicineTime${currentCount + 1}`;

            const remove = document.createElement("button");
            remove.type = "button";
remove.textContent = t("remove");
            remove.addEventListener("click", () => {
                row.remove();
                renumberMedicineTimes();
            });

            row.append(label, picker, remove);
            medicineTimesContainer.appendChild(row);

            createTimePicker(picker, "08:00");
        });
    }

   
function renumberMedicineTimes() {
    if (!medicineTimesContainer) return;

    medicineTimesContainer.querySelectorAll(".medicine-time-row").forEach((row, index) => {
        const label = row.querySelector("label");
        const picker = row.querySelector("div[id^='medicineTime']");

        if (label) {
            label.textContent = `${t("medicineReminder1")} ${index + 1}`;
        }

        if (picker) {
            picker.id = `medicineTime${index + 1}`;
        }
    });
}


    // =========================================
    // 8. CARE CIRCLE
    // =========================================

    const careCircleMembers = document.getElementById("careCircleMembers");
    const addMemberBtn = document.getElementById("addMemberBtn");

    function collectMembers() {
        if (!careCircleMembers) return [];

        const cards = careCircleMembers.querySelectorAll(".member-card");
        const members = [];

        for (const card of cards) {
            const name = card.querySelector(".member-name");
            const relationship = card.querySelector(".member-relationship");
            const email = card.querySelector(".member-email");

            if (!name || !relationship || !email) continue;

            const memberName = name.value.trim();
            const memberRelationship = relationship.value.trim();
            const memberEmail = email.value.trim();

            if (!memberName && !memberRelationship && !memberEmail) continue;

            if (!memberName || !memberRelationship || !memberEmail) {
                throw new Error(t("members"));
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(memberEmail)) {
                throw new Error(t("email"));
            }

            members.push({
                name: memberName,
                relationship: memberRelationship,
                email: memberEmail
            });
        }

        return members;
    }

    if (addMemberBtn && careCircleMembers) {
        addMemberBtn.addEventListener("click", () => {
            const cards = careCircleMembers.querySelectorAll(".member-card");

            if (cards.length >= 10) {
                showError(t("maxMembers"));
                return;
            }

            const newCard = cards[0].cloneNode(true);
            newCard.querySelectorAll("input, select").forEach(input => {
                input.value = "";
            });

            careCircleMembers.appendChild(newCard);
            clearMessages();
        });
    }

    // =========================================
    // 9. CAREGIVER REVIEW AND VALIDATION
    // =========================================

    function updateCaregiverReview() {
        const elderName = document.getElementById("elderName").value.trim();
        const elderEmail = document.getElementById("elderEmail").value.trim();
        const relationship = document.getElementById("caregiverRelationship").value;

        document.getElementById("reviewElderName").textContent =
            elderName || t("notProvided");

        document.getElementById("reviewElderEmail").textContent =
            elderEmail || t("notProvided");

        document.getElementById("reviewRelationship").textContent =
            relationship || t("notSelected");
    }

    function validateCurrentStep() {
        const activeStep = steps[currentStep];
        if (!activeStep) return false;

        if (!isCaregiver && currentStep === 2) {
            try {
                collectMembers();
            } catch (error) {
                showError(error.message);
                return false;
            }
        }

        if (isCaregiver) {
            if (currentStep === 0) {
                const name = document.getElementById("elderName").value.trim();
                const email = document.getElementById("elderEmail").value.trim();
                const mobile = document.getElementById("elderMobile").value.trim();

                if (!name || !email || !mobile) {
                    showError(t("elderDetails"));
                    return false;
                }

                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    showError(t("email"));
                    return false;
                }

                if (!/^\d{10}$/.test(mobile)) {
                    showError(t("mobile"));
                    return false;
                }
            }

            if (currentStep === 1) {
                const relationship = document.getElementById("caregiverRelationship").value;
                const consent = document.getElementById("elderApprovalConsent");

                if (!relationship) {
                    showError(t("relationship"));
                    return false;
                }

                if (!consent.checked) {
                    showError(t("approval"));
                    return false;
                }
            }

            if (currentStep === 3) {
                const consent = document.getElementById("caregiverFinalConsent");

                if (!consent.checked) {
                    showError(t("finalConsent"));
                    return false;
                }
            }
        }

        return true;
    }

    // =========================================
    // 10. WIZARD NAVIGATION
    // =========================================

    function showStep(index) {
        currentStep = index;

        steps.forEach((step, i) => {
            step.classList.toggle("active", i === index);
        });

        const totalSteps = steps.length;
        const percentage = Math.round(((index + 1) / totalSteps) * 100);

        if (stepLabel) {
            stepLabel.textContent = `${t("step")} ${index + 1} ${t("of")} ${totalSteps}`;
        }

        if (progressPercent) progressPercent.textContent = percentage + "%";
        if (progressFill) progressFill.style.width = percentage + "%";

        if (previousBtn) previousBtn.hidden = index === 0;
        if (nextBtn) nextBtn.hidden = index === totalSteps - 1;
        if (finishBtn) finishBtn.hidden = index !== totalSteps - 1;

        clearMessages();

        if (isCaregiver && index === 3) updateCaregiverReview();

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            if (!validateCurrentStep()) return;
            if (currentStep < steps.length - 1) showStep(currentStep + 1);
        });
    }

    if (previousBtn) {
        previousBtn.addEventListener("click", () => {
            if (currentStep > 0) showStep(currentStep - 1);
        });
    }

    // =========================================
    // 11. ROUTINE AND REMINDER DATA
    // =========================================

    function collectRoutine() {
        return {
            wakeTime: getTimeValue("wakeTime"),
            breakfastTime: getTimeValue("breakfastTime"),
            lunchTime: getTimeValue("lunchTime"),
            dinnerTime: getTimeValue("dinnerTime"),
            bedTime: getTimeValue("bedTime"),
            checkInTime: getTimeValue("checkInTime")
        };
    }

    function collectRoutineDisplay() {
        return {
            wakeTime: getDisplayTime("wakeTime"),
            breakfastTime: getDisplayTime("breakfastTime"),
            lunchTime: getDisplayTime("lunchTime"),
            dinnerTime: getDisplayTime("dinnerTime"),
            bedTime: getDisplayTime("bedTime"),
            checkInTime: getDisplayTime("checkInTime")
        };
    }

    function collectReminders() {
        return {
            meals: document.getElementById("mealReminders").checked,
            hydration: document.getElementById("waterReminders").checked,
            medicine: document.getElementById("medicineReminders").checked,
            movement: document.getElementById("movementReminders").checked,
            greetings: document.getElementById("greetingReminders").checked,
            wellness: document.getElementById("wellnessReminders").checked
        };
    }

    function collectMedicineTimes() {
        if (!medicineTimesContainer) return [];

        return [...medicineTimesContainer.querySelectorAll("[id^='medicineTime']")]
            .map(picker => getTimeValue(picker.id))
            .filter(Boolean);
    }

    function collectSchedules() {
        const hydration = document.getElementById("waterReminders").checked;
        const medicine = document.getElementById("medicineReminders").checked;
        const movement = document.getElementById("movementReminders").checked;

        return {
            hydrationStartTime: hydration ? getTimeValue("hydrationStartTime") : null,
            hydrationEndTime: hydration ? getTimeValue("hydrationEndTime") : null,
            hydrationIntervalMinutes: hydration ? Number(document.getElementById("hydrationIntervalMinutes").value) : null,
            medicineTimes: medicine ? collectMedicineTimes() : [],
            movementStartTime: movement ? getTimeValue("movementStartTime") : null,
            movementEndTime: movement ? getTimeValue("movementEndTime") : null,
            movementIntervalMinutes: movement ? Number(document.getElementById("movementIntervalMinutes").value) : null
        };
    }

    // =========================================
    // 12. SAVE REGULAR SETUP
    // =========================================

    async function saveRegularSetup() {
        const consentCheckbox = document.getElementById("setupConsent");

        if (!consentCheckbox.checked) {
            showError(t("consent"));
            return;
        }

        if (!notificationCheckbox || !notificationCheckbox.checked) {
            showError(t("notificationRequired"));
            return;
        }

        const notificationsGranted = await enableBrowserNotifications();
        if (!notificationsGranted) return;

        let members;

        try {
            members = collectMembers();
        } catch (error) {
            showError(error.message);
            return;
        }

        const routine = collectRoutine();
        const reminders = collectReminders();
        const schedules = collectSchedules();

        const payload = {
    userId: Number(userId),
    currentStep: currentStep + 1,

            wakeTime: routine.wakeTime,
            breakfastTime: routine.breakfastTime,
            lunchTime: routine.lunchTime,
            dinnerTime: routine.dinnerTime,
            bedTime: routine.bedTime,
            checkInTime: routine.checkInTime,

            mealReminders: reminders.meals,
            hydrationReminders: reminders.hydration,
            medicineReminders: reminders.medicine,
            movementReminders: reminders.movement,
            greetingReminders: reminders.greetings,
            wellnessCheckIns: reminders.wellness,

            notificationsEnabled: true,
            setupConsent: consentCheckbox.checked,

            ...(reminders.hydration ? {
                hydrationStartTime: schedules.hydrationStartTime,
                hydrationEndTime: schedules.hydrationEndTime,
                hydrationIntervalMinutes: schedules.hydrationIntervalMinutes
            } : {}),

            ...(reminders.medicine ? {
                medicineTimes: schedules.medicineTimes
            } : {}),

            ...(reminders.movement ? {
                movementStartTime: schedules.movementStartTime,
                movementEndTime: schedules.movementEndTime,
                movementIntervalMinutes: schedules.movementIntervalMinutes
            } : {})
        };

        sessionStorage.setItem("saathiSetupDraft", JSON.stringify({
            routine,
            routineDisplay: collectRoutineDisplay(),
            reminders,
            schedules,
            careCircle: members,
            notificationsEnabled: true
        }));

        finishBtn.disabled = true;
        finishBtn.textContent = t("saving");

        try {
            const response = await fetch("http://localhost:8080/api/personal-setup/save", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || t("saveError"));
            }

            localStorage.setItem("saathiSetupCompleted", "true");
            showMessage(t("saved"));

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1200);

        } catch (error) {
            console.error("Personal Setup Error:", error);
            showError(error.message || t("serverError"));
            finishBtn.disabled = false;
            finishBtn.textContent = t("finish");
        }
    }

    // =========================================
    // 13. CAREGIVER REQUEST
    // =========================================

    async function submitCaregiverRequest() {
        const caregiverNotifications = {
            checkInAlerts: document.getElementById("caregiverCheckInAlerts").checked,
            reminderAlerts: document.getElementById("caregiverReminderAlerts").checked,
            importantAlerts: document.getElementById("caregiverImportantAlerts").checked
        };

        const payload = {
            caregiverId: String(userId),
            elderName: document.getElementById("elderName").value.trim(),
            elderEmail: document.getElementById("elderEmail").value.trim(),
            elderMobile: document.getElementById("elderMobile").value.trim(),
            relationship: document.getElementById("caregiverRelationship").value
        };

        sessionStorage.setItem("saathiCaregiverPreferences", JSON.stringify(caregiverNotifications));

        finishBtn.disabled = true;
        finishBtn.textContent = t("sending");

        try {
            const response = await fetch("http://localhost:8080/api/caregiver/request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || t("setupError"));
            }

            localStorage.setItem("saathiCaregiverRequestStatus", "PENDING");
            localStorage.setItem("saathiCaregiverRequestId", String(result.requestId));

            showPendingScreen(t("requestSent"));

        } catch (error) {
            console.error("Caregiver Request Error:", error);
            showError(error.message || t("setupError"));
            finishBtn.disabled = false;
            finishBtn.textContent = t("finish");
        }
    }

    // =========================================
    // 14. PENDING APPROVAL SCREEN
    // =========================================

    function showPendingScreen(message) {
        if (caregiverSetup) caregiverSetup.hidden = true;
        if (regularSetup) regularSetup.hidden = true;
        if (setupNavigation) setupNavigation.hidden = true;
        if (progressArea) progressArea.hidden = true;
        if (setupHeading) setupHeading.hidden = true;
        if (pendingApprovalScreen) pendingApprovalScreen.hidden = false;

        const messageElement = pendingApprovalScreen?.querySelector("p");
        if (messageElement && message) messageElement.textContent = message;
    }

    // =========================================
    // 15. FINISH SETUP
    // =========================================

    if (finishBtn) {
        finishBtn.addEventListener("click", async () => {
            if (!validateCurrentStep()) return;

            clearMessages();

            if (isCaregiver) {
                await submitCaregiverRequest();
            } else {
                await saveRegularSetup();
            }
        });
    }

    // =========================================
    // 16. CAREGIVER STATUS
    // =========================================

    async function checkCaregiverStatus() {
        if (!isCaregiver) {
            showStep(0);
            return;
        }

        try {
            const response = await fetch(`http://localhost:8080/api/caregiver/status/${userId}`);
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || t("statusError"));
            }

            const connections = result.connections || [];
            const statuses = connections.map(connection =>
                String(connection.status || "").toUpperCase()
            );

            if (statuses.includes("APPROVED")) {
                localStorage.setItem("saathiCaregiverRequestStatus", "APPROVED");
                window.location.replace("dashboard.html");
                return;
            }

            if (statuses.includes("PENDING")) {
                localStorage.setItem("saathiCaregiverRequestStatus", "PENDING");
                showPendingScreen(t("pending"));
                return;
            }

            if (statuses.includes("REJECTED")) {
                localStorage.setItem("saathiCaregiverRequestStatus", "REJECTED");
                showPendingScreen(t("rejected"));
                return;
            }

            localStorage.setItem("saathiCaregiverRequestStatus", "NOT_REQUESTED");
            showStep(0);

        } catch (error) {
            console.error("Caregiver Status Error:", error);

            if (localStorage.getItem("saathiCaregiverRequestStatus") === "PENDING") {
                showPendingScreen(t("refreshError"));
                return;
            }

            showStep(0);
            showError(t("statusError"));
        }
    }

    checkCaregiverStatus();

    if (isCaregiver) {
        setInterval(checkCaregiverStatus, 60000);
    }

    // =========================================
    // 17. PUSH NOTIFICATION BUTTON
    // =========================================

    const enableButton = document.getElementById("enablePushNotifications");
    const pushMessage = document.getElementById("pushNotificationMessage");

    if (enableButton) {
        enableButton.addEventListener("click", async () => {
            enableButton.disabled = true;
            enableButton.textContent = t("enabling");

            if (typeof enableSaathiPushNotifications !== "function") {
                if (pushMessage) pushMessage.textContent = t("serviceMissing");
                enableButton.disabled = false;
                enableButton.textContent = t("enableNotifications");
                return;
            }

            try {
                const result = await enableSaathiPushNotifications();

                if (pushMessage) pushMessage.textContent = result.message;

                if (result.success) {
                    enableButton.textContent = t("notificationsEnabled");
                } else {
                    enableButton.disabled = false;
                    enableButton.textContent = t("retry");
                }
            } catch (error) {
                if (pushMessage) pushMessage.textContent = t("serverError");
                enableButton.disabled = false;
                enableButton.textContent = t("retry");
            }
        });
    }
});