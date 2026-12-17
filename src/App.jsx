import React, { useState, useEffect, useMemo, useRef } from 'react';
import FontSettings from './FontSettings';
import AutoEnglish from './AutoEnglish';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Tags,
  BarChart3,
  Plus,
  Trash2,
  Edit3,
  Download,
  Upload,
  Mail,
  Sun,
  Moon,
  Wallet,
  TrendingUp,
  TrendingDown,
  Search,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Utensils,
  Car,
  Home,
  ShoppingCart,
  Zap,
  Stethoscope,
  GraduationCap,
  MoreHorizontal,
  Briefcase,
  Laptop,
  Gift,
  Coins,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';

const ICON_MAP = {
  Utensils,
  Car,
  Home,
  ShoppingCart,
  Zap,
  Stethoscope,
  GraduationCap,
  MoreHorizontal,
  Briefcase,
  Laptop,
  Gift,
  Coins,
  Wallet,
};

const ICON_OPTIONS = Object.keys(ICON_MAP);

const COLOR_OPTIONS = [
  '#ef4444', '#f97316', '#f59e0b', '#10b981', '#06b6d4',
  '#3b82f6', '#6366f1', '#8b5cf6', '#ec4899', '#64748b',
];

const DEFAULT_CATEGORIES = [
  // Expense
  { id: 'exp-food', name: 'খাবার (Food)', type: 'expense', color: '#f97316', icon: 'Utensils' },
  { id: 'exp-transport', name: 'যাতায়াত (Transport)', type: 'expense', color: '#3b82f6', icon: 'Car' },
  { id: 'exp-rent', name: 'বাসা ভাড়া (Rent)', type: 'expense', color: '#8b5cf6', icon: 'Home' },
  { id: 'exp-grocery', name: 'বাজার (Grocery)', type: 'expense', color: '#10b981', icon: 'ShoppingCart' },
  { id: 'exp-bills', name: 'বিল (Utility Bills)', type: 'expense', color: '#f59e0b', icon: 'Zap' },
  { id: 'exp-medical', name: 'চিকিৎসা (Medical)', type: 'expense', color: '#ef4444', icon: 'Stethoscope' },
  { id: 'exp-education', name: 'শিক্ষা (Education)', type: 'expense', color: '#06b6d4', icon: 'GraduationCap' },
  { id: 'exp-other', name: 'অন্যান্য (Others)', type: 'expense', color: '#64748b', icon: 'MoreHorizontal' },
  // Income
  { id: 'inc-salary', name: 'বেতন (Salary)', type: 'income', color: '#10b981', icon: 'Wallet' },
  { id: 'inc-business', name: 'ব্যবসা (Business)', type: 'income', color: '#3b82f6', icon: 'Briefcase' },
  { id: 'inc-freelance', name: 'ফ্রিল্যান্সিং (Freelancing)', type: 'income', color: '#8b5cf6', icon: 'Laptop' },
  { id: 'inc-gift', name: 'উপহার (Gift)', type: 'income', color: '#ec4899', icon: 'Gift' },
  { id: 'inc-other', name: 'অন্যান্য (Others)', type: 'income', color: '#64748b', icon: 'Coins' },
];

const getCurrentMonthStr = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

const getTodayStr = () => new Date().toISOString().split('T')[0];

const getSampleTransactions = () => {
  const ym = getCurrentMonthStr();
  return [
    { id: 't1', type: 'income', amount: 35000, categoryId: 'inc-salary', date: `${ym}-01`, note: 'মাসিক বেতন' },
    { id: 't2', type: 'expense', amount: 12000, categoryId: 'exp-rent', date: `${ym}-02`, note: 'বাসা ভাড়া' },
    { id: 't3', type: 'expense', amount: 3200, categoryId: 'exp-grocery', date: `${ym}-04`, note: 'সাপ্তাহিক বাজার' },
    { id: 't4', type: 'income', amount: 8500, categoryId: 'inc-freelance', date: `${ym}-07`, note: 'ফ্রিল্যান্সিং প্রজেক্ট' },
    { id: 't5', type: 'expense', amount: 1450, categoryId: 'exp-food', date: `${ym}-09`, note: 'দুপুর ও রাতের খাবার' },
    { id: 't6', type: 'expense', amount: 900, categoryId: 'exp-transport', date: `${ym}-11`, note: 'যাতায়াত ভাড়া' },
    { id: 't7', type: 'expense', amount: 1850, categoryId: 'exp-bills', date: `${ym}-12`, note: 'বিদ্যুৎ ও ইন্টারনেট বিল' },
  ];
};

