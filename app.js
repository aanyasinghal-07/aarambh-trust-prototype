const state = { step: 1, language: "English", fontSize: 16, mode: "", guide: "Read", contactsChecked: false, emergency: [], audioPaused: false };
const app = document.querySelector('#app');
const stepLabel = document.querySelector('#stepLabel');
const progressCount = document.querySelector('#progressCount');
const progressFill = document.querySelector('#progressFill');
const toast = document.querySelector('#toast');
const indianLanguages = [
  ['English', 'English'], ['অসমীয়া', 'Assamese'], ['বাংলা', 'Bengali'], ['बड़ो', 'Bodo'], ['डोगरी', 'Dogri'],
  ['ગુજરાતી', 'Gujarati'], ['हिंदी', 'Hindi'], ['ಕನ್ನಡ', 'Kannada'], ['कोंकणी', 'Konkani'], ['मैथिली', 'Maithili'],
  ['മലയാളം', 'Malayalam'], ['मराठी', 'Marathi'], ['मैतेई', 'Manipuri'], ['नेपाली', 'Nepali'], ['ଓଡ଼ିଆ', 'Odia'],
  ['ਪੰਜਾਬੀ', 'Punjabi'], ['संस्कृतम्', 'Sanskrit'], ['ᱥᱟᱱᱛᱟᱲᱤ', 'Santali'], ['سنڌي', 'Sindhi'], ['தமிழ்', 'Tamil'],
  ['తెలుగు', 'Telugu'], ['اردو', 'Urdu']
];
const translationCodes = { 'অসমীয়া':'as', 'বাংলা':'bn', 'बड़ो':'brx', 'डोगरी':'doi', 'ગુજરાતી':'gu', 'हिंदी':'hi', 'ಕನ್ನಡ':'kn', 'कोंकणी':'kok', 'मैथिली':'mai', 'മലയാളം':'ml', 'मराठी':'mr', 'मैतेई':'mni-Mtei', 'नेपाली':'ne', 'ଓଡ଼ିଆ':'or', 'ਪੰਜਾਬੀ':'pa', 'संस्कृतम्':'sa', 'ᱥᱟᱱᱛᱟᱲᱤ':'sat', 'سنڌي':'sd', 'தமிழ்':'ta', 'తెలుగు':'te', 'اردو':'ur' };
const speechCodes = { English:'en-IN', ...translationCodes };
let translationReady = false;
window.googleTranslateElementInit = () => {
  translationReady = true;
  new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'googleTranslateElement');
  applyTranslationFallback();
};
function applyTranslationFallback(attempt = 0) {
  const code = translationCodes[state.language] || 'en';
  if (!translationReady) return;
  const chooser = document.querySelector('.goog-te-combo');
  if (!chooser) { if (attempt < 8) setTimeout(() => applyTranslationFallback(attempt + 1), 250); return; }
  if (chooser.value === code) return;
  chooser.value = code;
  chooser.dispatchEvent(new Event('change'));
}
function loadTranslationFallback() {
  const script = document.createElement('script');
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.async = true;
  document.head.appendChild(script);
}

function languagePicker() {
  return `<div class="language-search"><label for="languageSearch">🔎 Search for your language</label><input id="languageSearch" class="input" type="search" placeholder="Type a language name" autocomplete="off"></div><div class="choice-grid language-grid" id="languageList">${indianLanguages.map(([native,name]) => `<button class="choice-card lang-card ${state.language===native?'selected':''}" data-language="${native}" data-language-name="${name}"><span class="lang-native">${native}</span><small>${name}</small></button>`).join('')}</div><p class="search-empty" id="searchEmpty" hidden>No matching language found. Try a different spelling.</p>`;
}

