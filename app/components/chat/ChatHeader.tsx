'use client';

export default function ChatHeader() {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 dark:border-[#292348] px-6 py-4 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-sm z-10 sticky top-0">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-full size-10" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDqZif4UrAs1gfjGG1V7u-csdDGNFrL-lBgEgKM_IRVC2aeD--qVi7xW8iWRwzVQ-l9Msdq7xzyXakw0NaA22YlPmj_4eG_RX-U8UZ2cU3rOZhiiMmKhxb7RmXqphrb3UXBf3pD9YzketeTTLzw5yg1laaGG6x0kU5IPCaEnmJcBTllOJSM3ersoDLz0Pz4Ly1xUYNzGvpGYrGh10Yr5BA5SQPcwsvJT6S9lQjAerkmUve0y6Sy6xGo9ot2OYgxqsQS1oWH3yCBHeI")'}}
          ></div>
          <div className="absolute bottom-0 right-0 size-3 rounded-full bg-green-500 border-2 border-surface-light dark:border-surface-dark"></div>
        </div>
        <div className="flex flex-col">
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Sarah Jenkins</h2>
          <p className="text-slate-500 dark:text-[#9b92c9] text-xs font-medium">Đang hoạt động</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center justify-center size-10 rounded-lg hover:bg-gray-100 dark:hover:bg-[#292348] text-slate-600 dark:text-white transition-colors cursor-pointer">
          <span className="material-symbols-outlined">call</span>
        </button>
        <button className="flex items-center justify-center size-10 rounded-lg hover:bg-gray-100 dark:hover:bg-[#292348] text-slate-600 dark:text-white transition-colors cursor-pointer">
          <span className="material-symbols-outlined">videocam</span>
        </button>
        <div className="w-px h-6 bg-gray-300 dark:bg-[#292348] mx-1"></div>
        <button className="flex items-center justify-center size-10 rounded-lg hover:bg-gray-100 dark:hover:bg-[#292348] text-slate-600 dark:text-white transition-colors cursor-pointer">
          <span className="material-symbols-outlined">info</span>
        </button>
      </div>
    </header>
  );
}