const toBase64Url = (str) => {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const buildMimeEmail = ({ to, subject, body, filename, jsonContent }) => {
  const boundary = 'hisab_backup_boundary';
  const encodedSubject = `=?UTF-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`;
  const encodedJson = btoa(unescape(encodeURIComponent(jsonContent)));
  const message = [
    `To: ${to}`,
    `Subject: ${encodedSubject}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    '',
    body,
    '',
    `--${boundary}`,
    `Content-Type: application/json; name="${filename}"`,
    `Content-Disposition: attachment; filename="${filename}"`,
    'Content-Transfer-Encoding: base64',
    '',
    encodedJson,
    `--${boundary}--`,
    ].join('\r\n');
  return toBase64Url(message);
};

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('hisab_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });

  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | transactions | categories | reports
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthStr());

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('hisab_categories');
    return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('hisab_transactions');
    return saved ? JSON.parse(saved) : getSampleTransactions();
  });

  const [googleClientId, setGoogleClientId] = useState(
    () => localStorage.getItem('hisab_google_client_id') || ''
  );

  // Filters & UI states
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showTxModal, setShowTxModal] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [txForm, setTxForm] = useState({
    type: 'expense',
    amount: '',
    categoryId: 'exp-food',
    date: getTodayStr(),
    note: '',
  });

  const [catForm, setCatForm] = useState({
    id: null,
    name: '',
    type: 'expense',
    color: '#3b82f6',
    icon: 'MoreHorizontal',
  });

  const [backupCopied, setBackupCopied] = useState(false);
  const [gmailStatus, setGmailStatus] = useState('idle'); // idle | sending | success | error
  const [gmailMessage, setGmailMessage] = useState('');
  const [showApiSetup, setShowApiSetup] = useState(false);
  const [toast, setToast] = useState(null);

  const tokenClientRef = useRef(null);
  const backupSectionRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('hisab_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('hisab_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('hisab_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('hisab_google_client_id', googleClientId);
  }, [googleClientId]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const formatBDT = (num) => {
    return `৳${Number(num || 0).toLocaleString('en-IN')}`;
  };

  const getCategory = (id) =>
    categories.find((c) => c.id === id) || {
      name: 'অন্যান্য (Others)',
      color: '#64748b',
      icon: 'MoreHorizontal',
      type: 'expense',
    };

  const renderIcon = (name, className = 'w-4 h-4') => {
    const IconComp = ICON_MAP[name] || MoreHorizontal;
    return <IconComp className={className} />;
  };

  // Monthly filtered transactions
  const monthlyTransactions = useMemo(() => {
    return transactions
      .filter((t) => t.date.startsWith(selectedMonth))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, selectedMonth]);

  const filteredTransactions = useMemo(() => {
    return monthlyTransactions.filter((t) => {
      if (typeFilter !== 'all' && t.type !== typeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const catName = getCategory(t.categoryId).name.toLowerCase();
        const note = (t.note || '').toLowerCase();
        return catName.includes(q) || note.includes(q) || String(t.amount).includes(q);
      }
      return true;
    });
  }, [monthlyTransactions, typeFilter, searchQuery, categories]);

  const summary = useMemo(() => {
    const income = monthlyTransactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + Number(t.amount), 0);
    const expense = monthlyTransactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + Number(t.amount), 0);
    const balance = income - expense;
    const savingsRate = income > 0 ? Math.round((balance / income) * 100) : 0;
    return { income, expense, balance, savingsRate };
  }, [monthlyTransactions]);

  const expenseByCategory = useMemo(() => {
    const map = {};
    monthlyTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const cat = getCategory(t.categoryId);
        if (!map[cat.name]) {
          map[cat.name] = { name: cat.name, value: 0, color: cat.color };
        }
        map[cat.name].value += Number(t.amount);
      });
    return Object.values(map).sort((a, b) => b.value - a.value);
  }, [monthlyTransactions, categories]);

  const dailyChartData = useMemo(() => {
    const map = {};
    monthlyTransactions.forEach((t) => {
      const day = t.date.slice(8, 10);
      if (!map[day]) {
        map[day] = { day: `${day}`, আয়: 0, ব্যয়: 0 };
      }
      if (t.type === 'income') map[day]['আয়'] += Number(t.amount);
      else map[day]['ব্যয়'] += Number(t.amount);
    });
    return Object.values(map).sort((a, b) => Number(a.day) - Number(b.day));
  }, [monthlyTransactions]);

  // Transaction Handlers
  const openAddModal = (defaultType = 'expense') => {
    const firstCat = categories.find((c) => c.type === defaultType);
    setEditingTx(null);
    setTxForm({
      type: defaultType,
      amount: '',
      categoryId: firstCat ? firstCat.id : '',
      date: getTodayStr(),
      note: '',
    });
    setShowTxModal(true);
  };

  const openEditModal = (tx) => {
    setEditingTx(tx);
    setTxForm({
      type: tx.type,
      amount: String(tx.amount),
      categoryId: tx.categoryId,
      date: tx.date,
      note: tx.note || '',
    });
    setShowTxModal(true);
  };

  const handleSaveTx = (e) => {
    e.preventDefault();
    if (!txForm.amount || Number(txForm.amount) <= 0) {
      showToast('অনুগ্রহ করে সঠিক টাকার পরিমাণ দিন', 'error');
      return;
    }
    if (editingTx) {
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === editingTx.id
            ? { ...txForm, id: editingTx.id, amount: Number(txForm.amount) }
            : t
        )
      );
      showToast('লেনদেন আপডেট করা হয়েছে!');
    } else {
      const newTx = {
        ...txForm,
        id: `tx-${Date.now()}`,
        amount: Number(txForm.amount),
      };
      setTransactions((prev) => [newTx, ...prev]);
      showToast('নতুন লেনদেন যোগ করা হয়েছে!');
    }
    setShowTxModal(false);
  };

  const handleDeleteTx = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showToast('লেনদেন মুছে ফেলা হয়েছে।');
  };

  // Category Handlers
  const handleSaveCategory = (e) => {
    e.preventDefault();
    if (!catForm.name.trim()) {
      showToast('খাতের নাম লিখুন', 'error');
      return;
    }
    if (catForm.id) {
      setCategories((prev) =>
        prev.map((c) => (c.id === catForm.id ? { ...catForm } : c))
      );
      showToast('খাত আপডেট করা হয়েছে!');
    } else {
      setCategories((prev) => [
        ...prev,
        { ...catForm, id: `cat-${Date.now()}` },
      ]);
      showToast('নতুন খাত যুক্ত করা হয়েছে!');
    }
    setCatForm({ id: null, name: '', type: 'expense', color: '#3b82f6', icon: 'MoreHorizontal' });
  };

  const handleDeleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('খাত মুছে ফেলা হয়েছে।');
  };

  // CSV Export
  const handleExportCSV = () => {
    const headers = ['তারিখ', 'ধরণ', 'খাত', 'টাকার পরিমাণ (BDT)', 'নোট'];
    const rows = monthlyTransactions.map((t) => [
      t.date,
      t.type === 'income' ? 'আয়' : 'ব্যয়',
      getCategory(t.categoryId).name,
      t.amount,
      `"${(t.note || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent =
    '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hisab-report-${selectedMonth}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV রিপোর্ট ডাউনলোড হয়েছে!');
  };

  // Backup JSON Payload
  const getBackupJson = () =>
    JSON.stringify(
      {
        appName: 'দৈনিক আয়-ব্যয় হিসাব',
        backupDate: new Date().toISOString(),
        transactions,
        categories,
      },
      null,
      2
    );

  const handleDownloadJson = () => {
    const today = getTodayStr();
    const blob = new Blob([getBackupJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hisab-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('JSON ব্যাকআপ ফাইল ডাউনলোড হয়েছে!');
  };

  const handleBackupToGmailCompose = () => {
    const today = getTodayStr();
    const jsonString = getBackupJson();
    handleDownloadJson();

    navigator.clipboard?.writeText(jsonString).then(() => {
      setBackupCopied(true);
      setTimeout(() => setBackupCopied(false), 3500);
    });

    const totalInc = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const totalExp = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const subject = encodeURIComponent(`আয়-ব্যয় হিসাব ব্যাকআপ - ${today}`);
    const body = encodeURIComponent(
      `তারিখ: ${today}
মোট লেনদেন: ${transactions.length}টি
মোট আয়: ৳${totalInc}
মোট ব্যয়: ৳${totalExp}
মোট ব্যালেন্স: ৳${totalInc - totalExp}

[ডাউনলোড হওয়া "hisab-backup-${today}.json" ফাইলটি এই মেইলে অ্যাটাচ করে নিজের ইমেইলে পাঠিয়ে দিন]`
    );

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&su=${subject}&body=${body}`,
      '_blank'
    );
  };

  const handleRestoreBackup = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (Array.isArray(data.transactions) && Array.isArray(data.categories)) {
          setTransactions(data.transactions);
          setCategories(data.categories);
          showToast('সব ডেটা সফলভাবে রিস্টোর হয়েছে!');
        } else {
          showToast('সঠিক ব্যাকআপ ফাইল নির্বাচন করুন।', 'error');
        }
      } catch {
        showToast('ফাইলটি পড়া যায়নি। অনুগ্রহ করে সঠিক JSON ফাইল দিন।', 'error');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  // Optional Gmail API Auto-Send
  const handleAutoGmailApiBackup = () => {
    if (!googleClientId.trim()) {
      setShowApiSetup(true);
      showToast('প্রথমে আপনার Google Client ID দিন', 'error');
      return;
    }
    if (!window.google?.accounts?.oauth2) {
      showToast('Google Identity Script লোড হয়নি। ইন্টারনেট সংযোগ চেক করুন।', 'error');
      return;
    }

    setGmailStatus('sending');
    setGmailMessage('অনুমোদন ও ব্যাকআপ পাঠানো হচ্ছে...');

    tokenClientRef.current = window.google.accounts.oauth2.initTokenClient({
      client_id: googleClientId.trim(),
      scope: 'https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/userinfo.email',
      callback: async (tokenResponse) => {
        if (tokenResponse.error) {
          setGmailStatus('error');
          setGmailMessage('অনুমোদন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
          return;
        }
        try {
          const accessToken = tokenResponse.access_token;
          const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          const userData = await userRes.json();
          const today = getTodayStr();
          const rawEmail = buildMimeEmail({
            to: userData.email,
            subject: `আয়-ব্যয় হিসাব ব্যাকআপ - ${today}`,
            body: `আপনার দৈনিক আয়-ব্যয় হিসাবের স্বয়ংক্রিয় ব্যাকআপ ফাইল সংযুক্ত করা হলো।
মোট লেনদেন: ${transactions.length}টি।`,
            filename: `hisab-backup-${today}.json`,
            jsonContent: getBackupJson(),
          });

          const sendRes = await fetch(
            'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ raw: rawEmail }),
            }
          );

          if (!sendRes.ok) throw new Error('Send failed');
          setGmailStatus('success');
          setGmailMessage(`${userData.email} এ ব্যাকআপ পাঠানো হয়েছে!`);
          showToast('সফলভাবে জিমেইলে ব্যাকআপ পাঠানো হয়েছে!');
        } catch (err) {
          setGmailStatus('error');
          setGmailMessage('জিমেইলে পাঠানো যায়নি। Client ID ও স্কোপ চেক করুন।');
        }
      },
    });

    tokenClientRef.current.requestAccessToken();
  };

  const jumpToBackup = () => {
    setActiveTab('reports');
    setTimeout(() => {
      backupSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const navItems = [
    { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
    { id: 'transactions', label: 'লেনদেন', icon: ArrowLeftRight },
    { id: 'categories', label: 'খাত ব্যবস্থাপনা', icon: Tags },
    { id: 'reports', label: 'মাসিক রিপোর্ট', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 text-white ${
            toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'
          }`}
        >
          {toast.type === 'error' ? <X className="w-4 h-4" /> : <Check className="w-4 h-4" />}
          {toast.msg}
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-base leading-tight">আয়-ব্যয় হিসাব</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Expense Tracker BD</p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              title="থিম পরিবর্তন করুন"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>

          <nav className="flex md:flex-col gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                    active
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden md:flex flex-col gap-2 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={jumpToBackup}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 text-sm font-medium transition"
          >
            <Mail className="w-4 h-4" />
            ব্যাকআপ ও জিমেইল
          </button>
          <button
            onClick={() => openAddModal('expense')}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            নতুন লেনদেন যোগ করুন
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 max-w-6xl w-full mx-auto">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">
              {activeTab === 'dashboard' && 'ড্যাশবোর্ড (Dashboard)'}
              {activeTab === 'transactions' && 'লেনদেনের তালিকা (Transactions)'}
              {activeTab === 'categories' && 'খাত ব্যবস্থাপনা (Categories)'}
              {activeTab === 'reports' && 'মাসিক সামারি ও রিপোর্ট'}
            </h2>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
              সব ডেটা আপনার ব্রাউজারে নিরাপদে সংরক্ষিত থাকে
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              onClick={() => openAddModal('expense')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-sm transition"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">যোগ করুন</span>
            </button>
          </div>
        </header>

        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-500 dark:text-slate-400">মোট ব্যালেন্স</span>
                  <Wallet className="w-5 h-5 text-blue-500" />
                </div>
                <p className={`text-2xl font-bold ${summary.balance >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-500'}`}>
                  {formatBDT(summary.balance)}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-500 dark:text-slate-400">মোট আয়</span>
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                </div>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatBDT(summary.income)}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-500 dark:text-slate-400">মোট ব্যয়</span>
                  <TrendingDown className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {formatBDT(summary.expense)}
                </p>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 className="font-semibold mb-4">খাত অনুযায়ী খরচের হিসাব</h3>
                {expenseByCategory.length > 0 ? (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={expenseByCategory}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={85}
                          paddingAngle={3}
                        >
                          {expenseByCategory.map((entry, idx) => (
                            <Cell key={idx} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip formatter={(v) => formatBDT(v)} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
                    এই মাসে কোনো খরচের তথ্য নেই
                  </div>
                )}
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 className="font-semibold mb-4">দৈনিক আয় বনাম ব্যয়</h3>
                {dailyChartData.length > 0 ? (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dailyChartData}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <RechartsTooltip formatter={(v) => formatBDT(v)} />
                        <Legend />
                        <Bar dataKey="আয়" fill="#10b981" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="ব্যয়" fill="#ef4444" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
                    এই মাসে কোনো লেনদেন নেই
                  </div>
                )}
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">সাম্প্রতিক লেনদেন</h3>
                <button
                  onClick={() => setActiveTab('transactions')}
                  className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  সব দেখুন
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {monthlyTransactions.slice(0, 6).map((t) => {
                  const cat = getCategory(t.categoryId);
                  return (
                    <div key={t.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                          style={{ backgroundColor: cat.color }}
                        >
                          {renderIcon(cat.icon)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-sm truncate">{cat.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {t.date} {t.note ? `• ${t.note}` : ''}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-semibold text-sm ${
                            t.type === 'income' ? 'text-emerald-600' : 'text-red-600'
                          }`}
                        >
                          {t.type === 'income' ? '+' : '-'} {formatBDT(t.amount)}
                        </span>
                        <button
                          onClick={() => openEditModal(t)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTx(t.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
                {monthlyTransactions.length === 0 && (
                  <p className="py-6 text-center text-sm text-slate-400">
                    কোনো লেনদেন পাওয়া যায়নি। নতুন লেনদেন যোগ করুন।
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TRANSACTIONS TAB */}
        {activeTab === 'transactions' && (
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="খাত বা নোট দিয়ে খুঁজুন..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                <option value="all">সব ধরণ</option>
                <option value="income">শুধু আয়</option>
                <option value="expense">শুধু ব্যয়</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3 rounded-l-lg">তারিখ</th>
                    <th className="px-4 py-3">খাত</th>
                    <th className="px-4 py-3">বিবরণ</th>
                    <th className="px-4 py-3 text-right">পরিমাণ</th>
                    <th className="px-4 py-3 text-right rounded-r-lg">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredTransactions.map((t) => {
                    const cat = getCategory(t.categoryId);
                    return (
                      <tr key={t.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="px-4 py-3 whitespace-nowrap">{t.date}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className="w-6 h-6 rounded-md flex items-center justify-center text-white"
                              style={{ backgroundColor: cat.color }}
                            >
                              {renderIcon(cat.icon, 'w-3.5 h-3.5')}
                            </span>
                            {cat.name}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{t.note || '-'}</td>
                        <td
                          className={`px-4 py-3 text-right font-semibold whitespace-nowrap ${
                            t.type === 'income' ? 'text-emerald-600' : 'text-red-600'
                          }`}
                        >
                          {t.type === 'income' ? '+' : '-'} {formatBDT(t.amount)}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            onClick={() => openEditModal(t)}
                            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 mr-1"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteTx(t.id)}
                            className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredTransactions.length === 0 && (
                <p className="py-8 text-center text-slate-400 text-sm">কোনো লেনদেন পাওয়া যায়নি।</p>
              )}
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleSaveCategory}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 h-fit"
            >
              <h3 className="font-semibold">
                {catForm.id ? 'খাত এডিট করুন' : 'নতুন খাত যোগ করুন'}
              </h3>
              <div>
                <label className="block text-xs text-slate-500 mb-1">ধরণ</label>
                <div className="grid grid-cols-2 gap-2">
                  {['expense', 'income'].map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setCatForm((f) => ({ ...f, type }))}
                      className={`py-2 rounded-xl text-sm font-medium border transition ${
                        catForm.type === type
                          ? type === 'expense'
                            ? 'bg-red-50 border-red-500 text-red-600 dark:bg-red-950/40'
                            : 'bg-emerald-50 border-emerald-500 text-emerald-600 dark:bg-emerald-950/40'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {type === 'expense' ? 'ব্যয় (Expense)' : 'আয় (Income)'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">খাতের নাম</label>
                <input
                  type="text"
                  placeholder="যেমন: নাস্তা (Snacks)"
                  value={catForm.name}
                  onChange={(e) => setCatForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">রঙ নির্বাচন করুন</label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_OPTIONS.map((color) => (
                    <button
                      type="button"
                      key={color}
                      onClick={() => setCatForm((f) => ({ ...f, color }))}
                      className={`w-7 h-7 rounded-full border-2 transition ${
                        catForm.color === color ? 'border-slate-900 dark:border-white scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">আইকন নির্বাচন করুন</label>
                <div className="flex flex-wrap gap-1.5">
                  {ICON_OPTIONS.map((icon) => (
                    <button
                      type="button"
                      key={icon}
                      onClick={() => setCatForm((f) => ({ ...f, icon }))}
                      className={`p-2 rounded-lg border transition ${
                        catForm.icon === icon
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {renderIcon(icon, 'w-4 h-4')}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition"
                >
                  {catForm.id ? 'আপডেট করুন' : 'যুক্ত করুন'}
                </button>
                {catForm.id && (
                  <button
                    type="button"
                    onClick={() =>
                      setCatForm({ id: null, name: '', type: 'expense', color: '#3b82f6', icon: 'MoreHorizontal' })
                    }
                    className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm"
                  >
                    বাতিল
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['expense', 'income'].map((type) => (
                <div
                  key={type}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <h3 className="font-semibold mb-3">
                    {type === 'expense' ? 'ব্যয়ের খাতসমূহ' : 'আয়ের খাতসমূহ'}
                  </h3>
                  <div className="space-y-2">
                    {categories
                      .filter((c) => c.type === type)
                      .map((cat) => (
                        <div
                          key={cat.id}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60"
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                              style={{ backgroundColor: cat.color }}
                            >
                              {renderIcon(cat.icon)}
                            </span>
                            <span className="text-sm font-medium">{cat.name}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setCatForm(cat)}
                              className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteCategory(cat.id)}
                              className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 text-red-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REPORTS & BACKUP TAB */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            {/* Savings Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500">মোট আয়</p>
                <p className="text-xl font-bold text-emerald-600 mt-1">{formatBDT(summary.income)}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500">মোট ব্যয়</p>
                <p className="text-xl font-bold text-red-600 mt-1">{formatBDT(summary.expense)}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500">মোট সঞ্চয় (Net Savings)</p>
                <p className="text-xl font-bold text-blue-600 mt-1">{formatBDT(summary.balance)}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500">সঞ্চয়ের হার (Savings Rate)</p>
                <p className="text-xl font-bold text-indigo-600 mt-1">{summary.savingsRate}%</p>
              </div>
            </div>

            {/* Category Breakdown Table */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="font-semibold">খাত অনুযায়ী খরচের বিস্তারিত</h3>
                <button
                  onClick={handleExportCSV}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium hover:opacity-90 transition"
                >
                  <Download className="w-4 h-4" />
                  CSV ডাউনলোড
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
                    <tr>
                      <th className="px-4 py-3 rounded-l-lg">খাত</th>
                      <th className="px-4 py-3 text-right">মোট খরচ</th>
                      <th className="px-4 py-3 text-right rounded-r-lg">শতাংশ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {expenseByCategory.map((item) => {
                      const pct = summary.expense > 0 ? Math.round((item.value / summary.expense) * 100) : 0;
                      return (
                        <tr key={item.name}>
                          <td className="px-4 py-3 flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                            {item.name}
                          </td>
                          <td className="px-4 py-3 text-right font-medium">{formatBDT(item.value)}</td>
                          <td className="px-4 py-3 text-right text-slate-500">{pct}%</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {expenseByCategory.length === 0 && (
                  <p className="py-6 text-center text-sm text-slate-400">এই মাসে কোনো খরচ নেই।</p>
                )}
              </div>
            </div>

            {/* Backup & Gmail Sync Section */}
            <div
              ref={backupSectionRef}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div>
                <h3 className="font-semibold text-lg">ব্যাকআপ ও জিমেইল সিঙ্ক (Backup & Restore)</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  আপনার সব লেনদেন এবং কাস্টম খাতসমূহ JSON আকারে ডাউনলোড, রিস্টোর বা সরাসরি জিমেইলে ব্যাকআপ করুন।
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleBackupToGmailCompose}
                  className="flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-medium transition shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                  {backupCopied ? 'কপি ও ডাউনলোড হয়েছে!' : 'জিমেইলে ব্যাকআপ করুন'}
                </button>

                <button
                  onClick={handleDownloadJson}
                  className="flex items-center gap-2 px-4 py-2.5 bg-slate-700 hover:bg-slate-800 text-white rounded-xl text-sm font-medium transition shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  JSON ডাউনলোড
                </button>

                <label className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium transition cursor-pointer shadow-sm">
                  <Upload className="w-4 h-4" />
                  ব্যাকআপ রিস্টোর করুন
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleRestoreBackup}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Collapsible Optional Gmail API Auto-Send */}
              <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                <button
                  onClick={() => setShowApiSetup((s) => !s)}
                  className="w-full px-4 py-3 flex items-center justify-between text-sm font-medium bg-slate-50 dark:bg-slate-800/60"
                >
                  <span>স্বয়ংক্রিয় জিমেইল API সেটআপ (ঐচ্ছিক - এক ক্লিকে অটো সেন্ড)</span>
                  {showApiSetup ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {showApiSetup && (
                  <div className="p-4 space-y-3 text-sm">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Google Cloud Console থেকে পাওয়া OAuth Web Client ID এখানে বসিয়ে সেভ করুন (কোনো কোড এডিট করতে হবে না)।
                    </p>
                    <input
                      type="text"
                      placeholder="YOUR_CLIENT_ID.apps.googleusercontent.com"
                      value={googleClientId}
                      onChange={(e) => setGoogleClientId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                    />
                    <button
                      onClick={handleAutoGmailApiBackup}
                      disabled={gmailStatus === 'sending'}
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition disabled:opacity-60"
                    >
                      {gmailStatus === 'sending' ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Mail className="w-4 h-4" />
                      )}
                      অটো ব্যাকআপ পাঠান (Gmail API)
                    </button>
                    {gmailMessage && (
                      <p
                        className={`text-xs font-medium ${
                          gmailStatus === 'success'
                            ? 'text-emerald-600'
                            : gmailStatus === 'error'
                            ? 'text-red-600'
                            : 'text-slate-500'
                        }`}
                      >
                        {gmailMessage}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add / Edit Transaction Modal */}
      {showTxModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">
                {editingTx ? 'লেনদেন এডিট করুন' : 'নতুন লেনদেন যোগ করুন'}
              </h3>
              <button
                onClick={() => setShowTxModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveTx} className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {['expense', 'income'].map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => {
                      const first = categories.find((c) => c.type === type);
                      setTxForm((f) => ({
                        ...f,
                        type,
                        categoryId: first ? first.id : '',
                      }));
                    }}
                    className={`py-2.5 rounded-xl text-sm font-semibold border transition ${
                      txForm.type === type
                        ? type === 'expense'
                          ? 'bg-red-50 border-red-500 text-red-600 dark:bg-red-950/40'
                          : 'bg-emerald-50 border-emerald-500 text-emerald-600 dark:bg-emerald-950/40'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {type === 'expense' ? 'ব্যয় (Expense)' : 'আয় (Income)'}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">টাকার পরিমাণ (BDT ৳)</label>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="যেমন: 500"
                  value={txForm.amount}
                  onChange={(e) => setTxForm((f) => ({ ...f, amount: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">খাত (Category)</label>
                <select
                  value={txForm.categoryId}
                  onChange={(e) => setTxForm((f) => ({ ...f, categoryId: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                >
                  {categories
                    .filter((c) => c.type === txForm.type)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">তারিখ</label>
                <input
                  type="date"
                  required
                  value={txForm.date}
                  onChange={(e) => setTxForm((f) => ({ ...f, date: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">বিবরণ / নোট (ঐচ্ছিক)</label>
                <input
                  type="text"
                  placeholder="সংক্ষিপ্ত বিবরণ..."
                  value={txForm.note}
                  onChange={(e) => setTxForm((f) => ({ ...f, note: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition shadow-sm"
              >
                {editingTx ? 'আপডেট করুন' : 'সংরক্ষণ করুন'}
              </button>
            </form>
          </div>
        </div>
      )}
      <footer className="mt-8 pb-6 text-center text-xs text-slate-500 dark:text-slate-400">
  Developed by <span className="font-semibold text-emerald-600 dark:text-emerald-400">Farhad</span>
</footer>
      <AutoEnglish />
<FontSettings />
    </div>
  );
}
