import { fetchPrayerTimes } from '@/lib/prayer-api';
import { getDailyVerse, getDailyDhikr, getDailyAsma } from '@/lib/daily-data';
import { ThresholdSection } from '@/components/mosque/ThresholdSection';
import { PrayerTimesSection } from '@/components/mosque/PrayerTimesSection';
import { VersetDuJourSection } from '@/components/mosque/VersetDuJourSection';
import { ZikrDuJourSection } from '@/components/mosque/ZikrDuJourSection';
import { NomDeDieuSection } from '@/components/mosque/NomDeDieuSection';
import { CalendrierIslamiqueSection } from '@/components/mosque/CalendrierIslamiqueSection';
import { KhutbahSection } from '@/components/mosque/KhutbahSection';
import { CommunitySection } from '@/components/mosque/CommunitySection';
import { HistorySection } from '@/components/mosque/HistorySection';
import { ContactSection } from '@/components/mosque/ContactSection';
import { NavigationDots } from '@/components/mosque/NavigationDots';

export default async function Home() {
  let prayerData = null;
  let prayerError = false;

  try {
    prayerData = await fetchPrayerTimes();
  } catch {
    prayerError = true;
  }

  const verse = getDailyVerse();
  const dhikr = getDailyDhikr();
  const asma  = getDailyAsma();

  return (
    <>
      <NavigationDots />

      <ThresholdSection timings={prayerData?.timings} />

      <PrayerTimesSection
        data={prayerData ?? undefined}
        timings={prayerData?.timings}
        error={prayerError}
      />

      <VersetDuJourSection verse={verse} />

      <ZikrDuJourSection dhikr={dhikr} />

      <NomDeDieuSection asma={asma} />

      <CalendrierIslamiqueSection data={prayerData ?? undefined} />

      <KhutbahSection />

      <CommunitySection />

      <HistorySection />

      <ContactSection />
    </>
  );
}

