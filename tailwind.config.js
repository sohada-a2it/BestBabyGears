// tailwind.config.js
export const content = [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // অথবা src ফোল্ডার ব্যবহার করলে
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
];
export const safelist = [
    // ডায়নামিক ক্লাসগুলো সেফলিস্টে যোগ করুন
    'bg-[#1f4f93]',
    'bg-[#2DAA9E]',
    'bg-[#66D2CE]',
    'bg-[#7AE2CF]',
    'bg-[#F05A7E]',
    'bg-[#E6F7F6]',
    'text-[#2DAA9E]',
    'text-[#66D2CE]',
    'border-[#2DAA9E]',
    'border-[#66D2CE]',
    'hover:bg-[#2DAA9E]',
    'hover:bg-[#66D2CE]',
    'hover:border-[#66D2CE]',
    'md:hover:bg-[#2DAA9E]',
    // ... অন্যান্য কাস্টম কালার ক্লাস
];