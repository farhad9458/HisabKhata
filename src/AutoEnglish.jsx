import { useEffect } from 'react';

// এখানে যেকোনো বাংলা লেখা ও তার ইংরেজি লিখে GitHub থেকে এডিট করতে পারবেন
const TRANSLATIONS = {
  'আয়-ব্যয় হিসাব': 'Income & Expense',
  'আয়-ব্যয় হিসাব': 'Income & Expense',
  'ড্যাশবোর্ড': 'Dashboard',
  'লেনদেন': 'Transactions',
  'খাত ব্যবস্থাপনা': 'Categories',
  'সব ডেটা আপনার ব্রাউজারে নিরাপদে সংরক্ষিত থাকে': 'All data is stored securely in your browser.',
  'মোট ব্যালেন্স': 'Total Balance',
  'মোট আয়': 'Total Income',
  'মোট আয়': 'Total Income',
  'মোট ব্যয়': 'Total Expense',
  'মোট ব্যয়': 'Total Expense',
  'খাত অনুযায়ী খরচের হিসাব': 'Expense by Category',
  'খাত অনুযায়ী খরচের হিসাব': 'Expense by Category',
  'সংক্ষিপ্ত বিবরণ...': 'Short description...',
  'আপডেট করুন': 'Update',
  'সংরক্ষণ করুন': 'Save',
  'সংরক্ষণ': 'Save',
  'সেটিংস': 'Settings',
  'বাতিল': 'Cancel',
  'মুছে ফেলুন': 'Delete',
};

function replaceTextInNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    let text = node.nodeValue;
    let changed = false;
    for (const [bn, en] of Object.entries(TRANSLATIONS)) {
      if (text.includes(bn)) {
        text = text.replaceAll(bn, en);
        changed = true;
      }
    }
    if (changed) node.nodeValue = text;
  } else if (node.nodeType === Node.ELEMENT_NODE) {
    if (node.placeholder) {
      for (const [bn, en] of Object.entries(TRANSLATIONS)) {
        if (node.placeholder.includes(bn)) {
          node.placeholder = node.placeholder.replaceAll(bn, en);
        }
      }
    }
    node.childNodes.forEach(replaceTextInNode);
  }
}

export default function AutoEnglish() {
  useEffect(() => {
    const lang = localStorage.getItem('hisabkhata_lang') || 'en';
    if (lang !== 'en') return;

    replaceTextInNode(document.body);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach(replaceTextInNode);
        if (mutation.type === 'characterData') {
          replaceTextInNode(mutation.target);
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
