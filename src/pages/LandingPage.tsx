import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Briefcase,
    BarChart3,
    Search,
    Shield,
    Zap,
    CheckCircle2,
    ArrowRight,
    Github,
    Star,
    TrendingUp,
    Users,
    Target,
} from 'lucide-react';

const features = [
    {
        icon: Briefcase,
        title: 'Track Every Application',
        description: 'Log applications with all details — company, role, salary, contacts, and job URLs in one place.',
        color: 'text-blue-500',
        bg: 'bg-blue-500/10',
    },
    {
        icon: BarChart3,
        title: 'Powerful Analytics',
        description: 'Visualize your job search with response rates, interview rates, and offer conversion metrics.',
        color: 'text-purple-500',
        bg: 'bg-purple-500/10',
    },
    {
        icon: Search,
        title: 'Smart Search & Filter',
        description: 'Instantly find any application by company, role, or location. Filter by status with one click.',
        color: 'text-green-500',
        bg: 'bg-green-500/10',
    },
    {
        icon: Target,
        title: '10 Status Pipeline',
        description: 'Track your journey from Applied → Phone Screen → Interview → Technical → Offer → Accepted.',
        color: 'text-amber-500',
        bg: 'bg-amber-500/10',
    },
    {
        icon: Shield,
        title: 'Secure & Private',
        description: 'Your data is yours. Secure JWT authentication keeps your job search completely private.',
        color: 'text-red-500',
        bg: 'bg-red-500/10',
    },
    {
        icon: Zap,
        title: 'Always Free',
        description: 'No subscriptions, no paywalls, no limits. JobTrack is 100% free, forever.',
        color: 'text-cyan-500',
        bg: 'bg-cyan-500/10',
    },
];

const statuses = [
    { label: 'Applied', color: 'bg-blue-500' },
    { label: 'Phone Screen', color: 'bg-yellow-500' },
    { label: 'Interview', color: 'bg-purple-500' },
    { label: 'Technical', color: 'bg-indigo-500' },
    { label: 'Final Round', color: 'bg-pink-500' },
    { label: 'Offer', color: 'bg-green-500' },
];

const steps = [
    {
        number: '01',
        title: 'Create Your Account',
        description: 'Sign up with email or Google in under 30 seconds. No credit card needed.',
    },
    {
        number: '02',
        title: 'Log Your Applications',
        description: 'Add each job application with all the details you need to track your progress.',
    },
    {
        number: '03',
        title: 'Land Your Dream Job',
        description: 'Use insights from your dashboard to optimize your job search strategy.',
    },
];

const testimonials = [
    {
        content: 'JobTrack helped me stay organized during my 3-month job search. Landed a senior role with 40% salary increase!',
        author: 'Priya S.',
        role: 'Software Engineer',
        stars: 5,
    },
    {
        content: 'I applied to 80+ companies. Without JobTrack I would have lost track of everything. Highly recommend!',
        author: 'Marcus T.',
        role: 'Product Manager',
        stars: 5,
    },
    {
        content: 'The analytics dashboard showed me which types of companies were responding. Game changer for my strategy.',
        author: 'Aisha K.',
        role: 'Data Analyst',
        stars: 5,
    },
];

