interface PartnerLogoProps {
  name: string;
  logo?: string;
  tier?: 'title' | 'platinum' | 'gold' | 'silver';
  href?: string;
}

export default function PartnerLogo({ name, logo, tier = 'gold', href }: PartnerLogoProps) {
  const sizeClasses = {
    title: 'h-20',
    platinum: 'h-16',
    gold: 'h-12',
    silver: 'h-10',
  };

  const content = logo ? (
    <img 
      src={logo} 
      alt={name} 
      className={`${sizeClasses[tier]} w-auto object-contain filter grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300`}
    />
  ) : (
    <span className={`font-serif text-white/60 hover:text-gps-gold transition-colors ${
      tier === 'title' ? 'text-3xl' : tier === 'platinum' ? 'text-2xl' : 'text-xl'
    }`}>
      {name}
    </span>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    );
  }

  return <div>{content}</div>;
}
