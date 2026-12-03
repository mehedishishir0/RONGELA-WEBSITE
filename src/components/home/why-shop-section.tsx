import { Gem, Lock, RotateCcw, ShieldCheck, Truck } from "lucide-react";

import { Container } from "@/components/layout/container";
import { TRUST_PILLARS, type TrustPillar } from "@/data/homepage.data";

const PILLAR_ICONS: Record<TrustPillar["icon"], typeof ShieldCheck> = {
  shield: ShieldCheck,
  gem: Gem,
  lock: Lock,
  rotate: RotateCcw,
  truck: Truck,
};

export function WhyShopSection() {
  return (
    <section id="why-shop" className="pt-16">
      <Container>
        <div className="grid grid-cols-1 gap-6 border-b border-[#E2D5D8] py-8 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <div key={pillar.id} className="flex flex-col items-start gap-2">
                <Icon className="h-6 w-6 stroke-[1.5] text-[#632D42]" />
                <h3 className="text-[14px] font-medium leading-5 tracking-[0.1px] text-[#292426]">
                  {pillar.title}
                </h3>
                <p className="text-[12px] font-normal leading-[18px] tracking-[0.1px] text-[#514347]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
