/* قبل سكربت الصفحة: لو في نسخة أحدث من بيانات القنوات محفوظة على الجهاز،
   بنستخدمها بدل المدمجة في الصفحة. الصفحة بتتولد من build.py وبياناتها بتتجمد
   وقت التوليد، فالسكربت ده هو اللي بيخلي البحث دايمًا على بيانات النهاردة. */
(function () {
  'use strict';
  try {
    var raw = localStorage.getItem('nitaq:ch:v1');
    if (!raw) return;
    var box = JSON.parse(raw);
    if (box && box.arr && box.arr.length) window.__CH_FRESH__ = box.arr;
  } catch (e) { /* التخزين مش متاح: الصفحة بتكمل بالبيانات المدمجة */ }
})();