const localized = {
  'हिंदी': { code:'hi', pause:'⏸ रुकें और बाद में लौटें', help:'💬 मदद चाहिए?', next:'आगे बढ़ें', back:'← पीछे जाएँ', skip:'अभी छोड़ें', finish:'सुरक्षित रूप से पूरा करें', steps:['स्वागत','आपकी पसंद','विश्वास जाँच','हमारी मदद','सुरक्षा सर्कल'], pages:[['सुरक्षित शुरुआत, आपकी गति से','वह भाषा चुनें जिसमें आप सहज हों।','आरंभ में हर बात आसान, रोज़मर्रा के शब्दों में समझाई जाएगी। आप इसे कभी भी बदल सकते हैं।'],['आपकी गति, आपकी पसंद','आप किस तरह मार्गदर्शन चाहते हैं?','इसमें कोई सही या गलत जवाब नहीं है। हम ऐप को आपके आज के आत्मविश्वास के अनुसार बनाएँगे।'],['थोड़ा भरोसा','क्या आप उन लोगों को देखना चाहेंगे जिन्हें आप जानते हैं और जो पहले से आरंभ का उपयोग करते हैं?','आपकी अनुमति से, हम आपके संपर्कों में आरंभ के मौजूदा उपयोगकर्ता सुरक्षित तरीके से देखते हैं। आपके संपर्क निजी रहते हैं और कभी साझा नहीं होते।'],['मदद, आपके तरीके से','आप चीज़ों को कैसे समझना चाहेंगे?','कोई भी जानकारी माँगने से पहले, हम बताएँगे कि उसकी आवश्यकता क्यों है। अपनी पसंद का तरीका चुनें।'],['आपका सुरक्षा सर्कल','अगर आपको तुरंत मदद चाहिए तो हम किसे संपर्क करें?','जिन पर भरोसा हो उन्हें चुनें। हम उन्हें केवल गंभीर सुरक्षा अलर्ट या आपकी आपातकालीन मदद की माँग पर सूचित करेंगे।'],['सब तैयार है','आरंभ में आपका स्वागत है!','अब आप सुरक्षा साधनों और हमेशा उपलब्ध मदद के साथ आगे बढ़ सकते हैं।']] },
  'தமிழ்': { code:'ta', pause:'⏸ நிறுத்தி பின்னர் திரும்புக', help:'💬 உதவி வேண்டுமா?', next:'தொடரவும்', back:'← பின்செல்', skip:'இப்போது தவிர்', finish:'பாதுகாப்பாக முடிக்கவும்', steps:['வரவேற்பு','உங்கள் விருப்பம்','நம்பிக்கை சோதனை','எங்கள் உதவி','பாதுகாப்பு வட்டம்'], pages:[['பாதுகாப்பான தொடக்கம், உங்கள் வேகத்தில்','உங்களுக்கு வசதியான மொழியைத் தேர்ந்தெடுக்கவும்.','ஆரம்பத்தில் அனைத்தும் எளிய, அன்றாட மொழியில் விளக்கப்படும். இதை எப்போது வேண்டுமானாலும் மாற்றலாம்.'],['உங்கள் வேகம், உங்கள் தேர்வு','நாங்கள் உங்களுக்கு எவ்வாறு வழிகாட்ட வேண்டும்?','சரியான அல்லது தவறான பதில் இல்லை. இன்று நீங்கள் எவ்வளவு நம்பிக்கையுடன் இருக்கிறீர்கள் என்பதற்கு ஏற்ப அமைப்போம்.'],['சிறு நம்பிக்கை','ஏற்கனவே ஆரம்பத்தைப் பயன்படுத்தும் உங்களுக்குத் தெரிந்தவர்களைப் பார்க்க விரும்புகிறீர்களா?','உங்கள் அனுமதியுடன், உங்கள் தொடர்புகளில் உள்ள ஆரம்பம் பயனர்களை பாதுகாப்பாகச் சரிபார்க்கிறோம். தொடர்புகள் தனிப்பட்டவை; பகிரப்படாது.'],['உங்கள் வழியில் உதவி','விஷயங்களை எவ்வாறு விளக்க விரும்புகிறீர்கள்?','தகவல் கேட்பதற்கு முன், அது ஏன் தேவை என்பதை விளக்குவோம். உங்களுக்கு எளிதான வடிவத்தைத் தேர்ந்தெடுக்கவும்.'],['உங்கள் பாதுகாப்பு வட்டம்','உடனடி உதவி தேவைப்பட்டால் யாரைத் தொடர்புகொள்வோம்?','நம்பிக்கையானவர்களைத் தேர்ந்தெடுக்கவும். கடுமையான பாதுகாப்பு எச்சரிக்கை அல்லது நீங்கள் அவசர உதவி கேட்டால் மட்டுமே அவர்களுக்குத் தெரிவிப்போம்.'],['அனைத்தும் தயாராக உள்ளது','ஆரம்பத்திற்கு வரவேற்கிறோம்!','பாதுகாப்புக் கருவிகள் மற்றும் எப்போதும் அருகில் உள்ள உதவியுடன் நீங்கள் தயாராக உள்ளீர்கள்.']] },
  'বাংলা': { code:'bn', pause:'⏸ থামুন এবং পরে ফিরুন', help:'💬 সাহায্য লাগবে?', next:'চালিয়ে যান', back:'← ফিরে যান', skip:'এখন এড়িয়ে যান', finish:'নিরাপদে শেষ করুন', steps:['স্বাগতম','আপনার পছন্দ','বিশ্বাস পরীক্ষা','আমাদের সাহায্য','নিরাপত্তা বৃত্ত'], pages:[['নিরাপদ শুরু, আপনার গতিতে','যে ভাষায় আপনি সবচেয়ে স্বাচ্ছন্দ্য বোধ করেন, সেটি বেছে নিন।','আরম্ভে সবকিছু সহজ, দৈনন্দিন ভাষায় ব্যাখ্যা করা হবে। আপনি যেকোনো সময় এটি বদলাতে পারেন।'],['আপনার গতি, আপনার পছন্দ','আপনি কীভাবে আমাদের নির্দেশনা পেতে চান?','এখানে সঠিক বা ভুল উত্তর নেই। আজ আপনি যতটা আত্মবিশ্বাসী বোধ করছেন, আমরা সেই অনুযায়ী অ্যাপ সাজাব।'],['একটু আশ্বস্ত হোন','আপনি কি এমন পরিচিত মানুষদের দেখতে চান যারা ইতিমধ্যেই আরম্ভ ব্যবহার করেন?','আপনার অনুমতিতে আমরা আপনার পরিচিতিতে থাকা আরম্ভ ব্যবহারকারীদের নিরাপদে খুঁজি। আপনার পরিচিতি ব্যক্তিগত থাকে এবং কখনও শেয়ার করা হয় না।'],['আপনার মতো সাহায্য','আপনি কীভাবে বিষয়গুলো বুঝতে চান?','কোনো তথ্য চাওয়ার আগে আমরা বলব কেন তা দরকার। আপনার জন্য সহজ ফরম্যাটটি বেছে নিন।'],['আপনার নিরাপত্তা বৃত্ত','জরুরি সাহায্য লাগলে আমরা কার সঙ্গে যোগাযোগ করব?','যাদের বিশ্বাস করেন তাদের বেছে নিন। গুরুতর নিরাপত্তা সতর্কতা বা আপনি জরুরি সাহায্য চাইলে তবেই আমরা জানাব।'],['সব প্রস্তুত','আরম্ভে স্বাগতম!','নিরাপত্তা সরঞ্জাম এবং সব সময় পাশে থাকা সাহায্য নিয়ে আপনি এখন এগিয়ে যেতে প্রস্তুত।']] }
};

