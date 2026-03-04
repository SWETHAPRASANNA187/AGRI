import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "English" | "தமிழ்" | "हिंदी";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isChanging: boolean;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  English: {
    // Common
    home: "Home",
    profile: "Profile",
    notifications: "Notifications",
    search: "Search",
    back: "Back",
    cancel: "Cancel",
    confirm: "Confirm",
    submit: "Submit",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    
    // Home
    findFresh: "Find fresh organic produce",
    nearbyFarms: "Nearby Organic Farms",
    aiAssistant: "AI Assistant",
    aiHelp: "AI Help",
    pickYourOwn: "Pick Your Own",
    homeDelivery: "Home Delivery",
    
    // Farm Details
    farmDetails: "Farm Details",
    call: "Call",
    navigate: "Navigate",
    report: "Report",
    bookVisit: "Book Farm Visit",
    verified: "Verified",
    availableProducts: "Available Products",
    reviewsRatings: "Reviews & Ratings",
    
    // Product
    myProducts: "My Products",
    addNew: "Add New",
    active: "Active",
    expired: "Expired",
    productPhoto: "Product Photo",
    productName: "Product Name",
    quantity: "Quantity Available",
    organic: "Organic Product",
    expiryDate: "Expiry Date",
    
    // Registration
    farmerRegistration: "Farmer Registration",
    farmerName: "Farmer Name",
    phoneNumber: "Phone Number",
    location: "Location",
    address: "Farm Address",
    continueBtn: "Continue",
    
    // AI
    typeMessage: "Type your message...",
    
    // Notifications
    noNotifications: "No Notifications",
    markAllRead: "Mark all as read",
    clearAll: "Clear all",
  },
  தமிழ்: {
    // Common
    home: "முகப்பு",
    profile: "சுயவிவரம்",
    notifications: "அறிவிப்புகள்",
    search: "தேடுக",
    back: "பின்னால்",
    cancel: "ரத்து",
    confirm: "உறுதி",
    submit: "சமர்ப்பிக்கவும்",
    save: "சேமிக்கவும்",
    delete: "நீக்கு",
    edit: "திருத்து",
    
    // Home
    findFresh: "புதிய இயற்கை விளைபொருட்களைக் கண்டறியவும்",
    nearbyFarms: "அருகிலுள்ள இயற்கை பண்ணைகள்",
    aiAssistant: "AI உதவியாளர்",
    aiHelp: "AI உதவி",
    pickYourOwn: "நீங்களே தேர்ந்தெடுக்கவும்",
    homeDelivery: "வீடு டெலிவரி",
    
    // Farm Details
    farmDetails: "பண்ணை விவரங்கள்",
    call: "அழைக்கவும்",
    navigate: "வழிகாட்டு",
    report: "புகார்",
    bookVisit: "பண்ணை பார்வை முன்பதிவு",
    verified: "சரிபார்க்கப்பட்டது",
    availableProducts: "கிடைக்கும் பொருட்கள்",
    reviewsRatings: "மதிப்புரைகள் மற்றும் மதிப்பீடுகள்",
    
    // Product
    myProducts: "எனது தயாரிப்புகள்",
    addNew: "புதியதைச் சேர்",
    active: "செயலில்",
    expired: "காலாவதியானது",
    productPhoto: "தயாரிப்பு புகைப்படம்",
    productName: "தயாரிப்பு பெயர்",
    quantity: "கிடைக்கும் அளவு",
    organic: "இயற்கை தயாரிப்பு",
    expiryDate: "காலாவதி தேதி",
    
    // Registration
    farmerRegistration: "விவசாயி பதிவு",
    farmerName: "விவசாயி பெயர்",
    phoneNumber: "தொலைபேசி எண்",
    location: "இடம்",
    address: "பண்ணை முகவரி",
    continueBtn: "தொடரவும்",
    
    // AI
    typeMessage: "உங்கள் செய்தியை தட்டச்சு செய்யவும்...",
    
    // Notifications
    noNotifications: "அறிவிப்புகள் இல்லை",
    markAllRead: "அனைத்தையும் படிக்கப்பட்டதாகக் குறி",
    clearAll: "அனைத்தையும் அழி",
  },
  हिंदी: {
    // Common
    home: "होम",
    profile: "प्रोफाइल",
    notifications: "सूचनाएं",
    search: "खोजें",
    back: "वापस",
    cancel: "रद्द करें",
    confirm: "पुष्टि करें",
    submit: "जमा करें",
    save: "सहेजें",
    delete: "हटाएं",
    edit: "संपादित करें",
    
    // Home
    findFresh: "ताज़ा जैविक उत्पाद खोजें",
    nearbyFarms: "पास के जैविक फार्म",
    aiAssistant: "AI सहायक",
    aiHelp: "AI मदद",
    pickYourOwn: "खुद चुनें",
    homeDelivery: "होम डिलीवरी",
    
    // Farm Details
    farmDetails: "फार्म विवरण",
    call: "कॉल करें",
    navigate: "नेविगेट करें",
    report: "रिपोर्ट करें",
    bookVisit: "फार्म विज़िट बुक करें",
    verified: "सत्यापित",
    availableProducts: "उपलब्ध उत्पाद",
    reviewsRatings: "समीक्षा और रेटिंग",
    
    // Product
    myProducts: "मेरे उत्पाद",
    addNew: "नया जोड़ें",
    active: "सक्रिय",
    expired: "समाप्त",
    productPhoto: "उत्पाद फोटो",
    productName: "उत्पाद का नाम",
    quantity: "उपलब्ध मात्रा",
    organic: "जैविक उत्पाद",
    expiryDate: "समाप्ति तिथि",
    
    // Registration
    farmerRegistration: "किसान पंजीकरण",
    farmerName: "किसान का नाम",
    phoneNumber: "फोन नंबर",
    location: "स्थान",
    address: "फार्म पता",
    continueBtn: "जारी रखें",
    
    // AI
    typeMessage: "अपना संदेश टाइप करें...",
    
    // Notifications
    noNotifications: "कोई सूचना नहीं",
    markAllRead: "सभी को पढ़ा हुआ चिह्नित करें",
    clearAll: "सभी साफ़ करें",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("appLanguage") as Language;
    return saved || "English";
  });
  const [isChanging, setIsChanging] = useState(false);

  const setLanguage = (lang: Language) => {
    setIsChanging(true);
    
    // Simulate loading delay
    setTimeout(() => {
      setLanguageState(lang);
      localStorage.setItem("appLanguage", lang);
      setIsChanging(false);
    }, 1000);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isChanging, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
