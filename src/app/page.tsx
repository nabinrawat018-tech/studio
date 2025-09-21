import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, HelpCircle, Users, BookCopy, FolderKanban, Briefcase, Mail, Phone, MapPin, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: FileText,
    title: 'Comprehensive Notes',
    description: 'Access detailed and easy-to-understand notes for all B.Sc. CSIT subjects and semesters.',
  },
  {
    icon: HelpCircle,
    title: 'Past Questions',
    description: 'Practice with a vast collection of past exam questions to be well-prepared for your exams.',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Join our community forum to ask questions, share knowledge, and collaborate with fellow students.',
  },
  {
    icon: BookCopy,
    title: 'Syllabus & Curriculum',
    description: 'Get detailed information about the B.Sc. CSIT curriculum and syllabus for all semesters.',
  },
  {
    icon: FolderKanban,
    title: 'Project Showcases',
    description: 'Explore project works and reports from seniors and get ideas for your own projects.',
  },
  {
    icon: Briefcase,
    title: 'Career Resources',
    description: 'Find information about career paths, job opportunities, and internships for IT students.',
  },
];

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'nabinrawat018@gmail.com',
    href: 'mailto:nabinrawat018@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+977-9703888510',
    href: 'tel:+9779703888510',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: 'Kailali Nepal',
    href: '#',
  },
];

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-6xl font-bold tracking-tighter md:text-8xl lg:text-9xl">
            IT{' '}
            <span className="bg-gradient-to-r from-[#923FFF] via-[#583FFF] to-[#7DBFFF] bg-clip-text text-transparent">
              Notes
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            Bsc.Csit Notes Download Website
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link href="/notes">
              <button className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#923FFF_0%,#583FFF_50%,#7DBFFF_100%)]" />
                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-black px-8 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                  Explore Notes
                </span>
              </button>
            </Link>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-black/20 backdrop-blur-md rounded-2xl p-8 border border-white/10 text-center">
            <h2 className="text-3xl font-bold mb-4">Comprehensive Notes for B.Sc. CSIT</h2>
            <p className="text-foreground/80 mb-6">
              Find all the notes you need for your B.Sc. CSIT course. We provide comprehensive, easy-to-understand materials to help you excel in your studies. Download notes for all semesters, from first to eighth.
            </p>
            <Link href="/notes">
              <button className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#923FFF_0%,#583FFF_50%,#7DBFFF_100%)]" />
                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-black px-8 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                  View All Notes
                </span>
              </button>
            </Link>
          </div>
        </div>
      </section>
      <section id="services" className="py-20 bg-black/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight">Our Offerings</h2>
            <p className="mt-4 text-lg text-foreground/80">
              Everything you need to succeed in your B.Sc. CSIT journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-black/20 border-white/10 backdrop-blur-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
                <CardHeader className="flex flex-col items-center text-center">
                  <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-full mb-4">
                    <service.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-foreground/80">
                  <p>{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">Contact Me</h2>
            <p className="mt-4 text-lg text-foreground/80">
              I'd love to hear from you. Please fill out the form below or use the contact details to get in touch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-6">
                  <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-full">
                    <item.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{item.label}</h3>
                    <a
                      href={item.href}
                      className="text-lg text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <Card className="bg-black/20 border-white/10 backdrop-blur-lg p-4">
              <CardHeader>
                <CardTitle className="text-3xl font-bold flex items-center gap-2">
                  <Send className="h-7 w-7" />
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <Input placeholder="Your Name" className="bg-black/30 border-white/20 h-12" />
                  </div>
                  <div className="space-y-2">
                    <Input type="email" placeholder="Your Email" className="bg-black/30 border-white/20 h-12" />
                  </div>
                  <div className="space-y-2">
                    <Textarea placeholder="Your Message" rows={5} className="bg-black/30 border-white/20" />
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg font-semibold relative inline-flex overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
                    <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#923FFF_0%,#583FFF_50%,#7DBFFF_100%)]" />
                    <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-black px-8 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                      Send Message
                    </span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