const fontCopy = {
  English: ['Text that feels right for you', 'What text size is easiest for you to read?', 'Choose a size that feels comfortable. You can change it anytime in Settings.', 'Standard', 'Large', 'Extra large'],
  'हिंदी': ['आपके लिए सही टेक्स्ट', 'आपके लिए कौन सा टेक्स्ट आकार पढ़ना आसान है?', 'वह आकार चुनें जो आरामदायक लगे। आप इसे सेटिंग्स में कभी भी बदल सकते हैं।', 'सामान्य', 'बड़ा', 'बहुत बड़ा'],
  'தமிழ்': ['உங்களுக்கு ஏற்ற எழுத்து', 'எந்த எழுத்து அளவைப் படிக்க எளிதாக உள்ளது?', 'வசதியான அளவைத் தேர்ந்தெடுக்கவும். அமைப்புகளில் எப்போது வேண்டுமானாலும் மாற்றலாம்.', 'சாதாரணம்', 'பெரியது', 'மிகப் பெரியது'],
  'বাংলা': ['আপনার জন্য সঠিক লেখা', 'কোন লেখার আকারটি পড়তে সবচেয়ে সহজ?', 'যে আকারটি আরামদায়ক মনে হয় সেটি বেছে নিন। সেটিংসে যেকোনো সময় বদলাতে পারবেন।', 'সাধারণ', 'বড়', 'খুব বড়']
};
function fontText() { return fontCopy[state.language] || fontCopy.English; }

