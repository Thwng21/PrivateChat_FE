'use client';

interface VideoTileProps {
  name: string;
  image?: string;
  isSpeaking?: boolean;
  isMuted?: boolean;
  isVideoOff?: boolean;
  isMe?: boolean;
  initials?: string;
}

export default function VideoTile({ 
  name, 
  image, 
  isSpeaking = false, 
  isMuted = false, 
  isVideoOff = false, 
  isMe = false,
  initials 
}: VideoTileProps) {
  return (
    <div className={`relative group bg-[#1a2332] rounded-xl overflow-hidden shadow-lg transition-all ${isSpeaking ? 'ring-2 ring-primary' : 'border border-[#232f48]'}`}>
      {!isVideoOff && image ? (
        <img 
          alt={name} 
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
          src={image}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#232f48] to-[#111722]"></div>
            <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                {initials || name.charAt(0)}
            </div>
            </div>
        </div>
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
      
      {/* Audio Visualizer / Speaking Indicator */}
      {isSpeaking && (
        <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-md rounded-full p-1.5 animate-pulse">
          <span className="material-symbols-outlined text-white text-[16px] block">mic</span>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
        <div>
          <p className="text-white text-sm font-bold shadow-black drop-shadow-md">
            {name} {isMe && '(Bạn)'}
          </p>
          {isSpeaking && <p className="text-primary text-xs font-medium">Đang nói...</p>}
        </div>
        
        <div className="flex gap-2">
            {/* Status Icons */}
            {isMuted && (
                <div className="bg-black/40 rounded-full p-1 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-white/50 text-[14px] block">mic_off</span>
                </div>
            )}
             {isVideoOff && (
                <div className="bg-black/40 rounded-full p-1 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-red-400 text-[14px] block">videocam_off</span>
                </div>
            )}

            {/* Hover Actions */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                <button className="p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm cursor-pointer">
                    <span className="material-symbols-outlined text-[16px]">push_pin</span>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}
