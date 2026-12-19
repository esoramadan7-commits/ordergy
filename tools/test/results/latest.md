# نتيجة الاختبارات

الوقت: 2026-12-19T20:38:24.062Z · المدة: 9 ث · ناجح 2/2

## ✅ messages: X in a chat opened from the messages list goes back to the list (one step); X in the list exits
- ✅ chat open, list closed
- ✅ X in chat -> back to messages list
- ✅ X in the list exits completely
- ✅ chat opened directly (not from list): X just closes

## ✅ chat: opens once, shows messages; sender avatars + customer order card
- ✅ messages rendered (2)
- ✅ peer name header
- ✅ chatList requests <= 2 in first 2.5s (1)
- ✅ chatPeerInfo requests <= 2 (1)
- ✅ per-message sender avatars (2)
- ✅ top-of-chat link: كلّم العميل اللي هيستلم الأوردر‹
- ✅ header: no "رسائل العميل" button, order card on top (opens details)
- ✅ customer chat shows order card
- ✅ customer not on app -> whatsapp + call buttons: العميل مش موجود على التطبيقلسه ما ردّش في الشات. كلّمه على الواتساب أو الفون.واتساباتصال|h