const content = {
  1: () => `<p class="eyebrow">A safe start, at your pace</p><h1>Choose the language that feels most comfortable.</h1><p class="intro">Everything in Aarambh can be explained in clear, everyday words. You can change this whenever you want.</p>${languagePicker()}<div class="why-box"><span>🌐</span><div>Search from the 22 constitutionally recognised Indian languages. We will always show things in the language you choose when it is available.</div></div><div class="actions end"><button class="primary" data-next>Continue</button></div>`,
  1.5: () => { const a = fontText(); return `<p class="eyebrow">${a[0]}</p><h1>${a[1]}</h1><p class="intro">${a[2]}</p><div class="font-options"><button class="font-option ${state.fontSize===16?'selected':''}" data-font="16"><strong class="font-sample standard">Aa</strong><span>${a[3]}</span><small>16 px</small></button><button class="font-option ${state.fontSize===18?'selected':''}" data-font="18"><strong class="font-sample large">Aa</strong><span>${a[4]}</span><small>18 px</small></button><button class="font-option ${state.fontSize===20?'selected':''}" data-font="20"><strong class="font-sample xlarge">Aa</strong><span>${a[5]}</span><small>20 px</small></button></div><div class="why-box"><span>👁️</span><div>Choose the size that feels easiest on your eyes. There is no wrong choice.</div></div><div class="actions"><button class="back" data-back>← Back</button><button class="primary" data-next>Continue</button></div>`; },
  2: () => `<p class="eyebrow">Your pace, your choice</p><h1>How would you like us to guide you?</h1><p class="intro">There is no right answer. We’ll shape the app around how confident you feel today.</p><div class="choice-grid"><button class="choice-card large-option ${state.mode === 'Beginner' ? 'selected':''}" data-mode="Beginner"><span class="icon">🌱</span><strong>Beginner mode</strong><small>Large buttons, simple explanations and help at every step.</small></button><button class="choice-card large-option ${state.mode === 'Advanced' ? 'selected':''}" data-mode="Advanced"><span class="icon">⚡</span><strong>Advanced mode</strong><small>Quick setup with help available whenever you need it.</small></button></div><div class="why-box"><span>↔️</span><div>You can switch modes, replay explanations, or go back at any time. Nothing is final.</div></div><div class="actions"><button class="back" data-back>← Back</button><button class="primary" data-next ${!state.mode ? 'disabled':''}>Continue</button></div>`,
  3: () => `<p class="eyebrow">A little reassurance</p><h1>Would you like to see people you know who already use Aarambh?</h1><p class="intro">With your permission, we securely check your contacts for existing Aarambh users. Your contacts stay private and are never shared.</p><div class="contact-check"><div><strong>🔒 Private contact check</strong><small>Only names matching existing users are shown to you.</small></div><div class="trust-ring">${state.contactsChecked ? '3 found' : 'Safe'}</div></div><label class="consent"><input id="consent" type="checkbox" ${state.contactsChecked ? 'checked':''}><span>I give permission to privately check my contacts. I understand I can skip this.</span></label>${state.contactsChecked ? `<div class="registered"><span class="avatar">RM</span><div><strong>Riya Mehta</strong><p>Has been with Aarambh for 8 months</p></div><span class="badge">Verified</span></div><div class="registered"><span class="avatar">AK</span><div><strong>Arun Kumar</strong><p>Uses Aarambh regularly</p></div><span class="badge">Verified</span></div><div class="registered"><span class="avatar">SP</span><div><strong>Seema Patel</strong><p>Has been with Aarambh for 1 year</p></div><span class="badge">Verified</span></div>`:''}<div class="actions"><button class="back" data-back>← Back</button><button class="primary" id="trustNext">${state.contactsChecked ? 'Continue' : 'Skip for now'}</button></div>`,
  4: () => `<p class="eyebrow">Help, your way</p><h1>Choose how you’d like things explained.</h1><p class="intro">Before we ask for any information, we’ll explain why it is needed. Pick a format you find easiest to follow.</p><div class="guide-choice">${['Read','Listen','Watch'].map(x=>`<button data-guide-choice="${x}" class="${state.guide===x?'selected':''}">${x==='Read'?'📖':x==='Listen'?'🎧':'▶️'} ${x}</button>`).join('')}</div><div class="explainer"><h3>${state.guide === 'Listen' ? '🎧 Listen: What is an OTP?' : state.guide === 'Watch' ? '▶ Watch: Keeping your OTP safe' : '📖 What is an OTP?'}</h3><p>An OTP is a one-time password sent only to you. Never share it with anyone, even if they say they are from a bank or Aarambh.</p>${state.guide==='Listen'?`<div class="audio-controls"><span>${state.audioPaused?'⏸ Audio paused':'🔊 Playing explanation'}</span><button type="button" data-toggle-audio>${state.audioPaused?'▶ Resume audio':'⏸ Pause audio'}</button></div>`:''}</div>${state.guide==='Watch'?'<div class="watch-card"><span class="play">▶</span><div><strong>30-second safety guide</strong><small>How to spot a suspicious request</small></div></div>':''}<div class="why-box" style="margin-top:18px"><span>💬</span><div>Our help button stays with you on every page. Tap it anytime if you feel stuck.</div></div><div class="actions"><button class="back" data-back>← Back</button><button class="primary" data-next>Continue</button></div>`,
  5: () => `<p class="eyebrow">Your safety circle</p><h1>Who should we contact if you need urgent help?</h1><p class="intro">Choose people you trust. We’ll notify them only if a serious security alert is triggered or you ask for emergency help.</p><label class="form-label" for="phone">Your mobile number</label><input class="input" id="phone" type="tel" placeholder="e.g. +91 98765 43210"><div class="contact-list"><label class="contact-row"><input type="checkbox" value="Riya Mehta"><span class="avatar">RM</span><strong>Riya Mehta</strong><span>Sister</span></label><label class="contact-row"><input type="checkbox" value="Arun Kumar"><span class="avatar">AK</span><strong>Arun Kumar</strong><span>Friend</span></label><label class="contact-row"><input type="checkbox" value="Seema Patel"><span class="avatar">SP</span><strong>Seema Patel</strong><span>Parent</span></label></div><div class="why-box"><span>🚨</span><div>You remain in control. You can add, remove or change these contacts in Settings anytime.</div></div><div class="actions"><button class="back" data-back>← Back</button><button class="primary" data-finish>Finish safely</button></div>`,
  6: () => `<div class="success"><div class="hero-emoji">🎉🛡️</div><p class="eyebrow">You’re all set</p><h1>Welcome to Aarambh!</h1><p class="intro">You’re ready to explore with safety tools and help always close by.</p><div class="summary"><div><span>Language</span><strong>${state.language}</strong></div><div><span>Guidance</span><strong>${state.mode} mode</strong></div><div><span>Learning style</span><strong>${state.guide}</strong></div><div><span>Safety circle</span><strong>${state.emergency.length || 'No'} contact${state.emergency.length===1?'':'s'}</strong></div></div><button class="primary" data-restart>Explore Aarambh →</button></div>`
};

