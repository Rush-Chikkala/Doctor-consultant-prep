# Play Store Submission Checklist

## ✅ COMPLETED (Already Done)
- [x] App configuration updated
- [x] Version code added (versionCode: 1)
- [x] Permissions declared
- [x] Android package name set
- [x] Icons configured
- [x] EAS Build config created

---

## ⚠️ REQUIRED ACTIONS BEFORE SUBMISSION

### 1. **CREATE PRIVACY POLICY (CRITICAL)**
**Required because your app:**
- Collects personal health information (symptoms, patient data)
- Uses authentication (email/password)
- Stores data in Supabase database

**Steps:**
1. Use a privacy policy generator:
   - https://www.privacypolicies.com/
   - https://app-privacy-policy-generator.nisrulz.com/
   
2. Include these sections:
   - Data collected: Name, age, gender, symptoms, medical reports
   - How data is used: Consultation preparation
   - Data storage: Supabase (mention location)
   - User rights: Data deletion, access
   - Third-party services: Supabase
   
3. Host it online (GitHub Pages, your website, or privacy policy hosting service)

4. Add the URL to app.json:
   ```json
   "android": {
     "privacyPolicy": "https://yourwebsite.com/privacy-policy"
   }
   ```

---

### 2. **INSTALL EAS CLI & BUILD APP**

```powershell
# Install EAS CLI globally
npm install -g eas-cli

# Login to Expo account (create one at expo.dev if needed)
eas login

# Configure the project
eas build:configure

# Build for Android (Production - AAB for Play Store)
eas build --platform android --profile production

# This will:
# - Upload your code to Expo servers
# - Build an Android App Bundle (.aab)
# - Provide download link when complete (15-20 minutes)
```

---

### 3. **CREATE GOOGLE PLAY DEVELOPER ACCOUNT**

**Cost:** $25 one-time registration fee

**Steps:**
1. Go to https://play.google.com/console/signup
2. Pay $25 registration fee (credit card)
3. Complete developer profile
4. Accept agreements

**⏱️ Approval Time:** Can take 24-48 hours

---

### 4. **PREPARE STORE LISTING ASSETS**

Create these assets (required by Play Store):

#### **Screenshots** (Required)
- **Minimum:** 2 screenshots
- **Format:** PNG or JPG
- **Dimensions:** 
  - Phone: 1080x1920 to 1080x2340 (16:9 to 9:19.5)
  - Tablet (optional): 1200x1920+
  
**📸 How to get them:**
1. Run app in Expo Go
2. Navigate to key screens:
   - Welcome screen
   - Symptoms entry screen
   - Consultation summary
3. Take screenshots on your phone
4. Transfer to computer

#### **App Icon** (Already have it!)
- ✅ 512x512 PNG (high-res version)
- Check: ./assets/icon.png should be 512x512

#### **Feature Graphic** (Required)
- **Size:** 1024x500 pixels
- **Format:** PNG or JPG
- **Content:** App name + tagline + visual
- Create using Canva or Figma

#### **App Description**
```
Short description (80 chars max):
Prepare for doctor visits with AI-powered consultation summaries

Full description (4000 chars max):
ConsultPrep AI helps you prepare for doctor consultations efficiently. 

KEY FEATURES:
✅ Record symptoms and medical history
✅ AI-powered follow-up questions
✅ Upload medical reports
✅ Generate doctor-ready summaries
✅ Get specialist suggestions (guidance only)
✅ Share summaries with your doctor

HOW IT WORKS:
1. Create your patient profile
2. Describe your symptoms
3. Answer AI follow-up questions
4. Upload any medical reports (optional)
5. Get a comprehensive summary
6. Share with your doctor

Perfect for:
- Busy professionals who forget details during consultations
- Elderly patients managing multiple conditions
- Parents tracking children's health
- Anyone wanting organized medical visits

Note: This app provides guidance and summary preparation only. It is not a substitute for professional medical advice, diagnosis, or treatment.
```

---

### 5. **CONFIGURE APP SIGNING**

Expo handles this automatically with EAS Build! ✅

When you run `eas build`, Expo:
- Generates a keystore
- Signs your app
- Stores credentials securely

**No manual action needed!**

---

### 6. **TEST THE BUILD**

```powershell
# After production build completes:
# 1. Download the .aab file from EAS dashboard
# 2. Test it using Internal Testing track (Play Store)
#    OR
# 3. Build APK for local testing:

eas build --platform android --profile preview

# Install APK on your device:
# - Download from EAS
# - Transfer to phone
# - Install and test
```

---

### 7. **SUBMIT TO PLAY STORE**

#### **Option A: Manual Upload**
1. Go to Google Play Console
2. Create new app
3. Fill store listing (screenshots, description, icon)
4. Upload .aab file (from EAS build)
5. Complete content rating questionnaire
6. Set up pricing (Free)
7. Submit for review

#### **Option B: Automated (Using EAS Submit)**
```powershell
# After setting up service account in Play Console
eas submit --platform android --profile production
```

---

## 📋 ADDITIONAL REQUIREMENTS

### **Content Rating**
Complete this in Play Console after creating app:
- Select "Apps & Games"
- Answer questionnaire about app content
- Your app will likely be rated "Everyone" or "Teen"

### **Target Audience**
- Age range: 18+ (health/medical app)
- Not for children

### **Data Safety Form** (in Play Console)
Declare what data you collect:
- ✅ Personal info (name, email)
- ✅ Health info (symptoms, medical reports)
- ✅ Files/docs (uploaded reports)

### **App Category**
- Primary: **Medical**
- Tags: Health, Medical, Consultation, AI

---

## 🚀 SUBMISSION TIMELINE

| Step | Time |
|------|------|
| Privacy policy creation | 1-2 hours |
| Google Play registration | 24-48 hours (approval) |
| EAS build | 15-20 minutes |
| Store assets creation | 2-4 hours |
| Play Console setup | 1-2 hours |
| Google review | 3-7 days (first submission) |
| **TOTAL** | **~1 week** |

---

## ⚡ QUICK START (What to Do NOW)

1. **Create Expo account:** https://expo.dev/signup
2. **Create privacy policy:** Use generator + host it
3. **Register Google Play account:** https://play.google.com/console/signup
4. **Take screenshots:** Run app and capture screens
5. **Update app.json** with privacy policy URL
6. **Run first build:**
   ```powershell
   npm install -g eas-cli
   eas login
   eas build --platform android --profile production
   ```

---

## 🆘 COMMON ISSUES

### Issue: "You need a privacy policy"
**Solution:** Create one using generator, host on GitHub Pages (free), add URL to app.json

### Issue: "Build failed"
**Solution:** Check you have all dependencies in package.json, run `npm install` first

### Issue: "App rejected - incomplete store listing"
**Solution:** Ensure you have:
- 2+ screenshots
- Feature graphic (1024x500)
- Complete description
- Content rating completed
- Data safety form filled

---

## 📞 NEED HELP?

- **EAS Build Docs:** https://docs.expo.dev/build/introduction/
- **Play Store Guidelines:** https://support.google.com/googleplay/android-developer
- **Privacy Policy Generator:** https://www.privacypolicies.com/
- **Expo Forums:** https://forums.expo.dev/

---

**Last Updated:** Based on your current configuration
**Next Review:** After privacy policy is added
