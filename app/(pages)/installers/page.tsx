import {
  installerAbans,
  installerAOne,
  installerBethel,
  installerCne,
  installerCpc,
  installerEco,
  installerExpert,
  installerGlory,
  installerGreen,
  installerHayleys,
  installerManulas,
  installerPestFree,
  installerPower,
  installersHero,
  installersHeroMobile,
  installerUnited,
} from '@/public/assets';
import type { Metadata } from 'next';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import Callout from '../../components/callout';
import PageHero from '../../components/page-hero';
import Section from '../../components/section';

export const metadata: Metadata = { title: 'Certified installers' };

type Installer = {
  name: string;
  location?: string;
  logo?: StaticImageData;
  initials?: string;
};

const installers: Installer[] = [
  { name: 'A One Pest Solution', location: 'Rathmalana', logo: installerAOne },
  { name: 'Abans Pest Control', location: 'Colombo 05', logo: installerAbans },
  { name: 'Bethel Pest Control', location: 'Angoda', logo: installerBethel },
  { name: 'CNE Pest Control', location: 'Malabe', logo: installerCne },
  { name: 'Eco Service (Pvt) Ltd', location: 'Nugegoda', logo: installerEco },
  { name: 'Expert Pest Solution', location: 'Seeduwa', logo: installerExpert },
  { name: 'Glory Pest Solution', logo: installerGlory },
  { name: 'Green Pest Management', location: 'Ragama', logo: installerGreen },
  {
    name: 'Hayleys Pest Management',
    location: 'Colombo 10',
    logo: installerHayleys,
  },
  {
    name: 'Manulas Pest Control and Fumigation',
    location: 'Piliyandala',
    logo: installerManulas,
  },
  { name: 'Pest Free Living', location: 'Ja-Ela', logo: installerPestFree },
  { name: 'Power Pest Control', location: 'Wattala', logo: installerPower },
  { name: 'Termite.com', initials: 'TC' },
  {
    name: 'United Pest Management',
    location: 'Pasyala',
    logo: installerUnited,
  },
];

const card = 'flex flex-col gap-3 rounded-r border border-line bg-bg p-6';
const badge =
  'self-start rounded-[3px] px-2.25 py-1 font-mono text-[0.7rem] tracking-[0.08em] uppercase';
const logoBox =
  'flex h-24 items-center justify-center overflow-hidden rounded-r px-4 py-3';
const monoLogo = `${logoBox} bg-chip font-sans text-[1.6rem] font-extrabold tracking-[0.04em] text-chip-fg`;

export default function InstallersPage() {
  return (
    <>
      <PageHero
        eyebrow="Certified installer directory"
        title="Installed by people trained on the system."
        lead="Certified installers lay, connect and charge Termipore to the manufacturer's guidelines. Contact one directly, or send an enquiry and we'll connect you with the nearest installer."
        image={installersHero}
        mobileImage={installersHeroMobile}
        mobileBackdrop="#040d3b"
        mobileClear={0.66}
      />

      <Section>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
          <article className={card}>
            <div className={`${logoBox} bg-chip`}>
              <Image
                src={installerCpc}
                alt="Ceylon Pest Control Company logo"
                className="h-auto max-h-full w-auto max-w-full object-contain"
              />
            </div>
            <span className={`${badge} bg-accent text-white`}>
              Authorised distributor
            </span>
            <h3>Ceylon Pest Control Company</h3>
            <p className="text-[0.9rem] text-muted">
              Island-wide. Pest control specialists since 1967.
            </p>
            <div className="flex flex-col gap-0.5 font-mono text-[0.85rem] text-fg">
              <span>0777 367 719</span>
              <span>info@termipore.lk</span>
            </div>
          </article>

          {installers.map(({ name, location, logo, initials }) => (
            <article key={name} className={card}>
              {logo ? (
                <div className={`${logoBox} bg-white`}>
                  <Image
                    src={logo}
                    alt={`${name} logo`}
                    className="h-auto max-h-full w-auto max-w-full object-contain"
                  />
                </div>
              ) : (
                <div className={monoLogo} aria-hidden="true">
                  {initials}
                </div>
              )}
              <span className={`${badge} bg-chip text-chip-fg`}>
                Certified installer
              </span>
              <h3>{name}</h3>
              <p className="text-[0.9rem] text-muted">
                {location
                  ? `Based in ${location}.`
                  : 'Coverage details coming soon.'}
              </p>
              <Link
                href="/contact"
                className="mt-auto font-semibold text-accent-ink no-underline hover:underline"
              >
                Enquire via Termipore →
              </Link>
            </article>
          ))}
        </div>

        <Callout
          className="mt-8"
          title="Check before work starts"
          text="Ask your installer to show the QR code on each roll delivered to site. It confirms the pipe is genuine Termipore."
        />
      </Section>
    </>
  );
}
