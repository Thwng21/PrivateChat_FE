'use client';

import CallHeader from '../../components/call/CallHeader';
import ControlBar from '../../components/call/ControlBar';
import VideoTile from '../../components/call/VideoTile';

const participants = [
  {
    id: 1,
    name: "Sarah Chen",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1KGQUxHlo37vmBRSr2JsRFuXJijHdwsrWsVYVbXXoR3euWjwaAnTS9P2106CNAsAoFc372X-V7WaTtmN2lhgkOz_ycAoU2TRitffVL7hd9DlY-XTFVbCSQrZhskt0j4ZzjixXyEld4PNfyJOrXBokahA1PeVKWeLHubn2i-RXR2piUmGuIWLXgURFhgiq9vuNFNkuIFZgOXzSS-J0Qbg5z4zfNlhCh57QoCXC-K5wjHwJ_zJInby0ZUm5qhVXM3T2QnVsP559Cq0",
    isSpeaking: true
  },
  {
    id: 2,
    name: "Mike Ross",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBggG1wWVCQJucsFNiNppJXwdR-mRx_TbGCE3aQyCZ2WBUP19H6Ea74ncuhJPJF4wpEyGXFjXbWzbC1ZomLDd1QpwZ9yYgpNJELW1gMMJwx5jjiVsrK89PpKqimZ_KwTBcyp3tz_IfQmv194RBNl_wbhZ2588rjKAb81lvMNdgCT4OF0I0oj7jFWK3FkL6GqsNL9nl2xOmNwEX43haNEukGr5j-kXV5VZ-Cd0-2L9rKf2NeWg7D1ZclFd-AesMkoevCxXc25BxVcOg",
    isMe: true,
    isMuted: true
  },
  {
    id: 3,
    name: "Alex T.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7F3xT0I8OMhYueg4GNu-ffG88HOeJmLbz9SwNbbA3fFkAygeLGvzwWmA38EsaZ1qjTzF_hhkvBlfFzfNIyQ69XiXuQJ_aIO6kRzsOxTZGel26DX4poK14EpZwN1BDIbNwB6IMSrub-Agqt94eO7ARBC5cP-MvyR4yLqz_NbU7ti1GNMBBrENaPIxG7X10KtvFroKZz8XlokcQPjgQ4RIGnDYCD-X2QboJihC3F17lu3BM_FF9ylfeA5Kmhf367WVvAXdnSOblPzo"
  },
  {
    id: 4,
    name: "Design Lead",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCo4iifnhufmFdEKHrnA4axHQGGHhmMgSptMrMH1Bmcsq_PrTjcWzhZpEREuWrnrgDBPgbyskha4vjdsFrUfO1lvulcKYrLcfDamQUyAG1fjMF-BMJNZcouSdPZlBFqBqH87sZAuqdKSjuH3VV9IZfmcEhwBKK5A-AuKGBfOHWqFEGVIax8YFVOYErtygL73RtxWQo-bEX9dI4lWC8kNrUvuxgFIjV4qFjTgK6nudEX8xmDpWaXKCadDd8CTbyw5D3yov7Tv_HUwQw"
  },
  {
    id: 5,
    name: "John D.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcFJJsYnroubW87OxrCZPq-8R2Q60NVqyXAWj-EmkFPHHBdYbeKb5gbbvVgsQJ1Xg0AuBNsDf97vJgRNGHesHrI6c109ZgDoGlo0D3wVcqef_dMamshER8qCfPb39hFxVf-RVDE5OKYSZI5TD8vDK8Zx-ViZf7chiW9fOc4czhYgZ20Qz64gBINIwUW14yHkxj26Gnsv2HGASRom1N16kEg2B5CI28ZHDbRRmbojiPfTAKluMVx32UrcXfQY8CvH3Je-rKgNzEcJg",
    isMuted: true
  },
  {
    id: 6,
    name: "Kelly P.",
    initials: "KP",
    isVideoOff: true
  }
];

export default function VideoCallPage() {
  return (
    <div className="bg-[#0b0e14] dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-hidden h-screen w-full flex flex-col relative">
      <CallHeader />
      
      {/* Main Content Area: Video Grid */}
      <main className="flex-1 relative p-4 pt-20 pb-24 overflow-y-auto w-full max-w-[1600px] mx-auto flex flex-col justify-center">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 h-full max-h-[85vh]">
          {participants.map(participant => (
            <VideoTile 
              key={participant.id}
              name={participant.name}
              image={participant.image}
              isSpeaking={participant.isSpeaking}
              isMe={participant.isMe}
              isMuted={participant.isMuted}
              isVideoOff={participant.isVideoOff}
              initials={participant.initials}
            />
          ))}
        </div>
      </main>

      <ControlBar />
    </div>
  );
}
