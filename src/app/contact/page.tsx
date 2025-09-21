import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'info@itnoteshub.com',
    href: 'mailto:info@itnoteshub.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+977-9800000000',
    href: 'tel:+9779800000000',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: 'Kathmandu, Nepal',
    href: '#',
  },
];

export default function ContactPage() {
  return (
    <main className="py-20">
      <section className="pt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Contact Me</h1>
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
