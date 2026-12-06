import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AppIcon from '@/components/AppIcon';
import AppLogo from '@/components/AppLogo';
import { useI18n } from '@/composables/useI18n';
import { useTheme } from '@/composables/useTheme';

interface SharedSchool {
    brand_name_en?: string | null;
    brand_name_bn?: string | null;
    address?: string | null;
    phone?: string | null;
    email?: string | null;
    website?: string | null;
    logo_url?: string | null;
}

interface LandingProps {
    stats: {
        students: number;
    };
}

const MODULES = [
    { key: 'admissions', icon: 'graduation-cap' },
    { key: 'attendance', icon: 'check-circle' },
    { key: 'exams', icon: 'file-text' },
    { key: 'fees', icon: 'wallet' },
    { key: 'routines', icon: 'calendar' },
    { key: 'notices', icon: 'megaphone' },
    { key: 'documents', icon: 'award' },
    { key: 'access', icon: 'shield' },
] as const;

const ROLES = [
    { key: 'admin', icon: 'shield' },
    { key: 'headmaster', icon: 'briefcase' },
    { key: 'teacher', icon: 'book-open' },
    { key: 'student', icon: 'graduation-cap' },
    { key: 'parent', icon: 'users' },
    { key: 'staff', icon: 'key' },
] as const;

const HIGHLIGHTS = [
    { key: 'bilingual', icon: 'globe' },
    { key: 'bangladesh', icon: 'award' },
    { key: 'biometric', icon: 'check-circle' },
    { key: 'documents', icon: 'file-text' },
    { key: 'security', icon: 'shield' },
    { key: 'anywhere', icon: 'wifi' },
] as const;

const STEPS = [
    { key: 'setup', icon: 'briefcase' },
    { key: 'invite', icon: 'users' },
    { key: 'run', icon: 'calendar' },
] as const;

const NAV_LINKS = [
    { href: '#overview', key: 'nav_overview' },
    { href: '#modules', key: 'nav_modules' },
    { href: '#why', key: 'nav_why' },
    { href: '#roles', key: 'nav_roles' },
    { href: '#contact', key: 'nav_contact' },
] as const;

/** Hairline with a blue diamond - the page's recurring section marker. */
function Rule({ className = '' }: { className?: string }) {
    return (
        <span
            aria-hidden="true"
            className={`inline-flex items-center gap-2 ${className}`}
        >
            <span className="h-px w-8 bg-[var(--lp-accent-soft)]" />
            <span className="h-1 w-1 rotate-45 bg-[var(--lp-accent)]" />
        </span>
    );
}

