import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import emailjs from '@emailjs/browser';

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [emailContent, setEmailContent] = useState("");
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const valid = /\S+@\S+\.\S+/.test(email);
    if (!valid) {
      toast({ title: "Invalid email", description: "Please enter a valid email." });
      return;
    }
    
    // Open email dialog box
    setIsEmailDialogOpen(true);
    setEmailContent(`New newsletter subscription from: ${email}`);
    
    toast({ title: "Subscribed!", description: "Email dialog opened. Please compose your message." });
  };

  const sendEmail = async () => {
    if (!emailContent.trim()) {
      toast({ title: "Error", description: "Please enter a message before sending." });
      return;
    }

    setIsSending(true);
    
    try {
      // EmailJS template parameters - include multiple common names so your template matches
      const templateParams = {
        // Recipient
        to_email: 'yogeshwarprabhu@gmail.com',
        to_name: 'Yogeshwar',

        // Sender/subscriber info
        from_email: email,
        from_name: 'Newsletter Subscriber',
        reply_to: email,

        // Content
        subject: 'Newsletter Subscription',
        message: emailContent,

        // Alternative/common aliases (safe to include; ignored if unused)
        user_email: email,
        user_name: 'Newsletter Subscriber',
        user_message: emailContent,
        email,
        name: 'Newsletter Subscriber',
        msg: emailContent,
        content: emailContent,
      };

      // Send email using EmailJS
      await emailjs.send(
        'service_jjb22bl',
        'template_p4d5mb2',
        templateParams,
        '1nTX1e9gvRd6BccUw'
      );

      toast({ title: "Email Sent!", description: "Your message has been sent successfully to yogeshwarprabhu@gmail.com" });
      setIsEmailDialogOpen(false);
      setEmail("");
      setEmailContent("");
    } catch (error: any) {
      console.error('Email sending failed:', error);
      const details = error?.text || error?.message || 'Failed to send email. Please try again.';
      toast({ title: "Error", description: details });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <section id="order" className="py-16 md:py-24 bg-secondary/40">
        <div className="container">
          <div className="rounded-2xl border bg-card p-8 md:p-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl">Get Fresh Updates & Offers</h2>
            <p className="mt-2 text-foreground/70">Join our newsletter for seasonal products and exclusive deals.</p>
            <form onSubmit={onSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address"
              />
              <Button type="submit" variant="hero">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>

      {/* Email Dialog Box */}
      <Dialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Send Email to yogeshwarprabhu@gmail.com</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label htmlFor="to" className="text-sm font-medium">To:</label>
              <Input
                id="to"
                value="yogeshwarprabhu@gmail.com"
                disabled
                className="bg-muted"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="subject" className="text-sm font-medium">Subject:</label>
              <Input
                id="subject"
                value="Newsletter Subscription"
                disabled
                className="bg-muted"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium">Message:</label>
              <Textarea
                id="message"
                value={emailContent}
                onChange={(e) => setEmailContent(e.target.value)}
                placeholder="Type your message here..."
                rows={6}
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsEmailDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={sendEmail} disabled={isSending}>
              {isSending ? "Sending..." : "Send Email"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Newsletter;