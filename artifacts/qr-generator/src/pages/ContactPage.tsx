import { RootLayout } from '@/components/layout/RootLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Mail, MessageSquare, MapPin } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';

export function ContactPage() {
  useSeo({
    title: 'Contact Us | NexusQR',
    description: 'Get in touch with the NexusQR team. We are here to help with any questions or support.'
  });

  return (
    <RootLayout>
      <div className="pt-24 pb-24 px-4 container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a question, feedback, or need support? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6 md:col-span-1">
            <Card className="p-6 glass border-border flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-muted-foreground text-sm mb-4">For general inquiries and support.</p>
              <a href="mailto:sedlyf9854@gmail.com" className="text-primary font-medium">sedlyf9854@gmail.com</a>
            </Card>

            <Card className="p-6 glass border-border flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Support</h3>
              <p className="text-muted-foreground text-sm mb-4">We usually respond within 24 hours.</p>
              <a href="mailto:sedlyf9854@gmail.com" className="text-primary font-medium">sedlyf9854@gmail.com</a>
            </Card>

            <Card className="p-6 glass border-border flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-muted-foreground text-sm">San Francisco, CA<br/>Remote First Company</p>
            </Card>
          </div>

          {/* Form */}
          <Card className="p-8 glass border-border md:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" required className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" required className="bg-background" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" required className="bg-background" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="How can we help?" required className="bg-background" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Write your message here..." rows={5} required className="bg-background" />
              </div>
              
              <Button type="submit" className="w-full h-12 text-lg glow-violet">Send Message</Button>
            </form>
          </Card>
        </div>
      </div>
    </RootLayout>
  );
}