export default function Landing({ stats }: LandingProps) {
    const page = usePage();
    const shared = page.props as Record<string, unknown>;
    const { t, bi, formatNumber, locale, setLocale } = useI18n();
    const { theme, toggle } = useTheme();

    const school = (shared.school as SharedSchool) ?? {};
    const brandName =
        bi(school.brand_name_en, school.brand_name_bn) || 'Pathshala SMS';
    const studentName = bi('Ayesha Rahman', 'আয়েশা রহমান');
    const studentClass = bi('Class 10 · Section A', 'দশম শ্রেণি · শাখা ক');
    const currentYear = new Date().getFullYear();
    const isBangla = locale === 'bn';

    const [menuOpen, setMenuOpen] = useState(false);

    const valueItems = [
        { value: 8, label: t('landing.value_modules') },
        { value: 6, label: t('landing.value_roles') },
        { value: 2, label: t('landing.value_languages') },
        { value: 1, label: t('landing.value_record') },
    ];

    // "Book a demo" opens the sign-in screen with the demo accounts expanded,
    // so the visitor can step into a real role instead of hitting a mail client.
    const demoHref = '/login?demo=1';

    const recordNo = `${formatNumber(currentYear)}/${formatNumber('0640')}`;

    return (
        <div className="min-h-screen bg-[var(--lp-paper)] text-[var(--lp-ink)] selection:bg-[var(--lp-accent)] selection:text-[var(--lp-paper-soft)]">
            <Head title={`${brandName} — ${t('landing.eyebrow')}`}>
                <meta
                    name="description"
                    content={t('landing.hero_body_fallback')}
                />
            </Head>

            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-[var(--lp-line)] bg-[var(--lp-paper)]/85 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-10">
                    <Link href="/" className="flex min-w-0 items-center gap-3">
                        <AppLogo
                            src={school.logo_url}
                            name={brandName}
                            size="md"
                            className="shrink-0"
                        />
                        <span className="min-w-0">
                            <span className="block truncate font-serif text-lg leading-tight tracking-tight sm:text-xl">
                                {brandName}
                            </span>
                            <span className="hidden text-[10px] font-semibold tracking-[0.22em] text-[var(--lp-faint)] uppercase sm:block">
                                {t('landing.eyebrow')}
                            </span>
                        </span>
                    </Link>

                    <nav
                        aria-label={t('landing.nav_primary')}
                        className="hidden items-center gap-7 xl:flex"
                    >
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="group relative py-2 text-[13px] font-medium tracking-wide text-[var(--lp-muted)] transition hover:text-[var(--lp-ink)]"
                            >
                                {t(`landing.${link.key}`)}
                                <span className="absolute inset-x-0 bottom-0 h-px w-full origin-left scale-x-0 bg-[var(--lp-accent)] transition-transform duration-300 group-hover:scale-x-100" />
                            </a>
                        ))}
                    </nav>

                    <div className="flex shrink-0 items-center gap-2">
                        <div
                            className="inline-flex items-center rounded-full border border-[var(--lp-line)] p-0.5 text-[11px] font-semibold"
                            role="group"
                            aria-label={t('site.language')}
                        >
                            {(['en', 'bn'] as const).map((code) => (
                                <button
                                    key={code}
                                    type="button"
                                    aria-pressed={locale === code}
                                    onClick={() => setLocale(code)}
                                    className={`rounded-full px-2.5 py-1 transition ${
                                        locale === code
                                            ? 'bg-[var(--lp-ink)] text-[var(--lp-paper-soft)]'
                                            : 'text-[var(--lp-muted)] hover:text-[var(--lp-ink)]'
                                    }`}
                                >
                                    {code === 'en' ? 'EN' : 'বাং'}
                                </button>
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={toggle}
                            aria-label={
                                theme === 'dark'
                                    ? t('landing.theme_light')
                                    : t('landing.theme_dark')
                            }
                            title={
                                theme === 'dark'
                                    ? t('landing.theme_light')
                                    : t('landing.theme_dark')
                            }
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--lp-line)] text-[var(--lp-muted)] transition hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent)]"
                        >
                            <AppIcon
                                name={theme === 'dark' ? 'sun' : 'moon'}
                                className="h-4 w-4"
                            />
                        </button>
                        <Link
                            href="/login"
                            className="ml-1 hidden h-10 items-center gap-1.5 rounded-full bg-[var(--lp-ink)] px-4 text-[13px] font-semibold text-[var(--lp-paper-soft)] transition hover:bg-[var(--lp-ink-soft)] sm:inline-flex"
                        >
                            {t('landing.sign_in')}
                            <AppIcon
                                name="arrow-right"
                                className="h-3.5 w-3.5"
                            />
                        </Link>
                        <button
                            type="button"
                            onClick={() => setMenuOpen((open) => !open)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--lp-line)] text-[var(--lp-ink)] transition hover:border-[var(--lp-accent)] xl:hidden"
                            aria-label={t('landing.menu')}
                            aria-expanded={menuOpen}
                            aria-controls="landing-mobile-nav"
                        >
                            <AppIcon
                                name={menuOpen ? 'close' : 'menu'}
                                className="h-5 w-5"
                            />
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <div
                        id="landing-mobile-nav"
                        className="border-t border-[var(--lp-line)] bg-[var(--lp-paper)] xl:hidden"
                    >
                        <nav
                            aria-label={t('landing.nav_primary')}
                            className="mx-auto grid max-w-7xl gap-1 px-5 py-4 sm:px-8"
                        >
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--lp-muted)] transition hover:bg-[var(--lp-accent-tint)] hover:text-[var(--lp-ink)]"
                                >
                                    {t(`landing.${link.key}`)}
                                </a>
                            ))}
                            <Link
                                href="/login"
                                className="mt-2 inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--lp-ink)] px-4 text-sm font-semibold text-[var(--lp-paper-soft)]"
                            >
                                {t('landing.sign_in')}
                                <AppIcon
                                    name="arrow-right"
                                    className="h-3.5 w-3.5"
                                />
                            </Link>
                        </nav>
                    </div>
                )}
            </header>

            {/* Hero */}
            <section
                id="overview"
                className="relative scroll-mt-24 overflow-hidden"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            'radial-gradient(55% 55% at 78% 8%, var(--lp-glow), transparent 68%)',
                    }}
                />
                <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-20 lg:pb-24">
                    <div className="min-w-0 lg:col-span-7 lg:pr-6">
                        <div className="landing-rise flex flex-wrap items-center gap-x-3 gap-y-2 text-[10.5px] font-semibold tracking-[0.22em] text-[var(--lp-faint)] uppercase">
                            <span className="inline-flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
                                {t('landing.eyebrow')}
                            </span>
                            <span className="h-3 w-px bg-[var(--lp-line)]" />
                            <span>{t('landing.hero_badge')}</span>
                        </div>

                        <h1 className="landing-display landing-rise mt-7 font-serif text-[clamp(2.75rem,6.4vw,5.35rem)] font-normal">
                            <span className="block">
                                {t('landing.hero_line_one')}
                            </span>
                            <span
                                className={`mt-1 block text-[var(--lp-accent)] ${
                                    isBangla ? '' : 'italic'
                                }`}
                            >
                                {t('landing.hero_line_two')}
                            </span>
                        </h1>

                        <p
                            className="landing-rise mt-7 max-w-xl text-base leading-[1.75] text-[var(--lp-muted)] sm:text-lg"
                            style={{ animationDelay: '90ms' }}
                        >
                            {t('landing.hero_body_fallback')}
                        </p>

                        <div
                            className="landing-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
                            style={{ animationDelay: '150ms' }}
                        >
                            <Link
                                href={demoHref}
                                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm font-semibold text-[var(--lp-paper-soft)] transition hover:-translate-y-0.5 hover:bg-[var(--lp-ink-soft)] focus:ring-2 focus:ring-[var(--lp-accent)] focus:ring-offset-2 focus:ring-offset-[var(--lp-paper)] focus:outline-none active:translate-y-0"
                            >
                                {t('landing.cta_demo')}
                                <AppIcon
                                    name="arrow-right"
                                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                            <a
                                href="#modules"
                                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] px-6 text-sm font-semibold text-[var(--lp-ink)] transition hover:border-[var(--lp-accent)] hover:bg-[var(--lp-accent-tint)]"
                            >
                                {t('landing.cta_explore')}
                                <AppIcon
                                    name="arrow-down"
                                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                                />
                            </a>
                        </div>

                        <p
                            className="landing-rise mt-7 text-[11px] font-medium tracking-[0.08em] text-[var(--lp-faint)]"
                            style={{ animationDelay: '220ms' }}
                        >
                            {t('landing.hero_note')}
                        </p>
                    </div>

                    {/* Student record specimen */}
                    <div className="relative min-w-0 lg:col-span-5">
                        {/* Registry seal behind the specimen: concentric hairlines
                            with a ring of ticks, like an embossed school stamp. */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-1/2 w-[calc(100%+9rem)] max-w-[40rem] -translate-x-1/2 -translate-y-1/2 sm:w-[calc(100%+14rem)]"
                        >
                            <svg
                                viewBox="0 0 800 800"
                                fill="none"
                                className="h-auto w-full text-[var(--lp-line)]"
                            >
                                <circle
                                    cx="400"
                                    cy="400"
                                    r="388"
                                    stroke="currentColor"
                                    strokeWidth="1.25"
                                />
                                <circle
                                    cx="400"
                                    cy="400"
                                    r="338"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                    strokeDasharray="2 9"
                                    opacity="0.8"
                                />
                                {Array.from({ length: 72 }, (_, i) => {
                                    const angle = (i * 5 * Math.PI) / 180;
                                    const major = i % 6 === 0;
                                    const r1 = major ? 352 : 364;
                                    const r2 = 384;
                                    return (
                                        <line
                                            key={i}
                                            x1={400 + r1 * Math.cos(angle)}
                                            y1={400 + r1 * Math.sin(angle)}
                                            x2={400 + r2 * Math.cos(angle)}
                                            y2={400 + r2 * Math.sin(angle)}
                                            stroke="currentColor"
                                            strokeWidth={major ? 1.5 : 1}
                                            opacity={major ? 0.9 : 0.55}
                                        />
                                    );
                                })}
                            </svg>
                        </div>

                        <div
                            className="landing-rise relative mx-auto w-full max-w-[430px]"
                            style={{ animationDelay: '120ms' }}
                        >
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 translate-x-2.5 translate-y-3 -rotate-[2.5deg] rounded-[22px] border border-[var(--lp-line)] bg-[var(--lp-paper-deep)]"
                            />

                            <div className="relative overflow-hidden rounded-[22px] bg-[var(--lp-card)] text-[var(--lp-card-ink)] shadow-[0_30px_70px_-40px_rgba(15,19,23,0.65)] ring-1 ring-white/10">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 400 400"
                                    fill="none"
                                    className="pointer-events-none absolute -right-20 -bottom-24 h-80 w-80 text-white/[0.05]"
                                >
                                    <circle
                                        cx="200"
                                        cy="200"
                                        r="190"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />
                                    <circle
                                        cx="200"
                                        cy="200"
                                        r="154"
                                        stroke="currentColor"
                                        strokeWidth="1"
                                        strokeDasharray="4 6"
                                    />
                                    <circle
                                        cx="200"
                                        cy="200"
                                        r="112"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />
                                    <circle
                                        cx="200"
                                        cy="200"
                                        r="64"
                                        stroke="currentColor"
                                        strokeWidth="1"
                                    />
                                    <line
                                        x1="200"
                                        y1="10"
                                        x2="200"
                                        y2="390"
                                        stroke="currentColor"
                                        strokeWidth="1"
                                    />
                                    <line
                                        x1="10"
                                        y1="200"
                                        x2="390"
                                        y2="200"
                                        stroke="currentColor"
                                        strokeWidth="1"
                                    />
                                </svg>

                                <div className="relative">
                                    <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
                                        <div className="flex min-w-0 items-center gap-2.5">
                                            <AppLogo
                                                src={school.logo_url}
                                                name={brandName}
                                                size="sm"
                                            />
                                            <span className="text-[9.5px] font-semibold tracking-[0.22em] text-white/55 uppercase">
                                                {t('landing.record_label')}
                                            </span>
                                        </div>
                                        <span className="shrink-0 font-serif text-xs text-[#a9cde8] tabular-nums">
                                            No. {recordNo}
                                        </span>
                                    </div>

                                    <div className="px-5 pt-5 sm:px-6">
                                        <div className="flex items-end justify-between gap-4">
                                            <div className="min-w-0">
                                                <p className="text-[9.5px] font-semibold tracking-[0.2em] text-white/55 uppercase">
                                                    {t(
                                                        'landing.record_student',
                                                    )}
                                                </p>
                                                <p className="mt-1 font-serif text-[25px] leading-tight">
                                                    {studentName}
                                                </p>
                                                <p className="mt-1 text-xs text-white/70">
                                                    {studentClass}
                                                </p>
                                            </div>
                                            <div className="shrink-0 text-right">
                                                <p className="text-[9.5px] font-semibold tracking-[0.18em] text-white/55 uppercase">
                                                    {t('landing.record_roll')}
                                                </p>
                                                <p className="font-serif text-2xl leading-tight tabular-nums">
                                                    {formatNumber(12)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-5 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10">
                                            <div className="py-4 pr-2">
                                                <p className="text-[9px] font-semibold tracking-[0.12em] text-white/55 uppercase">
                                                    {t('landing.record_gpa')}
                                                </p>
                                                <p className="mt-1 font-serif text-xl text-[#a9cde8] tabular-nums">
                                                    {formatNumber('5.00')}
                                                </p>
                                            </div>
                                            <div className="px-2 py-4">
                                                <p className="text-[9px] font-semibold tracking-[0.12em] text-white/55 uppercase">
                                                    {t(
                                                        'landing.record_attendance',
                                                    )}
                                                </p>
                                                <p className="mt-1 font-serif text-xl tabular-nums">
                                                    {formatNumber(96)}%
                                                </p>
                                            </div>
                                            <div className="py-4 pl-2">
                                                <p className="text-[9px] font-semibold tracking-[0.12em] text-white/55 uppercase">
                                                    {t('landing.record_fees')}
                                                </p>
                                                <p className="mt-1 font-serif text-xl">
                                                    {t('landing.record_paid')}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between gap-4 pb-5">
                                            <div className="flex min-w-0 items-center gap-2.5">
                                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#7fb0d4]/15 text-[#a9cde8]">
                                                    <AppIcon
                                                        name="check"
                                                        className="h-3.5 w-3.5"
                                                    />
                                                </span>
                                                <div className="min-w-0">
                                                    <p className="truncate text-xs font-semibold">
                                                        {t(
                                                            'landing.record_published',
                                                        )}
                                                    </p>
                                                    <p className="truncate text-[11px] text-white/55">
                                                        {t(
                                                            'landing.record_published_note',
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="shrink-0 text-[10px] font-semibold tracking-[0.14em] text-white/50 uppercase tabular-nums">
                                                {formatNumber(currentYear)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value band */}
            <section className="border-y border-[var(--lp-line)] bg-[var(--lp-paper-soft)]">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <dl className="grid grid-cols-2 gap-px bg-[var(--lp-line)] sm:grid-cols-4">
                        {valueItems.map((item) => (
                            <div
                                key={item.label}
                                className="flex flex-col-reverse gap-2.5 bg-[var(--lp-paper-soft)] px-5 py-7 sm:px-7 lg:px-8"
                            >
                                <dt className="text-[10px] font-semibold tracking-[0.18em] text-[var(--lp-faint)] uppercase">
                                    {item.label}
                                </dt>
                                <dd className="font-serif text-4xl leading-none tracking-tight tabular-nums sm:text-[2.75rem]">
                                    {formatNumber(
                                        String(item.value).padStart(2, '0'),
                                    )}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Modules */}
            <section id="modules" className="scroll-mt-24 py-20 lg:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                        <div className="lg:col-span-8">
                            <p className="flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.22em] text-[var(--lp-faint)] uppercase">
                                <Rule />
                                {t('landing.modules_eyebrow')}
                            </p>
                            <h2 className="landing-display mt-5 max-w-2xl font-serif text-4xl font-normal sm:text-5xl lg:text-[3.5rem]">
                                {t('landing.modules_title')}
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-[1.8] text-[var(--lp-muted)] lg:col-span-4 lg:pb-1">
                            {t('landing.modules_body')}
                        </p>
                    </div>

                    <div className="mt-12 overflow-hidden rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-line)]">
                        <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
                            {MODULES.map((module, index) => (
                                <article
                                    key={module.key}
                                    className="group bg-[var(--lp-paper-soft)] p-6 transition-colors duration-300 hover:bg-[var(--lp-accent-tint)] lg:p-7"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--lp-line)] text-[var(--lp-accent)] transition-colors duration-300 group-hover:border-[var(--lp-accent)] group-hover:bg-[var(--lp-paper-soft)]">
                                            <AppIcon
                                                name={module.icon}
                                                className="h-5 w-5"
                                            />
                                        </span>
                                        <span className="font-serif text-sm text-[var(--lp-faint)] tabular-nums transition-colors group-hover:text-[var(--lp-accent)]">
                                            {formatNumber(
                                                String(index + 1).padStart(
                                                    2,
                                                    '0',
                                                ),
                                            )}
                                        </span>
                                    </div>
                                    <h3 className="mt-5 font-serif text-xl leading-snug">
                                        {t(`landing.module_${module.key}`)}
                                    </h3>
                                    <p className="mt-2 text-sm leading-[1.7] text-[var(--lp-muted)]">
                                        {t(`landing.module_${module.key}_body`)}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Pathshala */}
            <section
                id="why"
                className="scroll-mt-24 border-y border-[var(--lp-line)] bg-[var(--lp-paper-soft)] py-20 lg:py-28"
            >
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                        <div className="lg:col-span-8">
                            <p className="flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.22em] text-[var(--lp-faint)] uppercase">
                                <Rule />
                                {t('landing.why_eyebrow')}
                            </p>
                            <h2 className="landing-display mt-5 max-w-2xl font-serif text-4xl font-normal sm:text-5xl lg:text-[3.5rem]">
                                {t('landing.why_title')}
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-[1.8] text-[var(--lp-muted)] lg:col-span-4 lg:pb-1">
                            {t('landing.why_body')}
                        </p>
                    </div>

                    <div className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                        {HIGHLIGHTS.map((highlight, index) => (
                            <article
                                key={highlight.key}
                                className="group border-t border-[var(--lp-line)] py-7"
                            >
                                <div className="flex items-baseline justify-between gap-4">
                                    <span className="font-serif text-xs text-[var(--lp-faint)] tabular-nums">
                                        {formatNumber(
                                            String(index + 1).padStart(2, '0'),
                                        )}
                                    </span>
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--lp-line)] text-[var(--lp-accent)] transition-colors duration-300 group-hover:border-[var(--lp-accent)] group-hover:bg-[var(--lp-accent-tint-strong)]">
                                        <AppIcon
                                            name={highlight.icon}
                                            className="h-4 w-4"
                                        />
                                    </span>
                                </div>
                                <h3 className="mt-4 font-serif text-xl leading-snug">
                                    {t(`landing.why_${highlight.key}_title`)}
                                </h3>
                                <p className="mt-2 text-sm leading-[1.7] text-[var(--lp-muted)]">
                                    {t(`landing.why_${highlight.key}_body`)}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section id="how" className="scroll-mt-24 py-20 lg:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                        <div className="lg:col-span-8">
                            <p className="flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.22em] text-[var(--lp-faint)] uppercase">
                                <Rule />
                                {t('landing.how_eyebrow')}
                            </p>
                            <h2 className="landing-display mt-5 max-w-2xl font-serif text-4xl font-normal sm:text-5xl lg:text-[3.5rem]">
                                {t('landing.how_title')}
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-[1.8] text-[var(--lp-muted)] lg:col-span-4 lg:pb-1">
                            {t('landing.how_body')}
                        </p>
                    </div>

                    <ol className="mt-14 grid overflow-hidden border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] lg:grid-cols-3">
                        {STEPS.map((step, index) => (
                            <li
                                key={step.key}
                                className="group relative border-t border-[var(--lp-line)] transition-colors duration-300 first:border-t-0 hover:bg-[var(--lp-accent-tint)] lg:border-t-0 lg:border-l lg:first:border-l-0"
                            >
                                <div className="flex h-full flex-col p-6 sm:p-8 lg:p-9">
                                    <div className="flex items-start justify-between gap-4">
                                        <span
                                            aria-hidden="true"
                                            className="font-serif text-4xl leading-none text-[var(--lp-accent)] tabular-nums transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-[3.25rem]"
                                        >
                                            {formatNumber(
                                                String(index + 1).padStart(
                                                    2,
                                                    '0',
                                                ),
                                            )}
                                        </span>
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--lp-line)] text-[var(--lp-muted)] transition-colors duration-300 group-hover:border-[var(--lp-accent)] group-hover:bg-[var(--lp-paper-soft)] group-hover:text-[var(--lp-accent)]">
                                            <AppIcon
                                                name={step.icon}
                                                className="h-4 w-4"
                                            />
                                        </span>
                                    </div>

                                    <div className="mt-10 mb-8">
                                        <h3 className="font-serif text-2xl leading-snug">
                                            {t(
                                                `landing.step_${step.key}_title`,
                                            )}
                                        </h3>
                                        <p className="mt-2.5 text-sm leading-[1.7] text-[var(--lp-muted)]">
                                            {t(`landing.step_${step.key}_body`)}
                                        </p>
                                    </div>

                                    <span
                                        aria-hidden="true"
                                        className="mt-auto block h-px w-10 bg-[var(--lp-accent)]/40 transition-all duration-300 group-hover:w-16"
                                    />
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Roles */}
            <section
                id="roles"
                className="scroll-mt-24 bg-[var(--lp-night)] text-[var(--lp-night-ink)]"
            >
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
                    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                        <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
                            <p className="flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.22em] text-white/55 uppercase">
                                <span className="h-px w-8 bg-[#7fb0d4]/70" />
                                {t('landing.roles_eyebrow')}
                            </p>
                            <h2 className="landing-display mt-5 font-serif text-4xl font-normal sm:text-5xl lg:text-[3.5rem]">
                                {t('landing.roles_title')}
                            </h2>
                            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-white/55">
                                {t('landing.roles_body')}
                            </p>
                            <Link
                                href="/login"
                                className="group mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-semibold text-[var(--lp-night-ink)] transition hover:border-[#7fb0d4]/60 hover:bg-white/[0.04]"
                            >
                                {t('landing.sign_in')}
                                <AppIcon
                                    name="arrow-right"
                                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>

                        <div className="border-y border-white/10 lg:col-span-7">
                            {ROLES.map((role, index) => (
                                <div
                                    key={role.key}
                                    className="group flex items-start gap-4 border-b border-white/10 py-6 transition-colors last:border-b-0 hover:bg-white/[0.03] sm:gap-6 sm:px-3"
                                >
                                    <span className="mt-1.5 font-serif text-sm text-white/40 tabular-nums">
                                        {formatNumber(
                                            String(index + 1).padStart(2, '0'),
                                        )}
                                    </span>
                                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#a9cde8] transition-colors group-hover:border-[#7fb0d4]/60 group-hover:bg-[#7fb0d4]/10">
                                        <AppIcon
                                            name={role.icon}
                                            className="h-4 w-4"
                                        />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-serif text-2xl leading-tight">
                                            {t(
                                                `landing.role_title_${role.key}`,
                                            )}
                                        </h3>
                                        <p className="mt-1 text-sm leading-relaxed text-white/55">
                                            {t(`landing.role_${role.key}`)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer / call to action */}
            <footer
                id="contact"
                className="scroll-mt-24 border-t border-white/10 bg-[var(--lp-night)] text-[var(--lp-night-ink)]"
            >
                <div className="relative overflow-hidden">
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 400 400"
                        fill="none"
                        className="pointer-events-none absolute -right-28 -bottom-32 h-[440px] w-[440px] text-white/[0.04]"
                    >
                        <circle
                            cx="200"
                            cy="200"
                            r="190"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        />
                        <circle
                            cx="200"
                            cy="200"
                            r="154"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="4 6"
                        />
                        <circle
                            cx="200"
                            cy="200"
                            r="112"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        />
                        <circle
                            cx="200"
                            cy="200"
                            r="64"
                            stroke="currentColor"
                            strokeWidth="1"
                        />
                        <line
                            x1="200"
                            y1="10"
                            x2="200"
                            y2="390"
                            stroke="currentColor"
                            strokeWidth="1"
                        />
                        <line
                            x1="10"
                            y1="200"
                            x2="390"
                            y2="200"
                            stroke="currentColor"
                            strokeWidth="1"
                        />
                    </svg>

                    <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
                        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
                            <div className="lg:col-span-7">
                                <p className="flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.22em] text-white/55 uppercase">
                                    <span className="h-px w-8 bg-[#7fb0d4]/70" />
                                    {t('landing.contact_eyebrow')}
                                </p>
                                <h2 className="landing-display mt-5 font-serif text-4xl font-normal sm:text-5xl lg:text-6xl">
                                    {t('landing.cta_title')}
                                </h2>
                                <p className="mt-4 max-w-md text-sm leading-[1.8] text-white/55">
                                    {t('landing.cta_body')}
                                </p>
                            </div>
                            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                                <Link
                                    href={demoHref}
                                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--lp-night-ink)] px-6 text-sm font-semibold text-[#14181c] transition hover:-translate-y-0.5 hover:bg-white active:translate-y-0"
                                >
                                    {t('landing.cta_demo')}
                                    <AppIcon
                                        name="arrow-right"
                                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </Link>
                                <Link
                                    href="/login"
                                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-[var(--lp-night-ink)] transition hover:border-[#7fb0d4]/60 hover:bg-white/[0.04]"
                                >
                                    {t('landing.sign_in')}
                                </Link>
                            </div>
                        </div>

                        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-12">
                            <div className="lg:col-span-5">
                                <div className="flex items-center gap-3">
                                    <AppLogo
                                        src={school.logo_url}
                                        name={brandName}
                                        size="md"
                                    />
                                    <span className="font-serif text-lg leading-tight">
                                        {brandName}
                                    </span>
                                </div>
                                <p className="mt-4 max-w-xs text-sm leading-[1.8] text-white/50">
                                    {t('landing.footer_tagline')}
                                </p>
                            </div>

                            <div className="lg:col-span-3">
                                <h3 className="text-[10px] font-semibold tracking-[0.2em] text-white/50 uppercase">
                                    {t('landing.footer_nav')}
                                </h3>
                                <nav
                                    aria-label={t('landing.footer_nav')}
                                    className="mt-4 grid gap-2.5 text-sm"
                                >
                                    {NAV_LINKS.map((link) => (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            className="w-fit text-white/60 transition hover:text-[var(--lp-night-ink)]"
                                        >
                                            {t(`landing.${link.key}`)}
                                        </a>
                                    ))}
                                </nav>
                            </div>

                            <div className="lg:col-span-4">
                                <h3 className="text-[10px] font-semibold tracking-[0.2em] text-white/50 uppercase">
                                    {t('landing.footer_contact')}
                                </h3>
                                <div className="mt-4 grid gap-3 text-sm text-white/60">
                                    {school.address && (
                                        <p className="max-w-xs leading-relaxed">
                                            {school.address}
                                        </p>
                                    )}
                                    {school.phone && (
                                        <a
                                            href={`tel:${school.phone}`}
                                            className="inline-flex items-center gap-2 tabular-nums transition hover:text-[var(--lp-night-ink)]"
                                        >
                                            <AppIcon
                                                name="phone"
                                                className="h-3.5 w-3.5 text-[#7fb0d4]"
                                            />
                                            {school.phone}
                                        </a>
                                    )}
                                    {school.email && (
                                        <a
                                            href={`mailto:${school.email}`}
                                            className="inline-flex items-center gap-2 transition hover:text-[var(--lp-night-ink)]"
                                        >
                                            <AppIcon
                                                name="mail"
                                                className="h-3.5 w-3.5 text-[#7fb0d4]"
                                            />
                                            {school.email}
                                        </a>
                                    )}
                                    {school.website && (
                                        <a
                                            href={
                                                school.website.startsWith(
                                                    'http',
                                                )
                                                    ? school.website
                                                    : `https://${school.website}`
                                            }
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 transition hover:text-[var(--lp-night-ink)]"
                                        >
                                            <AppIcon
                                                name="globe"
                                                className="h-3.5 w-3.5 text-[#7fb0d4]"
                                            />
                                            {school.website}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
                            <p>
                                &copy; {formatNumber(currentYear)} {brandName}.{' '}
                                {t('landing.footer_rights')}
                            </p>
                            <p className="tracking-[0.14em] uppercase">
                                {t('landing.footer_built')}
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