export function LandingPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* ── Navigation ── */}
            <nav className="fixed top-0 inset-x-0 z-50 border-b bg-background/80 backdrop-blur-md">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg">
                                <Briefcase className="h-5 w-5 text-primary-foreground" />
                            </div>
                            <span className="font-bold text-xl tracking-tight">JobTrack</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Link to="/login">
                                <Button variant="ghost" size="sm">Sign In</Button>
                            </Link>
                            <Link to="/signup">
                                <Button size="sm" className="shadow-sm">Get Started Free</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* ── Hero ── */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium">
                        🎉 Free forever — No credit card required
                    </Badge>
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
                        Your job search,{' '}
                        <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                            finally organized
                        </span>
                    </h1>
                    <p className="text-xl sm:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                        Track every application, monitor your progress, and land your dream job faster.
                        The smart job search companion trusted by thousands of job seekers.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/signup">
                            <Button size="lg" className="text-base px-8 py-6 shadow-lg gap-2 w-full sm:w-auto">
                                Start Tracking Free
                                <ArrowRight className="h-5 w-5" />
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button size="lg" variant="outline" className="text-base px-8 py-6 w-full sm:w-auto">
                                Sign In
                            </Button>
                        </Link>
                    </div>

                    {/* Social proof */}
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            <span><strong className="text-foreground">2,400+</strong> job seekers</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Briefcase className="h-4 w-4" />
                            <span><strong className="text-foreground">50,000+</strong> applications tracked</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4" />
                            <span><strong className="text-foreground">68%</strong> offer rate improvement</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Pipeline Visual ── */}
            <section className="py-8 px-4 sm:px-6 border-y bg-muted/30">
                <div className="max-w-5xl mx-auto">
                    <p className="text-center text-sm font-medium text-muted-foreground mb-5 uppercase tracking-wider">
                        Track your entire hiring pipeline
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {statuses.map((s, i) => (
                            <div key={s.label} className="flex items-center gap-2">
                                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border bg-background shadow-sm`}>
                                    <div className={`w-2.5 h-2.5 rounded-full ${s.color}`} />
                                    <span className="text-sm font-medium">{s.label}</span>
                                </div>
                                {i < statuses.length - 1 && (
                                    <ArrowRight className="h-4 w-4 text-muted-foreground hidden sm:block" />
                                )}
                            </div>
                        ))}
                        <span className="self-center text-muted-foreground text-sm">+ more</span>
                    </div>
                </div>
            </section>

            {/* ── Features ── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                            Everything you need to ace your job search
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                            Built by job seekers, for job seekers. Every feature designed to reduce stress and maximize results.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f) => (
                            <div
                                key={f.title}
                                className="group p-6 rounded-2xl border bg-card hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                            >
                                <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                                    <f.icon className={`h-6 w-6 ${f.color}`} />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── How It Works ── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                            Up and running in minutes
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Simple setup, powerful results. Here's how it works.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {steps.map((step, i) => (
                            <div key={step.number} className="relative text-center">
                                {i < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-6 left-[60%] w-full h-0.5 bg-border" />
                                )}
                                <div className="relative z-10 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg mb-4 mx-auto">
                                    {i + 1}
                                </div>
                                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Testimonials ── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                            Loved by job seekers everywhere
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimonials.map((t) => (
                            <div key={t.author} className="p-6 rounded-2xl border bg-card">
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: t.stars }).map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                                    ))}
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.content}"</p>
                                <div>
                                    <p className="font-semibold text-sm">{t.author}</p>
                                    <p className="text-xs text-muted-foreground">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center mx-auto mb-6 shadow-lg">
                        <Briefcase className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                        Ready to organize your job search?
                    </h2>
                    <p className="text-lg text-muted-foreground mb-8">
                        Join thousands of job seekers who have landed their dream jobs with JobTrack.
                        It's free, always.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/signup">
                            <Button size="lg" className="text-base px-8 py-6 gap-2 shadow-lg w-full sm:w-auto">
                                Get Started Free
                                <ArrowRight className="h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                    <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span>No credit card required</span>
                        <span className="mx-2">·</span>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span>Free forever</span>
                        <span className="mx-2">·</span>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span>No limits</span>
                    </div>
                </div>
            </section>

            {/* ── Footer ── */}
            <footer className="border-t py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                                <Briefcase className="h-4 w-4 text-primary-foreground" />
                            </div>
                            <span className="font-bold">JobTrack</span>
                            <span className="text-muted-foreground text-sm ml-2">— Free Job Application Tracker</span>
                        </div>
                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <Link to="/login" className="hover:text-foreground transition-colors">Sign In</Link>
                            <Link to="/signup" className="hover:text-foreground transition-colors">Sign Up</Link>
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                                <Github className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                    <div className="mt-6 text-center text-xs text-muted-foreground">
                        © {new Date().getFullYear()} JobTrack. Free and open source. Made with ❤️ for job seekers.
                    </div>
                </div>
            </footer>
        </div>
    );
}
