import { useEffect } from 'react';

const TRANSLATIONS = {
  // Backup & Gmail Section
  'ব্যাকআপ ও জিমেইল সিঙ্ক (Backup & Restore)': 'Backup & Restore',
  'আপনার সব লেনদেন এবং কাস্টম খাতসমূহ JSON আকারে ডাউনলোড, রিস্টোর বা সরাসরি জিমেইলে ব্যাকআপ করুন।': 'Download, restore, or back up all your transactions and custom categories as JSON or directly to Gmail.',
  'আপনার সব Transactions এবং কাস্টম খাতসমূহ JSON আকারে ডাউনলোড, রিস্টোর বা সরাসরি জিমেইলে ব্যাকআপ করুন।': 'Download, restore, or back up all your transactions and custom categories as JSON or directly to Gmail.',
  'স্বয়ংক্রিয় জিমেইল API সেটআপ (ঐচ্ছিক - এক ক্লিকে অটো সেন্ড)': 'Auto Gmail API Setup (Optional - One-Click Send)',
  'স্বয়ংক্রিয় জিমেইল API সেটআপ (ঐচ্ছিক - এক ক্লিকে অটো সেন্ড)': 'Auto Gmail API Setup (Optional - One-Click Send)',
  'Google Cloud Console থেকে পাওয়া OAuth Web Client ID এখানে বসিয়ে সেভ করুন (কোনো কোড এডিট করতে হবে না)।': 'Paste and save your OAuth Web Client ID from Google Cloud Console here (no code editing required).',
  'Google Cloud Console থেকে পাওয়া OAuth Web Client ID এখানে বসিয়ে সেভ করুন (কোনো কোড এডিট করতে হবে না)।': 'Paste and save your OAuth Web Client ID from Google Cloud Console here (no code editing required).',
  'অটো ব্যাকআপ পাঠান (Gmail API)': 'Send Auto Backup (Gmail API)',
  'জিমেইলে ব্যাকআপ করুন': 'Backup to Gmail',
  'ব্যাকআপ রিস্টোর করুন': 'Restore Backup',
  'JSON ডাউনলোড': 'Download JSON',
  'CSV ডাউনলোড': 'Download CSV',

  // Dashboard & Report
  'সব ডেটা আপনার ব্রাউজারে নিরাপদে সংরক্ষিত থাকে': 'All data is stored securely in your browser.',
  'খাত অনুযায়ী খরচের বিস্তারিত': 'Expense Details by Category',
  'খাত অনুযায়ী খরচের বিস্তারিত': 'Expense Details by Category',
  'খাত অনুযায়ী খরচের হিসাব': 'Expense by Category',
  'খাত অনুযায়ী খরচের হিসাব': 'Expense by Category',
  'সঞ্চয়ের হার (Savings Rate)': 'Savings Rate',
  'সঞ্চয়ের হার (Savings Rate)': 'Savings Rate',
  'মোট সঞ্চয় (Net Savings)': 'Net Savings',
  'মোট সঞ্চয় (Net Savings)': 'Net Savings',
  'দৈনিক আয় বনাম ব্যয়': 'Daily Income vs Expense',
  'দৈনিক আয় বনাম ব্যয়': 'Daily Income vs Expense',
  'লেনদেনের তালিকা (Transactions)': 'Transaction List',
  'সাম্প্রতিক লেনদেন': 'Recent Transactions',
  'মাসিক রিপোর্ট': 'Monthly Report',
  'খাত ব্যবস্থাপনা': 'Categories',
  'আয়-ব্যয় হিসাব': 'Income & Expense',
  'আয়-ব্যয় হিসাব': 'Income & Expense',
  'মোট ব্যালেন্স': 'Total Balance',
  'মোট আয়': 'Total Income',
  'মোট আয়': 'Total Income',
  'মোট ব্যয়': 'Total Expense',
  'মোট ব্যয়': 'Total Expense',
  'মোট খরচ': 'Total Expense',
  'সব দেখুন': 'View All',

  // Categories
  'ব্যয়ের খাতসমূহ': 'Expense Categories',
  'ব্যয়ের খাতসমূহ': 'Expense Categories',
  'আয়ের খাতসমূহ': 'Income Categories',
  'আয়ের খাতসমূহ': 'Income Categories',
  'ফ্রিল্যান্সিং (Freelancing)': 'Freelancing',
  'যাতায়াত (Transport)': 'Transport',
  'যাতায়াত (Transport)': 'Transport',
  'বাসা ভাড়া (Rent)': 'Rent',
  'বাসা ভাড়া (Rent)': 'Rent',
  'বিল (Utility Bills)': 'Utility Bills',
  'চিকিৎসা (Medical)': 'Medical',
  'শিক্ষা (Education)': 'Education',
  'অন্যান্য (Others)': 'Others',
  'বাজার (Grocery)': 'Grocery',
  'খাবার (Food)': 'Food',
  'ব্যবসা (Business)': 'Business',
  'বেতন (Salary)': 'Salary',
  'উপহার (Gift)': 'Gift',

  // Search, Filters, Table & Buttons
  'খাত বা নোট দিয়ে খুঁজুন...': 'Search by category or note...',
  'খাত বা নোট দিয়ে খুঁজুন...': 'Search by category or note...',
  'সংক্ষিপ্ত বিবরণ...': 'Short description...',
  'সব ধরণ': 'All Types',
  'আপডেট করুন': 'Update',
  'সংরক্ষণ করুন': 'Save',
  'মুছে ফেলুন': 'Delete',
  'যুক্ত করুন': 'Add',
  'ড্যাশবোর্ড': 'Dashboard',
  'লেনদেন': 'Transactions',
  'শতাংশ': 'Percentage',
  'তারিখ': 'Date',
  'বিবরণ': 'Description',
  'পরিমাণ': 'Amount',
  'অ্যাকশন': 'Action',
  'সেটিংস': 'Settings',
  'সংরক্ষণ': 'Save',
  'বাতিল': 'Cancel',
  'খাত': 'Category',
  'আয়': 'Income',
  'আয়': 'Income',
  'ব্যয়': 'Expense',
  'ব্যয়': 'Expense',
};

// বড় বাক্যগুলো আগে বদলানোর জন্য লম্বা অনুযায়ী সাজানো
const SORTED_TRANSLATIONS = Object.entries(TRANSLATIONS).sort(
  (a, b) => b[0].length - a[0].length
);

function replaceTextInNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    let text = node.nodeValue;
    let changed = false;
    for (const [bn, en] of SORTED_TRANSLATIONS) {
      if (text.includes(bn)) {
        text = text.replaceAll(bn, en);
        changed = true;
      }
    }
    if (changed) node.nodeValue = text;
  } else if (node.nodeType === Node.ELEMENT_NODE) {
    if (node.placeholder) {
      for (const [bn, en] of SORTED_TRANSLATIONS) {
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
