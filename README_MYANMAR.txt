မင်္ဂလာဖိတ်စာ Website ကို Python ဖြင့် Online တင်ရန်

၁။ Project ကို ZIP ဖြည်ပါ။
   wedding_invitation_python/
      app.py
      requirements.txt
      Procfile
      runtime.txt
      site/
         index.html
         style.css
         script.js
         bgm.mp3, bgm1.mp3
         Win.TTF, Win(1).TTF
         image/

၂။ ကွန်ပျူတာတွင် Python 3.12 တင်ထားပါ။

၃။ VS Code Terminal တွင် Project folder ထဲဝင်ပြီး အောက်ပါ command များကို run ပါ။
   python -m venv .venv
   .venv\Scripts\activate
   python -m pip install -r requirements.txt
   python app.py

၄။ Browser တွင် http://127.0.0.1:5000 ကိုဖွင့်ပါ။
   Health စစ်ရန် http://127.0.0.1:5000/health ကိုဖွင့်ပါ။

၅။ GitHub သို့တင်ရန်
   - GitHub တွင် repository အသစ်တစ်ခုဖန်တီးပါ။
   - Project folder အတွင်း Git ကို initialize လုပ်ပြီး files အားလုံး commit/push လုပ်ပါ။
   - GitHub repository ကို Public ထားရန် အကြံပြုသည်။
   - MP3 နှင့် ဓာတ်ပုံများပါဝင်သောကြောင့် GitHub file size limit ကိုစစ်ပါ။

၆။ Render ဖြင့် Online တင်ရန်
   - https://render.com တွင် account ဖွင့်ပါ။
   - New + > Web Service ကိုရွေးပါ။
   - GitHub repository ကိုချိတ်ပါ။
   - Runtime: Python
   - Build Command: pip install -r requirements.txt
   - Start Command: gunicorn app:app
   - Deploy လုပ်ပါ။
   - Deploy ပြီးလျှင် Render ပေးသော https://....onrender.com URL ကိုဖွင့်စစ်ပါ။
   - Free plan တွင် အချိန်ကြာမသုံးလျှင် service အိပ်သွားနိုင်ပြီး ပထမဆုံးဖွင့်ချိန် နှေးနိုင်သည်။

၇။ QR Code
   - Online URL အတည်ပြုပြီးမှ QR code ထုတ်ပါ။
   - QR code ကို scan လုပ်သည့်အခါ website URL သို့ တိုက်ရိုက်ဝင်မည်။
   - URL ပြောင်းသွားလျှင် QR code အသစ်ထုတ်ရမည်။

မှတ်ချက်များ
- Website ၏ မြင်ရသောအပိုင်းများကို HTML/CSS/JavaScript က ဆောင်ရွက်နေဆဲဖြစ်သည်။
  Python/Flask သည် website files များကို Browser ထံပို့ပေးသော server ဖြစ်သည်။
  HTML/CSS/JavaScript ကို Python တစ်ခုတည်းအဖြစ် တိုက်ရိုက်ပြောင်းလဲ၍မရပါ။
- လက်ရှိ HTML ထဲရှိ အမည်များနှင့် ဖိတ်စာအချက်အလက်များကို မပြောင်းထားပါ။
- လက်ရှိ archive ထဲတွင် photo (1) မှ photo (8) အထိသာရှိသည်။
  photo (9) မှ photo (14) အထိ ထပ်ထည့်လိုပါက image folder ထဲထည့်ပြီး
  index.html ၏ slider ထဲတွင်လည်း ထည့်ရန်လိုသည်။
- လက်ရှိ index.html ထဲတွင် Google Maps iframe နှင့် Maps link ပါပြီးသားဖြစ်သည်။
- Browser များက အသံကို အလိုအလျောက်မဖွင့်ခွင့်မပြုနိုင်ပါ။ အသုံးပြုသူက
  စာမျက်နှာကို တစ်ချက်နှိပ်ပြီးမှ သီချင်းဖွင့်နိုင်မည်။
