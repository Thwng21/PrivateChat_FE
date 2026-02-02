'use client';

export default function WelcomeScreen() {
  return (
    <div className="flex-1 flex flex-col relative bg-slate-50 dark:bg-background-dark">
      {/* Top Toolbar */}
      <header className="h-16 px-8 flex items-center justify-end border-b border-transparent dark:border-transparent">
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full text-slate-400 dark:text-text-secondary hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 rounded-full text-slate-400 dark:text-text-secondary hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer">
            <span className="material-symbols-outlined">help</span>
          </button>
        </div>
      </header>

      {/* Welcome Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center pb-24">
        {/* Illustration */}
        <div className="mb-10 relative">
          <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div 
            className="relative h-64 w-64 bg-contain bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCH6tAWPHnaDSEVOL_DqF4E-Qo2K7q-2iLIAN8p24cHxdl2e3WymalOZcAMKWnJ0coJIvfMEcg7wfTClzXEX8IJVk4etL8rYLJ2nAeRisLcKCmLPVtgXbhOijo2_1guurbF9zBgjvyMHx3vdh13Wd1da8YGh4_9V8ZEAkdMJYWxAUqaeuAuKQ9gSWVzjRfA5ogPJOhwqkTwkjILX6_LM6vS3rUmwLlcREHA3TClZ2cdjal4aOXlUkiOkvbh810W-zakysOEtSffT9U')",
              maskImage: "radial-gradient(circle, black 60%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(circle, black 60%, transparent 100%)"
            }}
          >
          </div>
        </div>

        {/* Text */}
        <div className="max-w-md space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Chào mừng đến với TTChat
          </h1>
          <p className="text-slate-500 dark:text-text-secondary text-lg leading-relaxed">
            Chọn một cuộc hội thoại từ danh sách hoặc bắt đầu cuộc trò chuyện mới để kết nối với nhóm của bạn.
          </p>
        </div>

        {/* CTA Button */}
        <div className="mt-10">
          <button className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-lg bg-primary px-8 font-medium text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-primary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark cursor-pointer">
            <span className="material-symbols-outlined mr-2 transition-transform group-hover:-translate-x-1 group-hover:scale-110">add_comment</span>
            <span className="relative">Bắt đầu trò chuyện mới</span>
          </button>
        </div>
      </div>
    </div>
  );
}
