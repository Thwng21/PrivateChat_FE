'use client';

export default function SidebarHeader() {
  return (
    <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-border-dark/50">
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="relative">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 border-2 border-white dark:border-[#292348]" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuACAAyo3bfD9ySnRjKGn0xZn7ICBEVqeUSzbktVmrv1_RWSYDUxzrUpcsnwmrh21Tx4QajrdI2qsxaRRczbyFwFaKtcj6MHwr5W_v6h4GZ9UlL_hztriEQz_2TrEdZIpRWWWgHWBFpyLjp-g2KtAeIPownF0pm5gUR15QjHp571d8PyFZ28ACgCbXwwB0h5u-Arn7kbV4_NWzte30CjUstToWYLUvPTbh_vdFRQt9L4zMwzC50xAW2SAN0RLzMfF3joutB6p8--3tE")'}}
          >
          </div>
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-white dark:border-sidebar-dark"></span>
        </div>
        <div className="flex flex-col">
          <p className="text-slate-900 dark:text-white text-base font-bold leading-tight group-hover:text-primary transition-colors">
            Alex Johnson
          </p>
          <p className="text-slate-500 dark:text-text-secondary text-xs font-medium">
            Trực tuyến
          </p>
        </div>
      </div>
      <button className="text-slate-400 dark:text-text-secondary hover:text-primary transition-colors cursor-pointer">
        <span className="material-symbols-outlined text-[20px]">more_vert</span>
      </button>
    </div>
  );
}
