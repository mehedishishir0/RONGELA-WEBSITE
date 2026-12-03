import { SITE_CONFIG } from "@/config/site";

export function AnnouncementBar() {
  return (
    <div className="bg-aurelia-announcement w-full px-4 py-2 text-white">
      <div className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-[11px] font-medium leading-[14px] tracking-[1.1px]">
        <span>{SITE_CONFIG.announcementLeft}</span>
        <span aria-hidden="true" className="text-[#D6B77A]">
          ✦
        </span>
        <span>{SITE_CONFIG.announcementRight}</span>
      </div>
    </div>
  );
}
