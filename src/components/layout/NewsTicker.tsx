import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { SWAHILIPOT_SOCIALS } from '@/data/socialLinks';
import { useFeaturedArticles } from '@/hooks/useMedia';

const SOCIALS = [
  { icon: FaYoutube, href: SWAHILIPOT_SOCIALS.youtube, label: 'YouTube' },
  { icon: FaXTwitter, href: SWAHILIPOT_SOCIALS.x, label: 'X' },
  { icon: FaInstagram, href: SWAHILIPOT_SOCIALS.instagram, label: 'Instagram' },
  { icon: FaFacebook, href: SWAHILIPOT_SOCIALS.facebook, label: 'Facebook' },
  {
    icon: FaWhatsapp,
    href: SWAHILIPOT_SOCIALS.whatsapp,
    label: 'WhatsApp Channel',
  },
];

const NewsTicker = () => {
  const { data: articles = [] } = useFeaturedArticles(5);
  // Even count so the -50% loop is seamless; enough copies that a few headlines still fill wide screens
  const copies = articles.length ? 2 * Math.ceil(6 / articles.length) : 0;

  return (
    <div
      className='news-ticker relative flex min-h-8 md:min-h-9 w-full items-stretch bg-[#1b1f68] text-white overflow-hidden border-b border-white/10'
      role='region'
      aria-label='Featured news'
    >
      {/* Fixed label */}
      <div className='flex items-center gap-2 bg-[#00aeef] px-3 md:px-4 shrink-0 z-10'>
        <span className='relative flex h-2 w-2'>
          <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-white/70' />
          <span className='relative inline-flex h-2 w-2 rounded-full bg-white' />
        </span>
        <span className='text-[11px] md:text-xs font-bold uppercase tracking-widest whitespace-nowrap'>
          Featured News
        </span>
      </div>

      {/* Scrolling strip */}
      <div className='relative flex-1 overflow-hidden'>
        <div className='animate-news-ticker flex w-max items-center'>
          {Array.from({ length: copies }, (_, copy) => (
            <div
              key={copy}
              className='flex items-center'
              aria-hidden={copy > 0}
            >
              {articles.map((article) => (
                <span key={article.slug} className='flex items-center'>
                  <Link
                    to={`/news/${article.slug}`}
                    className='whitespace-nowrap py-2 text-xs md:text-sm text-white/90 hover:text-white transition-colors'
                    tabIndex={copy > 0 ? -1 : 0}
                  >
                    {article.title}
                  </Link>
                  <span className='px-5 text-[#00aeef] text-[9px]' aria-hidden>
                    ●
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Official socials */}
      <div className='hidden md:flex items-center gap-3 px-4 border-l border-white/15 shrink-0 z-10'>
        {SOCIALS.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`Swahilipot FM on ${label}`}
            className='text-white/70 hover:text-[#00aeef] transition-colors'
          >
            <Icon className='h-3.5 w-3.5' />
          </a>
        ))}
      </div>
    </div>
  );
};

export default NewsTicker;
