# حصر حساب المندوب (قبل إعادة التصميم)
تاريخ الحصر: 2026-12-17. الفرع: courier-redesign. النسخة الاحتياطية: فرع backup-before-courier-redesign.

## الأرقام
- CourierJs.html: 765 KB، 81 بلوك سكريبت، 11 بلوك ستايل.
- Courier.html: 79 KB. CourierCss.html: 220 KB (طبقات !important متراكمة).
- 54 دالة سيرفر بيستدعيها المندوب، و72 معالج onclick.

## الصفحات (التبويبات)
الرئيسية (home) | رحلاتي (trips: نشطة / محتاج إجراء / مكتملة + العروض المتاحة) | المحفظة (earnings) | المسابقات (rank) | حسابي (account)

## النوافذ والتدفقات (من الـ onclick)
قبول الرحلة، رفض، استلام من التاجر، وصول للعميل، تسليم كلي/جزئي، فشل التسليم، مرتجع (تسليم/نقل لمندوب تاني/تأكيد استلام)، مسار الرحلة، تقييم، شكوى (جديدة/تاريخ)، نزاع، مستندات وتحديث ملف، مركبة، شحن رصيد وإثبات تحويل، تسوية استلام وإثبات، إحالة (مشاركة/دفع)، لغة، شروط، تسجيل خروج، رسايل، إشعارات، الموقع/التوفر ووضع الشغل.

## دوال السيرفر المستخدمة (لازم تفضل شغالة كلها)
- chatList
- chatPeerInfo
- courierAcceptReturnTransfer
- courierAcceptTrip
- courierAcknowledgeDocumentWarning
- courierArrivedAtDoor
- courierCancelReturnTransfer
- courierChoosePickupSettlement
- courierCommitReturnTransfer
- courierConfirmReturnHandoff
- courierConfirmTransferCash
- courierGetAvailableOrders
- courierGetComplaintHistory
- courierGetEarnings
- courierGetOrderSenderPhoto
- courierGetPickupSettlement
- courierGetTrips
- courierGetVehiclePhoto
- courierLaunchOffer
- courierLeaderboard
- courierLeavePickup
- courierMarkArrived
- courierNotifMarkRead
- courierOfferReturnTransfer
- courierOpenData
- courierOpenDispute
- courierOpenExtras
- courierOutcomeFailedDelivery
- courierPartialDeliver
- courierPartialReturnHandoff
- courierPinInfo
- courierPingLocation
- courierProfileRequests
- courierRatingsLog
- courierRequestProfileChange
- courierSavePinFix
- courierSaveVehiclePick
- courierSetAvailability
- courierSetWorkMode
- courierSubmitComplaint
- courierSubmitCriminalRecord
- courierSubmitDebtAppeal235
- courierSubmitSettlementProof
- courierSubmitTopup
- courierTransferProof
- courierTripRoute
- courierUpdateOrderStatus
- courierUpdateReturnTransferLocation
- courierUploadDocument
- profileGetPhoto
- profileSetPhoto
- referralAck
- referralPayoutRequest
- submitRating

## معالجات onclick المستخدمة
a3Support_, a3Tog_, ch7Sound, courierAccept, courierArriveAtCustomer, courierArriveAtPickup, courierBellOpen215_, courierChatOpen, courierComplaintHistory_, courierComplaintNew_, courierComplaintSend_, courierDispute, courierDocsOpen_, courierGates, courierGiveBack, courierLoadAll, courierOpenRate, courierOpenReturnHandoff, courierPhotoPick_, courierPickup, courierPinFix2_, courierPrOpen_, courierRecordUpload_, courierRefOpen27_, courierRefSeen_, courierRefuse, courierResumePickupSettlement_, courierRoute, courierRouteClose, courierSendProof, courierSendTopup, courierSuspAppealSend235_, courierSuspRepay235_, courierSuspSetView235_, courierTab, courierToastMessage, courierToggleAvail, courierTransferCancel_, courierTransferCash_, courierTransferOffer_, courierTransferReceive_, courierW4CopyRef, courierW4Topup, og646Nt, ogCourierVehEdit, ogCrAvail, ogCrRateClose, ogCrRateSub, ogCrRatings, ogLogoutConfirm, ogMsgsOpen, ogPdClose434, ogPdNext434, ogPdRet434, ogPdSubmit434, ogPdTog434, ogRefCopy_, ogRefPay_, ogRefShare_, ogRouteOpen, ogSetLang, ogTermsOpen_, ogTripRoutePop, ogocChip, ogocPick, rchAmt, rchClose, rchCopy, rchOther, rchProv, rchSubmit, rchWScroll

## مشاكل لاقيتها
1. طبقات CSS/JS متراكمة: 81 بلوك سكريبت بيعدّل على بعض (مثلا دالة الجرس اتعاد تعريفها 8 مرات).
2. تعارضات !important وسلكترات بتكرر #courierPage عشرات المرات.
3. زراير بتناديها كود قديم بيدور على عناصر مش موجودة (زي الرسايل والإشعارات اللي كانت ميتة بعد الهيدر الجديد).
4. إيموجي في بعض الكروت بدل أيقونات موحدة.
5. المحفظة بطيئة في أول تحميل (حوالي 12 ثانية).