function applyLanguage() {
  const l = localized[state.language];
  if (!l) {
    document.documentElement.lang = 'en';
    document.querySelector('#pauseButton').textContent = '⏸ Pause & return later';
    document.querySelector('#helpButton').innerHTML = '💬 <span>Need help?</span>';
    applyTranslationFallback();
    return;
  }
  document.documentElement.lang = l.code;
  const p = l.pages[state.step - 1];
  if (p) { const eye = app.querySelector('.eyebrow'), h1 = app.querySelector('h1'), intro = app.querySelector('.intro'); if (eye) eye.textContent = p[0]; if (h1) h1.textContent = p[1]; if (intro) intro.textContent = p[2]; }
  document.querySelector('#pauseButton').textContent = l.pause;
  document.querySelector('#helpButton').innerHTML = l.help;
  app.querySelectorAll('[data-next]').forEach(b => b.textContent = l.next);
  app.querySelectorAll('[data-back]').forEach(b => b.textContent = l.back);
  const trust = app.querySelector('#trustNext'); if (trust && !state.contactsChecked) trust.textContent = l.skip;
  const finish = app.querySelector('[data-finish]'); if (finish) finish.textContent = l.finish;
}
function render() { app.innerHTML = content[state.step](); document.documentElement.style.fontSize = `${state.fontSize}px`; const position = state.step === 1 ? 1 : state.step === 1.5 ? 2 : state.step === 6 ? 6 : state.step + 1; const completed = state.step === 6 ? 6 : position; const l = localized[state.language]; const englishSteps = ['Welcome','Text size','Your preference','Trust check','How we help','Safety circle']; const localSteps = l ? [l.steps[0], 'Text size', ...l.steps.slice(1)] : englishSteps; stepLabel.textContent = state.step === 6 ? (l ? '✓' : 'Complete') : localSteps[position-1]; progressCount.textContent = state.step === 6 ? (l ? '✓' : 'All set!') : `Step ${position} of 6`; progressFill.style.width = `${(completed/6)*100}%`; applyLanguage(); }
function stopAudio() { state.audioPaused = false; if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }
function speakCurrentGuide() {
  if (!('speechSynthesis' in window)) { notify('Audio guidance is not supported in this browser.'); return; }
  const message = app.querySelector('.explainer p')?.textContent;
  if (!message) return;
  stopAudio();
  state.audioPaused = false;
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = speechCodes[state.language] || 'en-IN';
  utterance.rate = 0.9;
  const matchingVoice = speechSynthesis.getVoices().find(voice => voice.lang.toLowerCase().startsWith(utterance.lang.split('-')[0].toLowerCase()));
  if (matchingVoice) utterance.voice = matchingVoice;
  speechSynthesis.speak(utterance);
}
function go(step) { stopAudio(); state.step = step; render(); window.scrollTo({top:0, behavior:'smooth'}); }
function notify(message) { toast.textContent = message; toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'), 2700); }

app.addEventListener('click', e => { const lang=e.target.closest('[data-language]'); const mode=e.target.closest('[data-mode]'); const guide=e.target.closest('[data-guide-choice]'); const font=e.target.closest('[data-font]'); if(lang){state.language=lang.dataset.language; render()} if(mode){state.mode=mode.dataset.mode;render()} if(guide){state.guide=guide.dataset.guideChoice; render(); if(state.guide==='Listen') speakCurrentGuide(); else stopAudio();} if(font){state.fontSize=Number(font.dataset.font);render()} if(e.target.closest('[data-toggle-audio]')) { if (!('speechSynthesis' in window)) return; if (speechSynthesis.paused) { speechSynthesis.resume(); state.audioPaused = false; } else { speechSynthesis.pause(); state.audioPaused = true; } render(); } if(e.target.closest('[data-next]')) { if(state.step===1) go(1.5); else if(state.step===1.5) go(2); else go(Math.min(5,state.step+1)); } if(e.target.closest('[data-back]')) { if(state.step===1.5) go(1); else if(state.step===2) go(1.5); else go(Math.max(1,state.step-1)); } if(e.target.closest('#trustNext')) go(4); if(e.target.closest('[data-finish]')) { state.emergency=[...app.querySelectorAll('.contact-row input:checked')].map(x=>x.value); go(6); } if(e.target.closest('[data-restart]')) notify('Your Aarambh home is ready — prototype complete!'); });
app.addEventListener('change', e => { if(e.target.id==='consent'){state.contactsChecked=e.target.checked;render()} });
app.addEventListener('input', e => { if (e.target.id !== 'languageSearch') return; const query = e.target.value.trim().toLocaleLowerCase(); let visible = 0; app.querySelectorAll('[data-language]').forEach(button => { const matches = button.dataset.language.toLocaleLowerCase().includes(query) || button.dataset.languageName.toLocaleLowerCase().includes(query); button.hidden = !matches; if (matches) visible++; }); app.querySelector('#searchEmpty').hidden = visible !== 0; });
document.querySelector('#pauseButton').addEventListener('click',()=>notify('Your progress is saved. You can safely return anytime.'));
document.querySelector('#helpButton').addEventListener('click',()=>{const p=document.querySelector('#helpPanel');p.hidden=!p.hidden;document.querySelector('#helpButton').setAttribute('aria-expanded',String(!p.hidden))});
document.querySelector('#helpPanel').addEventListener('click',e=>{const b=e.target.closest('[data-guide]');if(b){state.guide=b.dataset.guide[0].toUpperCase()+b.dataset.guide.slice(1);notify(`${state.guide} guidance selected. I’ll keep it simple.`);}});
render();
loadTranslationFallback();
