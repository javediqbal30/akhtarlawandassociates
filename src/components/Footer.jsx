import { Link } from 'react-router-dom';
import { FiInstagram, FiMail, FiPhoneCall, FiArrowUpRight } from 'react-icons/fi';
import logo from '../assets/logo-white.png';
import { CALCULATORS_PATH, calculatorBySlug, calculatorPath } from '../data/calculators';

const footerCalculators = [
  'salary-tax-calculator',
  'freelancer-tax-calculator',
  'property-purchase-tax-calculator',
  'capital-gains-tax-property-calculator',
  'sales-tax-calculator',
  'filer-vs-non-filer-tax-calculator',
].map((slug) => calculatorBySlug[slug]);

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand text-paper pt-20 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.1fr_1fr] gap-12 pb-14 border-b border-white/10">
          <div>
            <Link to="/" className="inline-block mb-5" aria-label="Akhtar Law & Associates, home">
              <img src={logo} alt="Akhtar Law & Associates" width="1120" height="180" loading="lazy" decoding="async" className="h-12 md:h-14 w-auto" />
            </Link>
            <p className="text-sage max-w-xs text-sm leading-relaxed">
              Tax and corporate law firm. Income tax, sales tax, business registration
              and FBR notice defense for individuals and businesses across Pakistan.
            </p>
            <p className="font-mono text-lime text-xs tracking-[0.2em] uppercase mt-5">We Defend What You Earn</p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-sage mb-4">Navigate</h2>
            <ul className="space-y-2.5 text-sm">
              {[['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], [CALCULATORS_PATH, 'Calculators'], ['/insights', 'Insights'], ['/blog', 'Blog'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}><Link to={to} className="link-underline hover:text-lime transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-sage mb-4">Services</h2>
            <ul className="space-y-2.5 text-sm text-paper/85">
              <li>Income Tax Filing</li>
              <li>FBR Notice Defense</li>
              <li>Business Registration</li>
              <li>SECP Company Registration</li>
              <li>Freelancer &amp; IT Export</li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-sage mb-4">Tax Calculators</h2>
            <ul className="space-y-2.5 text-sm">
              {footerCalculators.map((c) => (
                <li key={c.slug}>
                  <Link to={calculatorPath(c.slug)} className="link-underline text-paper/85 hover:text-lime transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link to={CALCULATORS_PATH} className="inline-flex items-center gap-1 text-lime font-mono text-xs uppercase tracking-wide group">
                  All calculators <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-sage mb-4">Contact</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:03007535050" className="flex items-center gap-2 hover:text-lime transition-colors">
                  <FiPhoneCall size={15} /> 0300-7535050
                </a>
              </li>
              <li>
                <a href="mailto:advjawadch@gmail.com" className="flex items-center gap-2 hover:text-lime transition-colors">
                  <FiMail size={15} /> advjawadch@gmail.com
                </a>
              </li>
              <li>
                <a href="https://instagram.com/akht_arlaw" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-lime transition-colors">
                  <FiInstagram size={15} /> @akht_arlaw
                </a>
              </li>
              <li className="pt-2">
                <Link to="/contact" className="inline-flex items-center gap-1 text-lime font-mono text-xs uppercase tracking-wide group">
                  Book a call <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-7 text-xs text-sage font-mono">
          <p>&copy; {year} Akhtar Law &amp; Associates. All rights reserved.</p>
          <p>Lahore, Islamabad, Bahawalpur, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
